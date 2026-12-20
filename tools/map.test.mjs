import {halasovaSpans} from '../src/halasova-bridges.js'
import {castleCourtGate} from '../src/castle-court.js'
import {florian} from '../src/fire-station.js'
import {rybnikyNativity} from '../src/rybniky-nativity.js'
import {mrazekStack,mrazekWorks} from '../src/mrazek-works.js'
import {masarykStatue} from '../src/masaryk-statue.js'
import {wishingBell} from '../src/wishing-bell.js'
import {decemberEvents} from '../src/square-december-events.js'
import {riverTerraceId,terracePlace} from '../src/river-terrace.js'
import {squareBridges} from '../src/square-bridge-layout.js'
import test from 'node:test'
import {elpBoards} from '../src/elp.js'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {geo,wgs,terrain,camera,cityData,tree,pointIn,along,inside} from '../src/geo.js'
import {makeSearch,places,byId} from '../src/places.js'
import {localLight} from '../src/palette.js'
import {ceramicChimney} from '../src/ceramic-chimney.js'
import {havelBust} from '../src/havel-bust.js'
import {schoolBears} from '../src/school-grounds.js'

const json=n=>JSON.parse(read('data/'+n+'.json','utf8'))
const bin=n=>new Uint8Array(read('data/'+n+'.bin')).buffer
const data=cityData(json('city'),json('square')),search=makeSearch(data,json('search'))
const reg=bin('relief'),fine=bin('valley'),height=terrain(reg,fine)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

