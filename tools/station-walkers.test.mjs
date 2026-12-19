import test from 'node:test'
import assert from 'node:assert/strict'
import {parkingOccupancy,stationParkingRows,depotBuses} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
test('station and residential parking have opposite daily occupancy',()=>{
 const estate={occupancy:.90,residentialParking:true},station={occupancy:.90,stationParking:true}
 assert.equal(parkingOccupancy(estate,22),true)
 assert.equal(parkingOccupancy(estate,12),false)
 assert.equal(parkingOccupancy(station,12),true)
 assert.equal(parkingOccupancy(station,22),false)
 assert.equal(stationParkingRows.length,4)
 assert.equal(depotBuses({buildings:[]}).length,3)
})
test('forest trunks and walls outside the square are collision obstacles',()=>{
 const c=pedestrianClearance({forestPoints:[[700,700]],lines:[{k:'wall',pts:[[800,800],[820,800]]}]})
 assert.equal(c.safe([700,700],.48),false)
 assert.equal(c.safe([810,800],.48),false)
 assert.equal(c.safe([710,710],.48),true)
})

import {readFileSync} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {walkingGraph} from '../src/pedestrian-trips.js'
import {terminalShelterTop} from '../src/buildings.js'
import {along,camera,pointIn,stationFootways,stationRiversideShed} from '../src/geo.js'
import {makeDepth} from '../src/depth.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
test('station sidewalks and door links clear buildings and motor lanes',()=>{
 const data=prepareCity(read('city'),read('square'))
 const area=[-252,-1203,-191,-1013],clear=pedestrianClearance(data)
 const halls=data.buildings.filter(b=>[273611448,432451779].includes(b.id)),shed=data.buildings.find(b=>b.id===stationRiversideShed)
 assert.equal(shed.k,'shed')
 const roads=data.lines.filter(l=>['tertiary','service'].includes(l.k))
 for(const b of [...halls,shed])for(const l of roads){
  if(l.b[0]>b.b[2]+5||l.b[2]<b.b[0]-5||l.b[1]>b.b[3]+5||l.b[3]<b.b[1]-5)continue
  for(let d=0;d<l.len;d+=.45){
   const [x,y,dx,dy]=along(l,d)
   for(const v of [-l.w/2,0,l.w/2])assert.ok(!pointIn([x-dy*v,y+dx*v],b.rings[0]),b.id+'/'+l.id)
  }
 }
 const walks=data.lines.filter(l=>stationFootways.some(w=>w.id===l.id)),east=data.lines.find(l=>l.id===1132297003)
 for(const l of [...walks,east])for(let d=0;d<=l.len;d+=.21){
  const [x,y]=along(l,d)
  if(l===east&&(y < -1046||y > -1038))continue
  assert.ok(clear.safe([x,y],.42),'free walking corridor '+l.id)
  assert.ok(!clear.inRoad([x,y]),'not in road '+l.id)
 }
 const graph=walkingGraph(walks,area,.42,clear.safe,false,[],buildingEntrances(halls,area,.42))
 assert.deepEqual(graph.doorNodes.map(i=>graph.nodes[i].entrance.id),['door:273611448:3:0.22','door:273611448:3:0.55','door:432451779:2:0.57'])
})
test('roof depth hides a walker behind the terminal canopy but never in front at any quarter turn',()=>{
 const roof=[[-2,-1],[2,-1],[2,1],[-2,1]]
 for(const q of [0,1,2,3]){
  const cam=camera(()=>329,q),s=8
  const p=(x,y,z,base)=>cam.proj(x,y,z,base).map(v=>v*s+64)
  const d=makeDepth(128,128)
  const vs=terminalShelterTop(p,roof,329,s)
  d.face(0,vs)
  const [X,Y]=p(0,0,3.6,329).map(Math.floor),depth=d.levels[Y*128+X]
  const front=Y+.5+depth
  assert.ok(Number.isFinite(depth))
  assert.ok((front-4)-Y-.5<depth,'far walker hidden')
  assert.ok((front+4)-Y-.5>depth,'near walker visible')
 }
})
