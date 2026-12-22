import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath,bounds} from '../src/geo.js'
import {walkingGraph,chooseTrip,planTrip,advanceTrip} from '../src/pedestrian-trips.js'
const line=(pts,k='footway')=>({k,w:2,b:bounds(pts),...distancePath(pts)})
const area=[-5,-5,100,100],safe=()=>true
test('a trip can follow connected footways to a real destination, with no jumps',()=>{
 const a=line([[0,0],[30,0]]),b=line([[30,0],[30,40]])
 const g=walkingGraph([a,b],area,.48,safe,false,[{id:'shop',x:30,y:40}])
 const from=g.sources.get(a)[0],trip=chooseTrip(g,from,[],()=>0)
 assert.ok(trip.length>45)
 assert.ok(trip.path.some(i=>g.nodes[i].l===b))
 assert.ok(trip.path.slice(1).every((id,i)=>g.nodes[trip.path[i]].edges.has(id)))
 assert.equal(g.nodes[trip.goal].goal,'shop')
})
test('unmapped gap and steps cannot be used as shortcuts',()=>{
 const a=line([[0,0],[30,0]]),b=line([[35,0],[65,0]]),steps=line([[30,0],[30,40]],'steps')
 const g=walkingGraph([a,b,steps],area,1.05,safe,true)
 assert.equal(g.sources.has(steps),false)
 const trip=chooseTrip(g,g.sources.get(a)[0],[],()=>0)
 assert.ok(trip.path.every(i=>g.nodes[i].l===a))
})
test('blocked walker never advances through another pedestrian',()=>{
 const l=line([[0,0],[50,0]]),g=walkingGraph([l],area,.48,safe),node=g.sources.get(l)[0]
 const a={i:1,graph:g,node,p:g.nodes[node].p.slice(),r:.48,speed:1,roll:()=>0,recent:[],minDistance:20,wait:0}
 assert.ok(planTrip(a))
 const other={p:[1.12,0],r:.48}
 advanceTrip(a,.1,[other],safe)
 // A safe small sidestep is permitted, but never a collision or a jump.
 assert.ok(Math.hypot(a.p[0]-other.p[0],a.p[1]-other.p[1])>=a.r+other.r+.12-1e-8)
 assert.ok(Math.hypot(...a.p)<=.1+1e-8)
 assert.ok(a.p[0]<.05)
})
test('arrival pauses and selects a different destination, not a ping-pong leg',()=>{
 const l=line([[0,0],[90,0]]),g=walkingGraph([l],area,.48,safe,false,[{id:'one',x:30,y:0},{id:'two',x:65,y:0}])
 const node=g.sources.get(l)[0],a={i:1,graph:g,node,p:[0,0],r:.48,speed:1,roll:()=>0,recent:[],minDistance:20,wait:0}
 assert.ok(planTrip(a))
 const old=a.trip.goal
 for(let i=0;i<1000&&a.trip;i++)advanceTrip(a,.18,[],safe)
 assert.ok(a.dwell>0);assert.equal(a.node,old)
 for(let i=0;i<100&&a.dwell>0;i++)advanceTrip(a,.18,[],safe)
 if(a.trip)assert.notEqual(a.trip.goal,node)
})

test('opposing adults pass on their right without stopping or overlap',()=>{
 const l={...line([[0,0],[24,0]]),w:2.4},g=walkingGraph([l],area,.40,safe)
 const ids=g.sources.get(l)
 const make=(key,route)=>({key,i:key,graph:g,node:route[0],p:g.nodes[route[0]].p.slice(),r:.40,speed:1,roll:()=>0,recent:[],minDistance:20,wait:0,trip:{path:route,goal:route.at(-1)},next:1})
 const a=make('a',ids),b=make('b',ids.slice().reverse())
 for(let i=0;i<500&&a.trip&&b.trip;i++){
  advanceTrip(a,.1,[b],safe);advanceTrip(b,.1,[a],safe)
  assert.ok(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1])>=a.r+b.r+.12-1e-8)
 }
 assert.ok(a.p[0]>18&&b.p[0]<6)
})