test('Výšková data se při dekódování nemění. Zámek leží výš než radnice.',()=>{
 const second=terrain(reg,fine)
 assert.equal(reg.byteLength,1146*1196*2)
 assert.equal(fine.byteLength,581*641*2)
 assert.ok(Math.abs(height(...tree)-329.6)<.7)
 assert.ok(Math.abs(height(73,386)-388.3)<1)
 assert.ok(height(73,386)-height(-25,24)>50)
 for(const p of places)assert.equal(height(p.x,p.y),second(p.x,p.y))
})
test('Zpětný převod souřadnic sdílených míst při všech otočeních',()=>{
 for(let q=0;q<4;q++){
  const c=camera(height,q)
  for(const p of places){
   const xy=[p.x,p.y]
   assert.ok(dist(xy,geo(wgs(xy)))<.001)
   assert.ok(dist(xy,c.inverse(...c.proj(...xy)))<.16,p.name)
  }
 }
})
test('Stanoviště stromu, radnice a oba toky mají oporu v podkladech',()=>{
 assert.ok(dist(tree,data.square.xmasTree)<.05)
 assert.ok(pointIn(tree,data.square.square))
 const rad=data.buildings.find(b=>b.id===113989407)
 const address=search.search('masarykovo nam. 210 / 19')[0]
 assert.ok(pointIn([address.x,address.y],rad.rings[0]))
 for(const name of ['Svitava','Křetínka']){
  const p=byId.soutok
  assert.ok(data.lines.some(l=>l.name===name&&l.pts.some(xy=>dist(xy,[p.x,p.y])<.2)))
 }
})
test('Koleje pro oba směry a návaznost silnice přes náměstí',()=>{
 assert.equal(data.tracks.length,2)
 // The display polyline is simplified by 15 cm. Measure distance to its segments.
 const rails=data.lines.filter(l=>l.k==='rail').flatMap(l=>l.pts.slice(1).map((b,j)=>[l.pts[j],b]))
 const gap=([x,y])=>Math.min(...rails.map(([[a,b],[u,v]])=>{
  let dx=u-a,dy=v-b
  let k=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)))
  return Math.hypot(x-a-k*dx,y-b-k*dy)
 }))
 for(let track of data.tracks){
  assert.ok(track.len>12000)
  assert.ok(track.pts.every(p=>gap(p)<.21))
  assert.ok(dist(along(track,track.len),track.pts.at(-1))<.001)
 }
 const roads=[1168439647,9587611,1168439645,359950132,69728057,69728072].map(id=>data.lines.find(l=>l.id===id))
 for(let i=1;i<roads.length;i++)assert.deepEqual(roads[i-1].pts.at(-1),roads[i].pts[0])
 assert.ok(data.lines.filter(l=>l.bridge).length>100)
 assert.ok(!data.lines.some(l=>[360974610,636800033].includes(l.id)))
})
test('U Křetínky se vynechává jen zvolená osamocená stavba',()=>{
 assert.ok(json('city').buildings.some(([id])=>id===640382241))
 assert.ok(!data.buildings.some(b=>b.id===640382241))
 assert.ok(data.buildings.some(b=>b.id===640382240))
})
test('Vazby staveb a památek',()=>{
 assert.ok(data.buildings.length>=7000)
 for(const p of places)for(const id of p.ids){
  // Standalone rendered landmarks are not OSM building footprints.
  if(id===ceramicChimney.id){
   assert.equal(p.id,'komin-keramika')
   assert.deepEqual([p.x,p.y],ceramicChimney.position)
   assert.equal(search.lookup(id,p.x,p.y,8)?.id,p.id)
  }else if(id===mrazekStack.id){
   assert.equal(p.id,"mrazkova-keramicka")
   assert.deepEqual([p.x,p.y],mrazekWorks.position)
   assert.equal(search.lookup(id,...mrazekStack.position,8)?.id,p.id)
  }else if(id===masarykStatue.id){
   assert.equal(p.id,'masaryk-socha')
   assert.deepEqual([p.x,p.y],masarykStatue.position)
  }else if(id===castleCourtGate.id){
   assert.equal(p.id,'brana-zamecky-dvur')
   assert.deepEqual([p.x,p.y],castleCourtGate.position)
  }else if(id===florian.id){
   assert.equal(p.id,'svaty-florian')
   assert.deepEqual([p.x,p.y],florian.position)
  }else if(id===havelBust.id){
   assert.equal(p.id,'busta-vaclava-havla')
   assert.deepEqual([p.x,p.y],havelBust.position)
  }else if(id===schoolBears.id){
   assert.equal(p.id,'medvedi-zs')
   assert.deepEqual([p.x,p.y],schoolBears.position)
  }else if(elpBoards.some(b=>b.id===id)){
   const b=elpBoards.find(b=>b.id===id)
   assert.equal(p.id,b.key)
   assert.deepEqual([p.x,p.y],[b.x,b.y])
  }else if(id===riverTerraceId){
   assert.equal(p.id,'dotknout-se-vody')
   assert.deepEqual([p.x,p.y],terracePlace)
  }else if(halasovaSpans.some(b=>b.id===id)){
   assert.ok(data.lines.some(l=>l.id===id))
  }else if(squareBridges.some(b=>b.id===id)){
   assert.equal(data.lines.find(l=>l.id===id)?.bridge,1)
  }else if(id===rybnikyNativity.id){
   assert.equal(p.id,'betlem-rybniky')
   assert.deepEqual([p.x,p.y],rybnikyNativity.p)
  }else if(id===wishingBell.id){
   assert.equal(p.id,'zvonicka-prani')
   assert.deepEqual([p.x,p.y],wishingBell.p)
  }else if(decemberEvents.some(e=>e.id===id)){
   assert.equal(p.id,decemberEvents.find(e=>e.id===id).key)
  }else if(id===11540140264)assert.deepEqual([p.x,p.y],[326.51,949.43])
  else assert.ok(data.buildings.some(b=>b.id===id),p.name)
  const picked=search.lookup(id,p.x,p.y,8)
  assert.ok(picked.id===p.id||picked.ids.includes(id)&&picked.name.includes(p.name),p.name)
 }
 assert.ok(data.buildings.filter(b=>b.roof.length).length>=6200)
})
test('Ulice, zkrácené názvy, část obce, evidenční i orientační čísla',()=>{
 for(const [query,result] of [
  ['Komenskeho 5','Komenského 902/5'],['nadrazni 256/9','Nádražní 256/9'],
  ['Kochov 1','Kochov 1'],['Masarykovo nam 19','Masarykovo náměstí 210/19'],
  ['Jasinov ev.1','Jasinov ev.1'],['9. kvetna 725/51','9. května 725/51'],
  ['zamek','Zámek Letovice'],['kostel','Farní kostel sv. Prokopa'],['kostel svateho vaclava','Klášterní kostel sv. Václava'],['nadrazi','Vlakové nádraží']
 ])assert.equal(search.search(query)[0]?.name,result,query)
 assert.equal(search.search('neexistujiciulice111').length,0)
})
test('Každý adresní bod je dohledatelný podle své plné adresy',()=>{
 assert.ok(search.addrs.length>2400)
 const missing=search.addrs.filter(a=>!search.search(a.name).some(b=>b.x===a.x&&b.y===a.y))
 assert.deepEqual(missing.map(p=>p.name),[])
})
test('Letovice v zimě a v létě, poledne, soumrak a noc',()=>{
 for(const date of ['2026-12-15','2026-06-21']){
  assert.equal(localLight(new Date(date+'T11:00:00Z')),0)
  assert.equal(localLight(new Date(date+'T23:00:00Z')),1)
 }
 let dusk=localLight(new Date('2026-12-15T15:00:00Z'))
 assert.ok(dusk>0&&dusk<1)
})

