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
