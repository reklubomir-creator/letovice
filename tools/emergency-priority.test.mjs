import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {advanceRoad} from '../src/road-traffic.js'
import {vehiclePose,roadOverlap,walkerBox,laneOffset} from '../src/road-collision.js'
import {isEmergency,emergencyApproach,emergencyPriority} from '../src/emergency-priority.js'
import {emergencyTrips} from '../src/vehicle-life.js'
const route=(width=1.8,reverse=false)=>{const l=distancePath(reverse?[[500,0],[0,0]]:[[0,0],[500,0]]);l.lanes=[[0,l.len,width]];return l}
const car=(l,d,speed,extra={})=>({id:String(d)+':'+speed,l,maxSpeed:speed,half:2.13,width:.99,gates:[],target:t=>Math.min(l.len,d+t*speed),state:{d,speed,time:0},...extra})
const fire=(l,d,extra={})=>car(l,d,18,{emergency:true,half:4.05,width:1.21,...extra})
const verify=(items)=>{
 for(const v of items)if(v.state.d<v.l.len)assert.ok(Math.abs(laneOffset(v.l,v.state.d)+(v.state.lateral||0))+v.width<=laneOffset(v.l,v.state.d)*2+.12)
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++)if(items[i].state.d<items[i].l.len&&items[j].state.d<items[j].l.len)
  assert.ok(!roadOverlap(vehiclePose(items[i]),vehiclePose(items[j])),JSON.stringify(items.map(v=>[v.id,v.state.d,v.state.lateral])))
}
test('Only active blue-light emergency vehicles are faster; refuse beacon does not qualify',()=>{
 assert.ok(isEmergency('fire',true)&&isEmergency('police',true)&&isEmergency('ambulance',true))
 assert.ok(!isEmergency('fire',false)&&!isEmergency('refuse',true))
 for(const e of Array.from({length:24},(_,h)=>emergencyTrips(20800,h,[1])).flat())
  assert.equal(e.speed,e.active?(e.kind==='fire'?17.8:19.5):e.kind==='fire'?11:13)
})
test('Emergency overtakes the stopped car on wide straight road, then both return to lane without overlap',()=>{
 const l=route(),v=car(l,72,10),e=fire(l,32),items=[e,v],cache={}
 let moved=false,waited=false,passed=false
 for(let i=0;i<125;i++){
  const retired=advanceRoad(items,new Set(),.1,[],cache)
  assert.equal(retired.size,0)
  verify(items)
  moved ||= v.state.lateral>.25&&e.state.lateral<-.5
  waited ||= v.state.speed<.05
  if(e.state.d>v.state.d+e.half+v.half+3&&Math.abs(v.state.lateral||0)<.01&&Math.abs(e.state.lateral||0)<.01){passed=true;break}
 }
 assert.ok(moved,'lateral movement')
 assert.ok(waited,'ordinary car gives way and waits')
 assert.ok(passed,'emergency clears stopped car and both resume normal lanes')
})
test('A narrow/unknown or occupied opposing lane does not trigger a pass',()=>{
 for(const width of [1.35,1.8]){
  const l=route(width),normal=car(l,60,8),e=fire(l,30)
  const items=width===1.8?[e,normal,car(route(width,true),385,10)]:[e,normal]
  let blockedFrames=0
  for(let i=0;i<40;i++){
   const blocked=width===1.35||vehiclePose(items[2]).x>vehiclePose(e).x-e.half-7
   advanceRoad(items,new Set(),.1);verify(items)
   if(blocked){assert.ok(!e.state.passing);blockedFrames++}
  }
  assert.ok(blockedFrames>0)
 }
})
test('No passing on a zebra or gate, and an active emergency still obeys closed railway crossing',()=>{
 const l=route(),v=car(l,72,10),e=fire(l,40,{gates:[{k:0,gate:90,at:96,dir:1}]})
 l.priorityCrossings=[{x:85,y:0}]
 advanceRoad([v,e],new Set(),.1);assert.ok(!e.state.passing)
 const lone=fire(l,55,{gates:e.gates})
 for(let i=0;i<80;i++)advanceRoad([lone],new Set([0]),.1)
 assert.ok(lone.state.d<=90-lone.half-1+.01)
})
test('Real GPS bus remains on its route with no yielding shift or emergency speed cap',()=>{
 const l=route(),v=car(l,72,10,{bus:true,gps:true,half:5.2,width:1.21}),e=fire(l,32)
 const caps=emergencyPriority([e,v],.1)
 assert.equal(caps.has(v.state),false);assert.equal(v.state.lateral??0,0);assert.ok(!e.state.passing)
})
test('Pedestrian approach reservation keeps new crossings clear, but actual body collision lets existing pedestrian leave',()=>{
 const l=route(),v=fire(l,30),w={p:[47,1.8],r:.6}
 const clear=emergencyApproach([v]);assert.equal(clear([58,1.8],.5),false);assert.equal(clear([58,5.5],.5),true)
 assert.equal(emergencyApproach([car(l,30,10)])([58,1.8],.5),true)
 for(let i=0;i<30;i++)advanceRoad([v],new Set(),.1,[w])
 assert.ok(!roadOverlap(vehiclePose(v),walkerBox(w.p,w.r)));assert.ok(v.state.d<47-v.half)
 w.p=[47,5.5]
 for(let i=0;i<45;i++)advanceRoad([v],new Set(),.1,[w])
 assert.ok(v.state.d>47+v.half)
})