import {scheduled,position,clockAt,intensity} from '../src/traffic.js'
import {currentConditions} from '../src/weather.js'
import {calendar} from '../src/advent.js'
import {makeDepth} from '../src/depth.js'
import {coords,distancePath} from '../src/geo.js'
const transit=json('traffic')
test('Každá trasa začíná a končí přesně na hranici mapy',()=>{
 const border=([x,y])=>x===-58800||x===55000||y===40500||y===-78000
 for(let p of transit.paths){
  assert.ok(border(p)&&border(p.slice(-2)))
  assert.ok(p.length>=4)
 }
 for(const [id]of transit.drives)assert.ok(distancePath(coords(transit.paths[id])).len<3600*8.78)
})
test('Polední spoje a přejezdy, pracovní den, víkend a konec platnosti',()=>{
 const [day,sec]=clockAt(Date.parse('2026-12-15T11:00:00Z'))
 assert.equal(sec,43200)
 const live=scheduled(transit,day,sec)
 assert.ok(live.some(r=>r.line==='S2'&&r.num==='4716'))
 assert.ok(!live.some(r=>r.line==='275'&&r.num==='12'))
 assert.ok(!scheduled(transit,day+200,sec).length)
 assert.ok(intensity(day,7)>intensity(day,3)&&intensity(day,7)>intensity(day+4,7))
 for(let trip of transit.services){
  const day0=Date.parse(transit.start)/86400000+transit.days[trip[3]].indexOf('1')
  if(transit.days[trip[3]].indexOf('1')<0)continue
  const run=scheduled({...transit,services:[trip]},day0,trip[7][0][2]).find(r=>r.trip===trip)
  assert.ok(run)
  const l=distancePath(coords(transit.paths[trip[4]]))
  assert.equal(position({...run,t:run.enter},l.len),0)
  assert.ok(Math.abs(position({...run,t:run.exit},l.len)-l.len)<.1)
  for(const [,a,b,d]of trip[7]){
   if(a<run.start||a>run.end)continue
   assert.ok(Math.abs(position({...run,t:a},l.len)-d)<.1,trip[0]+' '+trip[1])
  }
 }
})
test('Viditelnost ploch je nezávislá na pořadí kreslení',()=>{
 const z=makeDepth(32,32)
 for(const h of [2,8,4])z.face(h,[[0,0,h],[22,0,h],[22,22,h],[0,22,h]])
 assert.equal(z.at(9,9),8)
})
test('Srážky a ochrana před zastaralým počasím',()=>{
 const current={time:1,weather_code:71,wind_speed_10m:6,wind_direction_10m:15,temperature_2m:0,apparent_temperature:-2,precipitation:.1,snowfall:1,cloud_cover:99}
 assert.equal(currentConditions({current},1000).snow,true)
 assert.equal(currentConditions({current},3000000),null)
})
test('Adventní okno jednoznačně vybere dům a místní snímek',()=>{
 const row={day:5,address:'Kochov 1',photo:'test.webp',alt:'Test'}
 assert.equal(calendar([row],search.addrs).get(5).house.name,row.address)
 assert.throws(()=>calendar([row,row],search.addrs))
 assert.throws(()=>calendar([{...row,photo:'../test.jpg'}],search.addrs))
})
import {alignment,coach,fitRails,sampleRail} from '../src/rail.js'
import {exposed,railLift,spans,roadId} from '../src/bridge.js'
import {nearby} from './sky.mjs'
test('Česká pod oběma kolejemi, postupné zakrytí vozidel',()=>{
 const road=data.lines.find(l=>l.id===roadId)
 assert.equal(road.bridge,0)
 for(const id of spans){
  const rail=data.lines.find(l=>l.id===id)
  assert.equal(rail.bridge,1)
  assert.ok(railLift(...along(rail,rail.len/2))>3.2)
 }
 for(const sign of [-1,1]){
  assert.deepEqual(exposed(-215,-56,sign,0,2),[])
  assert.deepEqual(exposed(-202,-50,sign,0,2),[[-2,2]])
  const [a,b]=exposed(-211,-54,sign,0,2)[0]
  assert.ok(b-a>0&&b-a<4)
 }
})
test('Stejná osa kolejí i vozů, návaznost spřáhel a obou podvozků',()=>{
 const tracks=data.tracks.map(t=>alignment(t,height))
 fitRails(data.lines,tracks)
 assert.ok(data.lines.filter(l=>l.main).every(l=>l.profile))
 let max=0,grade=0
 for(const track of tracks)for(let i=18;i<track.len;i++){
  const front=coach(track,i),back=coach(track,i-18)
  const A=front.point(-9),B=back.point(9)
  max=Math.max(max,dist(A,B));grade=Math.max(grade,Math.abs(A[2]-B[2]))
  for(const k of [-6.6,6.6])assert.ok(dist(front.point(k),sampleRail(track,i+k))<.035)
 }
 console.log('Největší odchylka spřáhel v metrech',max,grade)
 assert.ok(max<.2&&grade<.4)
})
test('Vyhledávání okolních sídel',()=>{
 for(const q of ['Vranová','Skrchov','Křetín','Vísky','Nýrov'])assert.equal(search.search(q)[0]?.name,q)
})
test('Radar odfiltruje staré údaje, zem a body za hranicí',()=>{
 const target={type:'adsb_icao',lat:49.54,lon:16.57,track:125,gs:200,alt_baro:20000,seen_pos:1}
 const data={ac:[target,{...target,lat:50},{...target,seen_pos:120},{...target,alt_baro:'ground'}],now:1000}
 assert.equal(nearby(data,1100).flights.length,1)
 assert.throws(()=>nearby(data,100000))
})
import {silhouette} from '../src/bridge.js'
test('Zakrytí aut pokračuje na obou koncích mostu i během otáčení',()=>{
 for(let q=0;q<4;q+=.125){
  const cam=camera(height,q),ring=silhouette(cam,cam.proj)
  for(const d of [-22,-13,-7,0,7,13,22]){
   const p=[-215.15-.1817*d,-55.925+.9834*d]
   assert.ok(pointIn(cam.proj(...p,railLift(...p)-.1),ring))
  }
 }
})
import {riverFlock,ducks} from '../src/ducks.js'
test('Kachny u náměstí se vracejí na Svitavu mimo mosty',()=>{
 const {birds,pose,swim,origin,river}=riverFlock(data)
 assert.equal(birds.length,26)
 const center=along(river,origin)
 assert.ok(dist(center,[-66.8,-27.3])<.1)
 for(const bird of birds){
  assert.deepEqual(pose(bird,25,0),swim(bird,25))
  assert.ok(pose(bird,10,0)[2]>15)
  for(let i=0;i<1200;i++){
   const t=i*.05,[x,y,z]=pose(bird,t,0)
   if(z>.08)continue
   const dy=y-center[1],axis=along(river,origin+dy)
   const offset=(x-axis[0])*axis[3]-(y-axis[1])*axis[2]
   assert.ok(Math.abs(offset)<river.w/2-1)
   assert.ok(dy< -9||dy>6&&dy<25)
  }
 }
})
test('Klepnutí zvedá skupinu, při vypnutých animacích zůstává na hladině',()=>{
 const M={data,z:12,config:{motion:false},screen:(x,y,h=0)=>[800+(x+67)*12,500+(y+27)*10-h*10],w:1600,h:1000,obscured:()=>false,update(){},c:{fillRect(){}}}
 const run=ducks(M),{swim,birds}=riverFlock(data)
 const p=M.screen(...swim(birds[0],0))
 run(0);assert.equal(M.scatter(...p),false)
 M.config.motion=true
 assert.equal(M.scatter(...p),true)
 run(7);run(25)
})

