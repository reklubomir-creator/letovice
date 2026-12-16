import test from 'node:test'
import assert from 'node:assert/strict'
import {axes} from '../src/bridge-axes.js'
import {railLift,exposed,portalAt} from '../src/bridge.js'
import {separated} from '../src/topology.js'
test('four station tracks share one deck and a single road opening',()=>{
 const g=portalAt(-296,-1296)
 assert.equal(g.ids.length,4)
 assert.equal(axes.length,14)
 for(let x=-303;x<=-289;x++)assert.ok(railLift(x,-1296)>4)
 assert.deepEqual(exposed(g.x,g.y,g.C,g.S,3),[])
 for(const side of [-1,1]){
  const [[lo,hi]]=exposed(g.x+side*g.C*g.w,g.y+side*g.S*g.w,g.C,g.S,3)
  assert.ok(Math.abs((hi-lo)-3)<.01)
 }
 for(const a of axes)assert.equal(railLift(a.x,a.y),a.h)
})
test('roof is not proof of grade separation, tunnel or a different layer is',()=>{
 assert.equal(separated({covered:'yes'}),false)
 assert.equal(separated({tunnel:'yes'}),true)
 assert.equal(separated({layer:'1'},{layer:'0'}),true)
})
