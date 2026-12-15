import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {routeGates,advanceRoad} from '../src/road-traffic.js'
import {livery} from '../src/livery.js'
const crossing={x:0,y:0,angle:0,w:6,points:[[-2,0],[2,0]]}
const route=distancePath([[-100,0],[100,0]])
const gates=routeGates(route,[crossing])
test('Crossing stop lines exist only on intersecting routes, in both directions',()=>{
 assert.equal(gates.length,1);assert.equal(gates[0].gate,94.7)
 const reverse=routeGates(distancePath([[100,0],[-100,0]]),[crossing])
 assert.equal(reverse[0].dir,-gates[0].dir)
 assert.equal(routeGates(distancePath([[-100,20],[100,20]]),[crossing]).length,0)
})
test('Cars and buses queue and restart without jumping',()=>{
 const make=(d,half)=>({state:{d,time:d/10,speed:10},half,maxSpeed:10,target:t=>10*t,gates})
 const car=make(84,2.13),bus=make(67,5.2),items=[bus,car]
 for(let i=0;i<80;i++)advanceRoad(items,new Set([0]),.25)
 assert.ok(Math.abs(car.state.d-(gates[0].gate-car.half-1))<.01)
 assert.ok(car.state.d-bus.state.d>=car.half+bus.half+1.99)
 assert.ok(bus.state.speed<.01)
 const before=car.state.d
 advanceRoad(items,new Set(),.25)
 assert.ok(car.state.d>before&&car.state.d-before<.2)
 for(let i=0;i<40;i++)advanceRoad(items,new Set(),.25)
 assert.ok(car.state.d>100&&bus.state.d>100)
})
test('Regional and carrier liveries are distinct',()=>{
 assert.equal(livery({line:'S2'}).stripe,livery({line:'273'}).stripe)
 assert.notEqual(livery({line:'R19'}).stripe,livery({line:'S2'}).stripe)
 assert.equal(livery({line:'273'}).operator,'ČSAD Tišnov')
 assert.equal(livery({line:'X',operator:'RegioJet'}).base,'#f5cf25')
})

import {roadPose,walkerBox,roadOverlap} from '../src/road-collision.js'
test('Road traffic yields to a pedestrian even across a long frame and resumes',()=>{
 for(const half of [2.13,4.05,5.2,8.1]){
  const state={d:80,time:0,speed:14},walker={p:[0,1.35],r:.7}
  const item={state,l:route,half,width:1.21,maxSpeed:14,gates:[],target:t=>80+14*t}
  advanceRoad([item],new Set(),3,[walker])
  assert.ok(state.d>80&&state.d<100-half)
  assert.ok(!roadOverlap(roadPose(route,state.d,half,1.21),walkerBox(walker.p,walker.r)))
  walker.p=[0,5]
  for(let i=0;i<60;i++)advanceRoad([item],new Set(),.1,[walker])
  assert.ok(state.d>100+half)
 }
})

import {laneMatcher,laneOffset} from '../src/road-collision.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {cityData,along} from '../src/geo.js'
import {readFileSync} from 'node:fs'
test('Pražská: both separate carriageways leave the sidewalk clear',()=>{
 const {lines}=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),{})
 const match=laneMatcher(lines),clearance=pedestrianClearance({lines})
 for(const id of [39116457,1370663848]){
  const l=lines.find(l=>l.id===id),route=match(distancePath(l.pts))
  for(let d=20;d<route.len-20;d+=3){
   const [x,y,dx,dy]=along(route,d),p=[x-2.5*dy,y+2.5*dx]
   assert.equal(laneOffset(route,d),0)
   assert.ok(clearance.inRoad([x,y]))
   assert.ok(!roadOverlap(roadPose(route,d,5.2,1.21),walkerBox(p,.48)))
  }
 }
 assert.equal(laneOffset(match(distancePath([[0,0],[12,0]])),6),1.35)
})
