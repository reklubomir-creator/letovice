import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {connectKordis,createFeed,freshGps,gpsSummary,parseKordis,receivingGps} from '../src/kordis.js'
import {movement,clockAt,scheduled,position,matchKordis,correctedPosition} from '../src/traffic.js'
import {wgs,coords,distancePath,along,cityData} from '../src/geo.js'
import {bayRoute} from '../src/square-stops.js'

// Synthetic GeoEvent messages in the live schema, with a fixed Prague service day.
const now=Date.parse('2026-12-16T04:43:20+01:00')
const attrs={ID:17,VType:4,LineName:'274',Lat:49.546816,Lng:16.574669,TimeUpdated:now,
 Bearing:-1,IsInactive:'false',Delay:0,FinalStopID:12736}
const report=overrides=>({attributes:{...attrs,...overrides}})
const json=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))

test('Live KORDIS fields and vehicle types, fallback geometry and legacy archive fields',()=>{
 const f=parseKordis(report())
 assert.equal(f.train,false)
 assert.equal(f.line,'274')
 assert.equal(f.stamp,now)
 assert.ok(Number.isNaN(f.bearing))
 assert.deepEqual(wgs(f.xy),[attrs.Lng,attrs.Lat])
 const train=parseKordis({feature:{geometry:{x:attrs.Lng,y:attrs.Lat},...report({
  Lng:null,Lat:null,LineName:' s 22 ',VType:5,TimeUpdated:String(now),Delay:null})}})
 assert.equal(train.train,true)
 assert.equal(train.line,'S22')
 assert.equal(train.delay,null)
 assert.deepEqual(train.xy,f.xy)
 const legacy=parseKordis({id:1,lat:attrs.Lat,lon:attrs.Lng,vtype:3,linename:274,lastupdate:now/1000})
 assert.deepEqual(legacy.xy,f.xy)
 assert.equal(legacy.stamp,now)
 for(const x of [null,{},report({Lng:null}),report({TimeUpdated:null}),report({Lat:95})])
  assert.equal(parseKordis(x),null)
})

test('Footer goes green on fresh regional GPS, red on expiry or disconnect',()=>{
 const M={},feed=createFeed(M)
 assert.equal(receivingGps(M,now),false)
 feed.receive(report({Lat:49.2}),now)
 assert.equal(gpsSummary(M,now).n,0)
 assert.equal(receivingGps(M,now),true)
 assert.equal(receivingGps(M,now+90001),false)
 M.gpsStatus='offline'
 assert.equal(receivingGps(M,now+10),false)
})

test('Network timestamps, local vehicles and matched services are distinct',()=>{
 const M={},feed=createFeed(M)
 feed.receive(report({VType:1,Lat:49.2}),now)
 assert.equal(M.gpsLastData,now)
 assert.equal(M.gpsLastLocal,undefined)
 assert.deepEqual(feed.current(now),[])
 feed.receive(report(),now)
 feed.receive(report({TimeUpdated:now-1,LineName:'275'}),now)
 const [fix]=feed.current(now)
 assert.equal(fix.line,'274')
 assert.equal(gpsSummary(M,now).local,1)
 assert.equal(gpsSummary(M,now).n,0)
 M.live=[{xy:fix.xy,gpsFix:fix},{xy:[]},{empty:true,xy:[]}]
 assert.equal(gpsSummary(M,now).total,2)
 assert.equal(gpsSummary(M,now).n,1)
 assert.equal(gpsSummary(M,now+90001).n,0)
 assert.deepEqual(feed.current(now+90001),[])
 assert.equal(M.gpsLocalCount,0)
})

test('Inactive, stale, future and out-of-area reports do not leave a local fix',()=>{
 const M={},feed=createFeed(M)
 for(const change of [{IsInactive:'true'},{IsInactive:'1'},{IsInactive:true},{Lat:49.2}]){
  feed.receive(report(),now)
  feed.receive(report(change),now)
  assert.deepEqual(feed.current(now),[])
 }
 for(const time of [now-90001,now+30001]){
  assert.equal(freshGps(time,now),false)
  feed.receive(report({TimeUpdated:time}),now)
  assert.deepEqual(feed.current(now),[])
 }
})

