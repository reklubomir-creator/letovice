import test from 'node:test'
import assert from 'node:assert/strict'
import {makeDepth} from '../src/depth.js'
test('opaque sprite pixels retain foot depth and transparent pixels do not occlude',()=>{
 const d=makeDepth(8,8),rgba=new Uint8ClampedArray(16)
 rgba[3]=255;rgba[15]=255
 d.sprite({left:2,top:2,w:2,h:2,y:6,rgba})
 assert.equal(d.levels[2*8+2],3.5)
 assert.equal(d.levels[2*8+3],-Infinity)
 assert.equal(d.levels[3*8+3],2.5)
 d.sprite({left:2,top:2,w:2,h:2,y:4,rgba})
 assert.equal(d.levels[2*8+2],3.5)
})

import {camera,groundDepthY,RELIEF,UP} from '../src/geo.js'
import {person} from '../src/life.js'

test('a raised station facade does not amputate a foreground walker and still hides one behind it',()=>{
 for(const elevation of [333.5,351,325])for(const q of [0,1.25,2.1,3.8]){
  const cam=camera(()=>elevation,q),s=16,oy=96+(elevation-329)*RELIEF*s,ox=96
  // Same projected X, varying depth along the view ray.
  const at=d=>[-cam.S*d,cam.C*d]
  const point=([x,y],z)=>cam.proj(x,y,z).map((v,i)=>v*s+(i?oy:ox))
  const depth=([x,y])=>groundDepthY(cam,x,y,s,oy)
  const ground=point([0,0],0)[1]
  const roof=point([0,0],3.2)[1]
  const base=(elevation-329)*RELIEF*s,top=base+3.2*UP*s
  const d=makeDepth(192,192)
  d.face(1,[[ox-45,ground,base],[ox+45,ground,base],[ox+45,roof,top],[ox-45,roof,top]])
  const row=Math.floor(ground-8),limit=d.levels[row*192+ox]+row+.5
  assert.ok(Math.abs(limit-depth([0,0]))<1e-4)
  assert.ok(depth(at(.8))>limit,'foreground head visible')
  assert.ok(depth(at(-.8))<limit,'background head hidden')
  if(elevation>329)assert.ok(point(at(.8),0)[1]<limit,'old projected-foot method hides the foreground head')
 }
})

test('the walking sprite uses its world anchor, not its raster position, for clipping',()=>{
 const seen=[]
 const c=new Proxy({},{get:(_,key)=>key==='save'||key==='restore'?()=>{}:()=>{}})
 const M={z:4,c,depthY:(x,y)=>{assert.deepEqual([x,y],[9,17]);return 71},clipStatic:(...args)=>seen.push(args)}
 person(M,[9,17],52,49,12,0,true)
 assert.equal(seen.length,1)
 assert.equal(seen[0][0],71)
 assert.ok(seen[0][1]<52&&seen[0][2]<49&&seen[0][3]>52&&seen[0][4]>49)
})