import {special,bartovaRoof} from '../src/buildings.js'
test('Bártova 78/2 – výslovná oprava chybné výšky budovy',()=>{
 const b=data.buildings.find(b=>b.id===113988425)
 assert.ok(b);assert.equal(b.l,6)
 assert.equal(special.get(b.id)[2],2);assert.equal(special.get(b.id)[3],7.2)
 const [xyz,faces]=bartovaRoof(b.rings[0]);assert.equal(xyz.length,b.rings[0].length*3);assert.ok(faces.length)
})

test('Školky, supermarkety, koupaliště a letiště lze vybrat a vyhledat',()=>{
 for(const id of ['ms-tyrsova','ms-komenskeho','ms-capkova','ms-trebetinska','albert','penny','coop-albina','coop-prazska']){
  const p=byId[id],b=data.buildings.find(b=>b.id===p.ids[0]);assert.ok(b);assert.ok(pointIn([p.x,p.y],b.rings[0]),id);assert.ok(search.lookup(b.id,p.x,p.y,8).name.includes(p.name),id)
 }
 assert.equal(search.lookup(null,byId.bazen.x,byId.bazen.y,5).id,'bazen')
 assert.equal(search.lookup(null,byId.letiste.x,byId.letiste.y+100,2),undefined)
 assert.equal(search.lookup(null,byId.letiste.x+34,byId.letiste.y+94,2).id,'letiste')
 assert.equal(search.search('letiste')[0].id,'letiste')
})


