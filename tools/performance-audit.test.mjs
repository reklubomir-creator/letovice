import test from 'node:test'
import assert from 'node:assert/strict'
import {sceneWaiting,sceneRequest,previewScene,rotationPreviewAngle,mousePanLead,easedPhase,trafficStep,hitGrid,screenBounds} from '../src/performance.js'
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
test('a scene is never used if any edge would expose the gray canvas',()=>{
 const s={u:0,v:0,w:800,h:1000,s:8,q:0,future:false}
 const v={u:0,v:0,w:700,h:900,z:8,q:0,future:false}
 assert.equal(sceneWaiting(s,{...v,u:6}),false)
 assert.equal(sceneWaiting(s,{...v,u:7}),true)
 assert.equal(sceneWaiting(s,{...v,z:7}),true)
 assert.equal(sceneWaiting(s,{...v,v:7}),true)
})
test('preview is bounded and covers the visible pan target; easing lands exactly',()=>{
 const v={u:100,v:100,w:1366,h:768,z:8,q:0,ratio:.84,future:false}
 const full=sceneRequest(v,false),preview=sceneRequest(v,true,400,[1000,-1000])
 assert.ok(preview.w*preview.h<full.w*full.h*.3)
 assert.equal(sceneWaiting(preview,v),false)
 assert.deepEqual(easedPhase(0,0,230),{f:0,m:0})
 assert.deepEqual(easedPhase(230,0,230),{f:1,m:1})
 assert.ok(easedPhase(115,0,230).m>.5)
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

test('mouse preview looks ahead without exposing blanks, including reversals',()=>{
 const view={u:100,v:100,w:1440,h:900,z:8,q:0,ratio:.84,future:false}
 assert.deepEqual(mousePanLead(100,100,{u:98,v:101,now:100},120,102),[12,-6])
 assert.deepEqual(mousePanLead(100,100,{u:98,v:101,now:100},220,102),[0,0])
 for(const pan of [[1000,0],[-1000,0],[1000,1000],[-1000,-1000]]){
  const legacy=sceneRequest(view,true,140,pan)
  const predicted=sceneRequest(view,true,140,pan,true)
  assert.ok(sceneWaiting(predicted,view)===false)
  assert.ok(Math.abs(predicted.u-view.u)>=Math.abs(legacy.u-view.u))
  assert.equal(predicted.w*predicted.h,legacy.w*legacy.h)
 }
})

test('settled rotation renders one fast frame at the final angle, then sharpens',()=>{
 const view={u:0,v:0,w:1440,h:900,z:8,q:1/18,ratio:.84,future:false}
 assert.equal(previewScene(null,view,false),false)
 const prior=sceneRequest({...view,q:0},false)
 assert.equal(previewScene(prior,view,false),true)
 assert.equal(previewScene(prior,{...view,future:true},false),false)
 assert.equal(previewScene(prior,{...view,w:1200},false),false)
 assert.equal(previewScene(prior,{...view,q:0,u:100},false),false)
 const interim=sceneRequest(view,true)
 assert.equal(sceneWaiting(interim,view),false)
 assert.equal(previewScene(interim,view,false),false)
 assert.ok(interim.w*interim.h<sceneRequest(view,false).w*sceneRequest(view,false).h)
})

test('desktop rotation previews target the exact wrapped angle once inside measured lead time',()=>{
 const turn={start:100,duration:230,to:-5/90}
 assert.equal(rotationPreviewAngle(turn,100,60),null)
 assert.equal(rotationPreviewAngle(turn,200,60),null)
 assert.equal(rotationPreviewAngle(turn,250,60),4-5/90)
 assert.equal(rotationPreviewAngle(turn,250,60,true),null)
 assert.equal(rotationPreviewAngle(turn,250,60,false),4-5/90)
 assert.equal(rotationPreviewAngle(turn,190,170),4-5/90)
 assert.equal(rotationPreviewAngle(turn,330,170),null)
 assert.equal(rotationPreviewAngle(null,250,170),null)
 assert.equal(rotationPreviewAngle({...turn,to:4.5},250,60),.5)
})

test('active two-finger rotation reduces only the preview overscan and still covers the full pose',()=>{
 const view={u:12,v:-8,w:390,h:844,z:15,q:3.60,ratio:1,future:false}
 const ordinary=sceneRequest(view,true,100,[0,0])
 const compact=sceneRequest(view,true,100,[150,-80],false,true)
 assert.equal(compact.s,ordinary.s)
 assert.equal(compact.q,view.q)
 assert.equal(compact.u,view.u);assert.equal(compact.v,view.v)
 assert.ok(compact.w*compact.h<ordinary.w*ordinary.h*.72)
 assert.equal(sceneWaiting(compact,view),false)
 assert.equal(sceneWaiting(compact,{...view,q:view.q+.001}),true)
 assert.deepEqual(sceneRequest(view,false,100,[0,0],false,true),sceneRequest(view,false,100,[0,0]))
})
