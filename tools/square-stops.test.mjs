import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stands,bayRoute,standOf,departures} from '../src/square-stops.js'
import {coords,distancePath,along,cityData,camera} from '../src/geo.js'
import {clockHands} from '../src/clock-time.js'
import {buildings} from '../src/buildings.js'
import {artist} from '../src/paint.js'
const read=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=cityData(read('city'),{})
test('Five numbered stops replace the two old markers',()=>{
 const stops=city.props.filter(([k,x,y])=>k==='bus_stop'&&x>-186&&x<-132&&y>-56&&y<-10)
 assert.deepEqual(stops.map(p=>p[4]),[1,2,3,4,5])
 assert.ok(stands[4][2]<stands[3][2])
})
test('Timetable uses platform numbers and handles the next service day',()=>{
 const data={start:'2026-12-11',end:'2027-05-01',days:['11'],services:[['254','10','Boskovice',0,0,0,0,[['U12707Z1',600,600,0]],0,0]]}
 const day=Date.parse(data.start)/86400000
 assert.equal(departures(data,1,day,86300)[0].wait,700)
 assert.deepEqual(departures(data,5,day,86300),[])
 assert.equal(departures(data,1,day-1,0),null)
})
test('Square stops along each route stay ordered and near their sign',()=>{
 const data=read('traffic')
 for(const t of data.services){
  const i=t[7].findIndex(m=>standOf(m[0]))
  if(i<0)continue
  const route=bayRoute(t,distancePath(coords(data.paths[t[4]])),distancePath)
  assert.ok(route)
  const ms=route.trip[7]
  assert.ok(ms.every((m,j)=>!j||m[3]>=ms[j-1][3]))
  const [x,y]=along(route.path,ms[i][3])
  assert.ok(stands.some(([,u,v])=>Math.hypot(u-x,v-y)<8))
 }
})
test('Prague clock handles winter and summer',()=>{
 for(const stamp of ['2026-12-15T14:00Z','2026-07-15T13:00Z']){
  const hands=clockHands(Date.parse(stamp)/60000)
  assert.equal(hands.hour,15)
  assert.equal(hands.minute,0)
  assert.ok(hands.short[0]>0)
 }
})
test('At three o’clock the short hand points right on every projected dial',()=>{
 const context=new Proxy({},{get:(obj,key)=>obj[key]??(()=>{})})
 const chapel=city.buildings.find(b=>b.id===282549737)
 let checked=0
 for(let i=0;i<16;i++){
  const cam=camera(()=>329,i/4),[u,v]=cam.proj(chapel.x,chapel.y)
  const a=artist({getContext:()=>context},cam,{w:960,h:900,u,v,s:10,t:0,clockMinute:Date.parse('2026-12-15T14:00Z')/60000})
  a.line=([tip,centre],col)=>{if(col==='#372218'){assert.ok(tip[0]>=centre[0]-1e-6);checked++}}
  buildings(a,{...city,buildings:[chapel]})
  for(const o of a.objects)o.draw()
 }
 assert.ok(checked>=16)
})