test('Lokální korekce Bytexu a Nádražní',()=>{
 for(const id of [113988768,113990187,113989522,113989552,113989770])assert.ok(!data.buildings.some(b=>b.id===id))
 assert.ok(data.buildings.some(b=>b.id===113989948))
 assert.ok(data.buildings.some(b=>b.id===113989080))
 assert.equal(search.lookup(0,16,-179,8).id,'bytex')
 assert.equal(search.lookup(113989948,-25,-210.6,8).id,'elim')
 assert.equal(search.lookup(0,-158.5,-226,8).id,'parking-nadrazni')
 assert.equal(search.lookup(0,475,-797,8).id,'bazen')
})

import {trainClipDepth} from '../src/life.js'
test('Train depth follows both ends of a long carriage rather than its midpoint',()=>{
 const depth=trainClipDepth([[0,0],[20,20],[18,22],[-2,2]],30)
 assert.equal(depth(0,0),4)
 assert.equal(depth(18,0),22)
 assert.equal(depth(18,-12),18)
 const endOn=trainClipDepth([[0,0],[2,0],[2,20],[0,20]],10)
 assert.equal(endOn(1,3),13)
 assert.equal(endOn(1,15),20)
})

import {shopFronts as retailEntranceEdges} from '../src/retail.js'
import {buildingEntrances as retailBuildingEntrances} from '../src/pedestrian-entrances.js'
test('COOP Albina Krejciho entrance and pedestrian target face the parking lot',()=>{
 const b=data.buildings.find(b=>b.id===273805369)
 assert.deepEqual(retailEntranceEdges.get(b.id),[0])
 const doors=retailBuildingEntrances([b],b.b,.35)
 assert.equal(doors.length,1)
 assert.ok(doors[0].id.startsWith('door:273805369:0:'))
 assert.ok(doors[0].normal[0]>0)
 assert.ok(!pointIn(doors[0].p,b.rings[0]))
})
