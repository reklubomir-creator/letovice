import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {advanceRoad,followingCaps} from '../src/road-traffic.js'
import {roadPose,roadOverlap} from '../src/road-collision.js'
test('three buses follow a slow leader through a bend without overlap, stalls or removal',()=>{
 const path=distancePath([[0,0],[90,0],[130,35],[280,35],[380,80]])
 const items=[{d:60,s:6},{d:35,s:14},{d:10,s:17}].map(({d,s},i)=>({
  id:'bus:'+i,bus:true,l:path,half:5.2,width:1.21,maxSpeed:s,target:t=>d+s*t,gates:[],state:{d,time:0,speed:s}
 }))
 const initial=items.map(v=>v.state.d),cache={}
 for(let i=0;i<320;i++){
  const removed=advanceRoad(items,new Set(),.1,[],cache)
  assert.equal(removed.size,0)
  for(let j=1;j<items.length;j++){
   const [a,b]=[items[j-1],items[j]].map(v=>roadPose(v.l,v.state.d,v.half,v.width))
   assert.ok(!roadOverlap(a,b),[i,j,items[j-1].state.d,items[j].state.d].join('/'))
  }
 }
 for(const [i,v] of items.entries())assert.ok(v.state.d-initial[i]>100)
})
test('predictive cap applies to slower leader rather than oncoming or real GPS bus',()=>{
 const path=distancePath([[0,0],[200,0]]),reverse=distancePath([[200,0],[0,0]])
 const make=(l,d,s,gps=false)=>({l,state:{d,speed:s},half:2,width:1,maxSpeed:15,gps})
 const car=make(path,10,15),leader=make(path,26,4),opposite=make(reverse,174,3),real=make(path,5,15,true)
 const caps=followingCaps([car,leader,opposite,real])
 assert.ok(caps.get(car)<15)
 assert.equal(caps.has(real),false)
 assert.equal(followingCaps([car,opposite]).has(car),false)
})
