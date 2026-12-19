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
   if(Math.hypot(x-91.5,y+265.2)>28)assert.equal(laneOffset(route,d),0)
   assert.ok(clearance.inRoad([x,y]))
   assert.ok(!roadOverlap(roadPose(route,d,5.2,1.21),walkerBox(p,.48)))
  }
 }
 assert.equal(laneOffset(match(distancePath([[0,0],[12,0]])),6),1.35)
})

import {collisionLimitedRoad} from '../src/road-collision.js'
function checkPassing(pts,match,halves){
 const pair=[pts,[...pts].reverse()].map((path,i)=>({
  l:match(distancePath(path)),half:halves[i],width:halves[i]>2.2?1.21:.99,nextSpeed:10,from:0
 }))
 for(let i=0;i<Math.ceil(pair[0].l.len*4);i++){
  for(const v of pair)v.next=Math.min(v.from+.5,v.l.len)
  collisionLimitedRoad(pair)
  for(const v of pair)v.from=v.next
  const [a,b]=pair.map(v=>roadPose(v.l,v.from,v.half,v.width))
  assert.ok(!roadOverlap(a,b))
  if(pair.every(v=>v.from>=v.l.len))return
 }
 assert.fail('Oncoming vehicles did not clear the road')
}
test('Pražská at PENNY: two-way traffic clears the taper and bends',()=>{
 const city=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),{})
 const match=laneMatcher(city.lines)
 const pts=[299638891,299638893].flatMap((id,i)=>city.lines.find(l=>l.id===id).pts.slice(i?1:0))
 for(const halves of [[2.13,2.13],[2.13,8.1],[5.2,5.2],[8.1,8.1]])checkPassing(pts,match,halves)
})
test('One vehicle waits before an obstructed corner and resumes',()=>{
 for(const degree of [45,55,60,70,80,90]){
  const t=degree*Math.PI/180
  checkPassing([[0,0],[30,0],[30+30*Math.cos(t),30*Math.sin(t)]],l=>l,[2.13,2.13])
 }
})

import {transportDetails} from '../src/topology.js'
import {coords} from '../src/geo.js'
test('Pražská zebra retains two lanes through the fork on actual routes',()=>{
 const city=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),{})
 const match=laneMatcher(city.lines)
 const z=transportDetails(city.lines,city.props).zebras.filter(p=>Math.hypot(p.x-91.5,p.y+265.2)<1)
 assert.deepEqual(z.map(p=>p.w),[8])
 const paths=JSON.parse(readFileSync(new URL('../data/traffic.json',import.meta.url))).paths
 const directions=new Map()
 for(const path of paths){
  const pts=coords(path),i=pts.findIndex(([x,y])=>x===91.5&&y===-265.2)
  if(i<1||!pts[i+1])continue
  const sign=Math.sign(pts[i+1][1]-pts[i-1][1])
  if(!directions.has(sign)){
   const r=match(distancePath(pts))
   directions.set(sign,(d,h)=>roadPose(r,r.d[i]+sign*d,h,1.25))
  }
 }
 for(const h of [2.13,5.2,8.1])for(let d=-15;d<=40;d+=.5){
  const a=directions.get(1)(d,8.1)
  for(let j=-17;j<=17;j+=.5)
   assert.ok(!roadOverlap(a,directions.get(-1)(d+j,h)),[h,d,j].join(','))
 }
})

test('IDS JMK buses use regional red, white and silver without replacing railway liveries',()=>{
 const bus=livery({line:'271',scheduleSource:'IDS JMK'},'bus')
 assert.deepEqual([bus.roof,bus.base,bus.lower,bus.mark],['#c9233b','#f0f0ee','#aeb6bd','#27568e'])
 assert.equal(livery({line:'271',operator:'ČSAD Tišnov'},'bus').mark,bus.mark)
 assert.notEqual(livery({line:'S2',scheduleSource:'IDS JMK'},'train').roof,bus.roof)
})
