import test from 'node:test'
import assert from 'node:assert/strict'
import {axes} from '../src/bridge-axes.js'
import {otherDecks,stvolovaBridge,stvolovaRailings,portalAt,railElevation} from '../src/bridge.js'

test('the verified Stvolová railing is on the road-facing edge only, without a drivable portal',()=>{
 const g=stvolovaBridge
 assert.deepEqual(g.ids,[340440972,340441004])
 assert.equal(g.road,false)
 assert.equal(portalAt(g.x,g.y),undefined)
 const bars=stvolovaRailings(g)
 assert.equal(bars.length,10)
 for(const segment of bars)for(const [u,v,z] of segment){
  assert.ok(u>0&&u<g.w&&Math.abs(v)<g.b)
  assert.ok(z>=g.h&&z<=g.h+.85)
 }
 assert.equal(axes.filter(a=>stvolovaRailings(a).length).length,1)
 assert.equal(railElevation(g.x,g.y,()=>329),g.h)
})
test('the Stvolová railing is painted in normal geometry in each quarter turn',()=>{
 const g=stvolovaBridge
 for(let q=0;q<4;q++){
  const lines=[]
  otherDecks({point:(x,y,z=0)=>[x,y,z],poly:()=>{},line:(path,color)=>lines.push([path,color]),
   s:3,t:0,cam:{S:Math.sin(q*Math.PI/2),C:Math.cos(q*Math.PI/2)},P:{},visible:(x,y)=>x===g.x&&y===g.y})
  assert.equal(lines.filter(([,c])=>c==='#e0e1d8').length,10)
 }
})