test('The socket accepts batches, restarts on page restore and ignores messages from the old connection',t=>{
 const handlers={},sockets=[]
 const original=globalThis.WebSocket
 globalThis.window={addEventListener:(name,fn)=>handlers[name]=fn}
 globalThis.WebSocket=class{
  constructor(){sockets.push(this)}
  close(){this.onclose?.()}
 }
 t.after(()=>{handlers.pagehide?.();delete globalThis.window;globalThis.WebSocket=original})
 const M={},current=connectKordis(M)
 sockets[0].onopen()
 sockets[0].onmessage({data:'not json'})
 assert.equal(M.gpsStatus,'invalid')
 handlers.pagehide()
 handlers.pageshow({persisted:true})
 assert.equal(sockets.length,2)
 sockets[1].onopen()
 const TimeUpdated=Date.now()
 const data=JSON.stringify({features:[report({TimeUpdated}),report({TimeUpdated,ID:18})]})
 sockets[0].onmessage({data})
 assert.equal(current().length,0)
 sockets[1].onmessage({data})
 assert.equal(current().length,2)
 assert.equal(M.gpsStatus,'live')
})

test('A position on the square uses the adjusted stop path, advances between reports and cannot match two trips',()=>{
 const data=json('traffic')
 const run=scheduled(data,...clockAt(now)).find(r=>r.line==='274'&&r.num==='2')
 const route=bayRoute(run.trip,distancePath(coords(data.paths[run.trip[4]])),distancePath)
 const measure=t=>position({...run,t,trip:route.trip},route.path.len)
 const observed=measure(run.t-5)+50
 const [Lng,Lat]=wgs(along(route.path,observed))
 const f=parseKordis(report({Lng,Lat,TimeUpdated:now-5000}))
 const other={...run,trip:run.trip.slice(),t:run.t+120}
 const matches=matchKordis([other,run],[f],()=>route,now)
 assert.equal(matches.size,1)
 const fix=matches.get(run.trip)
 assert.ok(fix)
 const at=t=>correctedPosition({...run,trip:route.trip},route.path.len,t,fix)
 assert.ok(Math.abs(at(run.t-5)-observed)<.01)
 assert.ok(at(run.t+5)>at(run.t))
 assert.equal(matchKordis([{...run,empty:true}],[f],()=>route,now).size,0)
 assert.equal(matchKordis([run],[{...f,line:'275'}],()=>route,now).size,0)
 assert.equal(matchKordis([run],[{...f,xy:[5000,-6500]}],()=>route,now).size,0)
})

test('The 04:43 map applies a regional bus and S22 report, then reverts to timetable',t=>{
 let clock=now
 t.mock.method(Date,'now',()=>clock)
 const M={data:cityData(json('city'),{}),height:()=>329,cam:{S:0,C:1},config:{motion:true},z:0}
 const feed=createFeed(M),draw=movement(M,{...json('traffic'),drives:[]},()=>{},feed.current)
 draw()
 const initial=gpsSummary(M,now)
 assert.equal(initial.n,0)
 assert.equal(M.live.length,11)
 assert.equal(initial.total,9)
 feed.receive(report(),clock)
 feed.receive(report({ID:28,VType:5,LineName:'S22',Lng:16.530660,Lat:49.606767}),clock)
 draw()
 assert.deepEqual(M.live.filter(v=>v.gpsFix).map(v=>v.line).sort(),['274','S22'])
 assert.equal(gpsSummary(M,clock).n,2)
 clock+=90001
 draw()
 assert.equal(gpsSummary(M,clock).n,0)
 assert.ok(M.live.every(v=>!v.gpsFix))
})
