import test from 'node:test'
import assert from 'node:assert/strict'
import {walkerIndex,forestStart,animationDue,animationInterval} from '../src/performance.js'
test('local collision lookup includes large obstacles and ignores distant walkers',()=>{
 const i=walkerIndex(),a={p:[0,0],r:.4},b={p:[2,1],r:.5},c={p:[8,0],r:8.2},d={p:[30,30],r:.4}
 for(const o of [a,b,c,d])i.put(o)
 const n=i.nearby(a.p,3.2,a)
 assert.ok(n.includes(b)&&n.includes(c)&&!n.includes(a)&&!n.includes(d))
 b.p=[50,50];i.put(b)
 assert.ok(!i.nearby(a.p,3.2,a).includes(b))
})
test('forest lower bound preserves duplicate y samples',()=>{
 const p=new Int16Array([1,-3,2,0,3,0,4,8,5,12])
 assert.equal(forestStart(p,-20),0);assert.equal(forestStart(p,0),2)
 assert.equal(forestStart(p,1),6);assert.equal(forestStart(p,13),10)
})
test('frame cadence is tolerant to normal display jitter',()=>{
 assert.ok(animationDue(16.1,1000/60));assert.ok(!animationDue(8.3,1000/60))
 assert.ok(animationDue(33,1000/30));assert.equal(animationInterval(14,1000/60),1000/30)
 assert.equal(animationInterval(10,1000/30),1000/30);assert.equal(animationInterval(7,1000/30),1000/60)
})
