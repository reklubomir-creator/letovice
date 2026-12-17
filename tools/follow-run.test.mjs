import test from 'node:test'
import assert from 'node:assert/strict'
import {followSelection,followStep} from '../src/follow-run.js'
test('selection survives a changed GPS fix and rejects a different service day',()=>{
 const trip=[],s=followSelection(),run={trip,serviceDay:1,xy:[1,2]}
 s.start(run,0)
 const current={...run,xy:[2,3],gpsFix:{stamp:10}}
 assert.equal(s.update([{...current,serviceDay:2},current],10).run,current)
 assert.equal(s.matches(current),true)
 assert.equal(s.update([],1000).ended,false)
 assert.equal(s.update([current],2000).run,current)
 assert.equal(s.update([],5000).ended,true)
 assert.equal(s.active,false)
 s.start(run,6000);s.stop();assert.equal(s.update([current],7000).run,null)
})
test('follow easing is frame-rate independent, bounded and stationary within the dead zone',()=>{
 let p=[0,0],q=[0,0]
 for(let i=0;i<60;i++)p=followStep(...p,100,50,8,1/60)??p
 for(let i=0;i<30;i++)q=followStep(...q,100,50,8,1/30)??q
 assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])<.001)
 assert.ok(p[0]<100&&p[0]>99)
 assert.equal(followStep(100,50,100.02,50,8,.02),null)
 assert.deepEqual(followStep(0,0,100,50,8,.1,false),[100,50])
})
