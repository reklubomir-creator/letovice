import test from 'node:test'
import assert from 'node:assert/strict'
import {camera,groundDepthY} from '../src/geo.js'
import {makeDepth} from '../src/depth.js'
import {nativity} from '../src/winter.js'

test('both nativity roof planes mask walkers behind the roof but not in front or through the open shelter',()=>{
 for(const q of [.12,.55,1.15,1.9,2.65,3.3]){
  const cam=camera(()=>329,q),s=18,w=280,h=280,ox=140,oy=183
  const depth=makeDepth(w,h)
  const a={cam,s,P:{snow:'#ffffff'},point:(x,y,z,base)=>{const [u,v]=cam.proj(x,y,z,base);return [u*s+ox,v*s+oy]},
   depthY:(x,y)=>groundDepthY(cam,x,y,s,oy),poly(){},line(){},spark(){}}
  nativity(a,0,0)
  assert.equal(a.staticDepthFaces.length,2)
  for(const face of a.staticDepthFaces)depth.face(0,face)
  for(const k of [-1,1]){
   const [u,v]=a.point(k*1.33,0,3.55-.83*1.33/2.15,329)
   const z=depth.levels[Math.floor(v)*w+Math.floor(u)]
   const front=a.depthY(k*1.33,0)
   assert.ok(Number.isFinite(z),'the roof writes depth at angle '+q)
   assert.ok(front-40-v<z&&front+40-v>z,'distinguishes a walker before and behind at angle '+q)
  }
  const [u,v]=a.point(0,0,.2,329)
  assert.equal(depth.levels[Math.floor(v)*w+Math.floor(u)],-Infinity,'open space beneath the roof remains open')
 }
})