const routed=(g,key,route,r=.4)=>({key,i:key,graph:g,node:route[0],p:g.nodes[route[0]].p.slice(),r,speed:1,roll:()=>0,recent:[],minDistance:20,wait:0,trip:{path:route,goal:route.at(-1)},next:1})
test('adult and stroller actually pass within a 3.25m mapped pavement, without wall contact',()=>{
 const width=3.25,l={...line([[0,0],[24,0]]),w:width}
 const legal=(p,r)=>Math.abs(p[1])+r<=width/2+1e-8
 const g=walkingGraph([l],area,1.05,legal),ids=g.sources.get(l)
 const a=routed(g,'adult',ids),b=routed(g,'stroller',ids.slice().reverse(),1.05)
 for(let i=0;i<450&&a.trip&&b.trip;i++){
  const before=[a.p.slice(),b.p.slice()]
  advanceTrip(a,.1,[b],legal);advanceTrip(b,.1,[a],legal)
  for(const [j,o] of [a,b].entries()){
   assert.ok(legal(o.p,o.r));assert.ok(Math.hypot(o.p[0]-before[j][0],o.p[1]-before[j][1])<=.1+1e-8)
  }
  assert.ok(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1])>=a.r+b.r+.12-1e-8)
 }
 assert.ok(a.p[0]>18&&b.p[0]<6)
})

test('a hidden indoor dwell does not block a pedestrian on the outside path',()=>{
 const l=line([[0,0],[20,0]]),g=walkingGraph([l],area,.4,safe),ids=g.sources.get(l)
 const a=routed(g,'a',ids)
 const n=g.nodes[ids[1]];n.entrance={id:'door'}
 const indoor={...routed(g,'b',ids),node:n.id,p:n.p.slice(),dwell:60}
 for(let i=0;i<40;i++)advanceTrip(a,.1,[indoor],safe)
 assert.ok(a.p[0]>2.5)
 assert.equal(indoor.dwell,60)
})

test('a narrow crossing gives its existing walker priority and waits on the blocked pavement without overlap',()=>{
 const l={...line([[0,0],[12,0]]),w:1.15},branch={...line([[12,0],[12,10]]),w:1.15}
 const legal=(p,r)=>(Math.abs(p[1])<=.575-r+1e-8&&p[0]>=-.1&&p[0]<=12+.1)||(Math.abs(p[0]-12)<=.575-r+1e-8&&p[1]>=0&&p[1]<=10)
 const crossing=p=>p[0]>2&&p[0]<8.5&&p[1]<.3
 const g=walkingGraph([l,branch],area,.4,legal),ids=g.sources.get(l)
 const e=routed(g,'z-exiting',ids.slice(4)),w=routed(g,'a-waiting',ids.slice().reverse())
 let cleared=false
 for(let i=0;i<600&&!cleared;i++){
  for(const a of [e,w]){a.crossing=crossing(a.p);a.crossingAge=a.crossing?(a.crossingAge||0)+.1:0}
  const before=[e.p.slice(),w.p.slice()]
  advanceTrip(e,.1,[w],legal,legal,crossing);advanceTrip(w,.1,[e],legal,legal,crossing)
  for(const [j,a] of [e,w].entries()){
   assert.ok(legal(a.p,a.r));assert.ok(Math.hypot(a.p[0]-before[j][0],a.p[1]-before[j][1])<=.1+1e-8)
  }
  assert.ok(Math.hypot(e.p[0]-w.p[0],e.p[1]-w.p[1])>=e.r+w.r+.12-1e-8)
  cleared=e.p[0]>=9
 }
 assert.ok(cleared,'existing crossing pedestrian must get to the pavement')
})

test('a wider right-hand passing offset cannot create a new crossing into adjacent traffic lanes',()=>{
 const l={...line([[0,0],[24,0]]),w:4},g=walkingGraph([l],area,.4,safe),ids=g.sources.get(l)
 const a=routed(g,'a',ids)
 const road=p=>p[1]>.6
 for(let i=0;i<100;i++){
  advanceTrip(a,.1,[],safe,safe,road)
  assert.ok(!road(a.p))
 }
 assert.ok(a.p[0]>8)
})