import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {transportDetails} from '../src/topology.js'
import {laneMatcher} from '../src/road-collision.js'
import {routeGates} from '../src/road-traffic.js'
test('Pass on surveyed Nádražní road segment using actual mapped lane and crossings',()=>{
 const read=n=>JSON.parse(fs.readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
 const city=cityData(read('city'),read('square')),roads=transportDetails(city.lines,city.props)
 const orig=city.lines.find(l=>l.id===283082965)
 const i=orig.pts.findIndex(p=>p[0]===-172.9&&p[1]===-213.2)
 const pts=orig.pts.slice(i,i+2)
 assert.deepEqual(pts,[[-172.9,-213.2],[-202.2,-75.5]])
 const l=laneMatcher(city.lines)(distancePath(pts))
 l.priorityCrossings=roads.zebras
 assert.equal(laneOffset(l,20),1.6)
 const gates=routeGates(l,roads.crossings)
 const v=car(l,48,8.5,{gates}),e=fire(l,12,{gates,maxSpeed:17.8,target:t=>12+t*17.8})
 let waited=false,passed=false
 for(let i=0;i<62;i++){
  advanceRoad([v,e],new Set(),.1);verify([v,e])
  waited ||= v.state.speed<.01
  passed ||= e.state.d>v.state.d+e.half+v.half+3&&Math.abs(v.state.lateral||0)<.01&&Math.abs(e.state.lateral||0)<.01
 }
 assert.ok(waited&&passed)
})

import {vehicleIndicator} from '../src/indicators.js'
test('Yielding signals right; returning signals left; emergency signals left then right, dark phase and expiration are respected',()=>{
 const l=route(),v=car(l,72,10),e=fire(l,32),items=[e,v],cache={}
 let yielded=false,returned=false,passed=false,returnedEmergency=false
 for(let i=0;i<150;i++){
  advanceRoad(items,new Set(),.1,[],cache);verify(items)
  yielded ||= v.state.maneuverSignal===1;returned ||= v.state.maneuverSignal===-1
  passed ||= e.state.maneuverSignal===-1;returnedEmergency ||= e.state.maneuverSignal===1
 }
 assert.ok(yielded&&returned&&passed&&returnedEmergency)
 assert.equal(v.state.maneuverSignal,0);assert.equal(e.state.maneuverSignal,0)
 assert.equal(vehicleIndicator(l,50,0,10,1),1);assert.equal(vehicleIndicator(l,50,0,10,-1),-1)
 assert.equal(vehicleIndicator(l,50,400,10,1),0)
 assert.equal(vehicleIndicator(l,50,0,10,0),0)
})
