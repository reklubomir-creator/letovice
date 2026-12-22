import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {pedestrianClearance,clearWalkSegments,walkerRadius,roomFor,stepWalker} from '../src/pedestrian-space.js'
test('market props, mapped trees and buildings reserve real ground',()=>{
 const c=pedestrianClearance({square:{square:[],nativityApprox:[-37.5,-9.6],trees:[[10,10]],benches:[],beds:[]},buildings:[{rings:[[[0,0],[4,0],[4,4],[0,4]]]}]})
 assert.equal(c.safe([-49,-10],.48),true)
 assert.equal(c.safe([-37.5,-9.6],.48),false)
 assert.equal(c.safe([10,10],.48),false)
 assert.equal(c.safe([2,2],.48),false)
 assert.equal(c.safe([20,20],.48),true)
})
test('walks are split at obstacles and stroller requires more clearance',()=>{
 const l=distancePath([[-10,0],[10,0]]),safe=(p,r)=>Math.abs(p[0])>2+r
 const parts=clearWalkSegments(l,.5,safe)
 assert.equal(parts.length,2)
 assert.ok(parts.every(p=>p.pts.every(q=>safe(q,.5))))
 assert.ok(walkerRadius({type:'stroller'})>walkerRadius({type:'adult'}))
})
test('walker waits instead of passing through another person',()=>{
 const a={route:distancePath([[0,0],[10,0]]),d:1,p:[1,0],dir:1,r:.48,speed:1},other={p:[2.15,0],r:.48}
 assert.equal(roomFor([1.18,0],a.r,[other]),false)
 stepWalker(a,.18,[other],()=>true);assert.deepEqual(a.p,[1,0])
 for(let i=0;i<11;i++)stepWalker(a,.18,[other],()=>true)
 assert.ok(a.dir===-1||a.p[0]<1)
})

test('primary school has wall clearance except at the actual passage',()=>{
 const ring=[[580,289.1],[595,289.1],[595,294.9],[580,294.9]]
 const c=pedestrianClearance({buildings:[{id:55935891,rings:[ring]}]})
 assert.equal(c.safe([582,288.85],.4),false)
 assert.equal(c.safe([582,288.5],.4),true)
 assert.equal(c.safe([582,292],.4),false)
 assert.equal(c.safe([588.1,292],.4),true)
 assert.equal(c.safe([587.5,288.9],.4),true)
 assert.equal(c.safe([588.1,292],1.05),false)
})

test('forest centre indexing preserves collision and occlusion across cell edges',()=>{
 const forestPoints=[[160,160],[-160,34],[-153,36]] // two replaced Havel trees
 const c=pedestrianClearance({forestPoints})
 assert.equal(c.safe([158.7,160],.5),false) // neighbouring cell, inside radius
 assert.equal(c.safe([158.5,160],.5),true)
 assert.equal(c.safe([161.3,160],.5),false)
 assert.equal(c.safe([-153,36],.5),true)
 const M={z:1,screen:(x,y)=>[x,y]},profile={height:1,type:'adult'}
 assert.equal(c.occluded(M,[160,157],160,157,profile),true)
 assert.equal(c.occluded(M,[160,166],160,166,profile),false)
 // The second clearance (patrol layout) reuses the same forest without mutation.
 assert.equal(pedestrianClearance({forestPoints}).safe([158.7,160],.5),false)
})
