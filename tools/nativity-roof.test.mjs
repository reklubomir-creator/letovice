import {test} from 'node:test'
import assert from 'node:assert/strict'
import {camera} from '../src/geo.js'
import {nativity} from '../src/winter.js'

test('nativity keeps both roof planes across a full rotation, with the nearer slope painted last',()=>{
 let previouslyDropped=0
 for(let deg=0;deg<360;deg++){
  const cam=camera(()=>329,(deg*Math.PI/180-2.69)/(Math.PI/2))
  const roofs=[]
  nativity({point:cam.proj,cam,P:{snow:'#ffffff'},s:1,line(){},spark(){},poly(pts,fill,stroke,width){if(width===.08)roofs.push({pts,fill})}},0,0)
  assert.equal(roofs.length,2,`missing roof at ${deg}°`)
  const near=cam.S<0?2.15:-2.15
  assert.deepEqual(roofs[1].pts[0],cam.proj(near,-2.14,2.72),`roof order at ${deg}°`)
  assert.notEqual(roofs[0].fill,roofs[1].fill)
  assert.deepEqual(roofs[0].pts.slice(2),roofs[1].pts.slice(2),'both roof planes meet on a common ridge')
  if(cam.proj(-near,0,2.72)[1]<cam.proj(0,0,3.55)[1]) previouslyDropped++
 }
 assert.ok(previouslyDropped>100,'exercise angles where the far eave projects above the ridge')
})
