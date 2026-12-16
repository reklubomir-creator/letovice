import test from 'node:test'
import assert from 'node:assert/strict'
import {railDepthFaces} from '../src/rail-depth.js'
import {camera,UP} from '../src/geo.js'
import {makeDepth} from '../src/depth.js'
test('raised track geometry retains physical width and elevation at all bearings',()=>{
 const l={k:'rail',w:3,len:10,d:[0,10],pts:[[-216,-58],[-216,-48]],profile:[[-216,-58,4.5],[-216,-48,4.5]]}
 for(const q of [0,.5,1,1.5,2,2.5,3,3.5]){
  const cam=camera(()=>329,q),origin=cam.proj(-216,-53,4.5),s=5
  const a={cam,s,point:(x,y,z,base)=>{const [u,v]=cam.proj(x,y,z,base);return [(u-origin[0])*s+100,(v-origin[1])*s+100]},visible:()=>true}
  const faces=railDepthFaces(l,a)
  assert.equal(faces.length,5)
  const {len,d,...incomplete}=l
  assert.deepEqual(railDepthFaces(incomplete,a),faces)
  for(const face of faces)for(const p of face)assert.ok(Math.abs(p[2]-4.5*s*UP)<1e-8)
  const buffer=makeDepth(200,200)
  buffer.face(123,[[70,70,0],[130,70,0],[130,130,0],[70,130,0]])
  for(const face of faces)buffer.face(0,face)
  assert.equal(buffer.at(100,100),0)
  buffer.face(456,[[95,95,50],[105,95,50],[105,105,50],[95,105,50]])
  assert.equal(buffer.at(100,100),456)
 }
})
test('unraised distant tracks do not add redundant depth surfaces',()=>{
 const l={k:'rail',w:3,len:20,d:[0,20],pts:[[0,0],[0,20]]}
 const cam=camera(()=>329)
 assert.deepEqual(railDepthFaces(l,{cam,s:5,point:cam.proj,visible:()=>true}),[])
})

test('missing chainage on unprofiled raised track is reconstructed; degenerate tracks are ignored',()=>{
 const cam=camera(()=>329),a={cam,s:5,point:cam.proj,visible:()=>true}
 const l={k:'rail',w:3,pts:[[-216,-58],[-216,-48]]}
 const faces=railDepthFaces(l,a)
 assert.equal(faces.length,5)
 assert.ok(faces.flat(2).every(Number.isFinite))
 assert.deepEqual(faces,railDepthFaces({...l,len:10,d:[0,10]},a))
 assert.deepEqual(railDepthFaces({...l,pts:[[0,0],[0,0]]},a),[])
})
