import test from 'node:test'
import assert from 'node:assert/strict'
import {sceneWaiting,trafficStep,hitGrid,screenBounds} from '../src/performance.js'
import {depthTiles,DEPTH_TILE} from '../src/depth.js'
import {recoverTrip} from '../src/pedestrian-trips.js'
import {pointIn} from '../src/geo.js'

test('camera pose and viewport stay consistent across rotations and tall screens',()=>{
 const s={u:0,v:0,w:800,h:1000,s:8,q:0,future:false}
 const v={u:0,v:0,w:700,h:900,z:8,q:0,future:false}
 assert.equal(sceneWaiting(s,v),false)
 assert.equal(sceneWaiting(s,{...v,q:1}),true)
 assert.equal(sceneWaiting(s,{...v,h:1800}),true)
 assert.equal(sceneWaiting(s,{...v,future:true}),true)
 assert.equal(sceneWaiting(null,v),true)
})
test('frame gaps do not produce oversized motion steps',()=>{
 assert.equal(trafficStep(.016),.016)
 assert.equal(trafficStep(4),.12)
 assert.equal(trafficStep(16),0)
 assert.equal(trafficStep(-1),0)
})
test('spatial hit selection retains original order and works at negative coordinates',()=>{
 const hits=[[1,[[-20,-20],[80,-20],[80,80],[-20,80]]],[2,[[1,1],[9,1],[9,9],[1,9]]],[3,[[200,200],[210,200],[210,210],[200,210]]]]
 const grid=hitGrid(hits)
 for(const p of [[5,5],[-10,-10],[205,205],[80,0],[150,100]]){
  assert.deepEqual(grid(...p).filter(h=>pointIn(p,h[1])),hits.filter(h=>pointIn(p,h[1])))
 }
 assert.deepEqual(screenBounds([[1,2],[-3,9],[8,-4]],2),[-5,-6,10,11])
})
test('depth tile optimization preserves every maximum on uneven sizes',()=>{
 const w=35,h=19,stride=Math.ceil(w/DEPTH_TILE)
 const levels=Float32Array.from({length:w*h},(_,i)=>i%5===0?-Infinity:Math.sin(i)*17)
 const old=new Float32Array(stride*Math.ceil(h/DEPTH_TILE)).fill(-Infinity)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=Math.floor(y/DEPTH_TILE)*stride+Math.floor(x/DEPTH_TILE)
  old[i]=Math.max(old[i],levels[y*w+x]+y+.5)
 }
 assert.deepEqual(depthTiles(levels,w,h).max,old)
})
test('blocked pedestrian can choose a shorter connected alternative without teleporting',()=>{
 const nodes=[{id:0,p:[0,0],edges:new Map([[1,2],[2,3]])},{id:1,p:[2,0],edges:new Map([[0,2]])},{id:2,p:[0,3],edges:new Map([[0,3]])}]
 const a={graph:{nodes,targets:new Set([1,2])},node:0,p:[.3,0],recent:[],roll:()=>.5,minDistance:20,wait:13}
 assert.equal(recoverTrip(a,1),true)
 assert.deepEqual(a.trip.path,[0,2])
 assert.deepEqual(a.p,[.3,0])
 assert.equal(a.next,0)
})
