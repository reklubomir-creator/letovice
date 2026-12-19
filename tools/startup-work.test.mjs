import test from 'node:test'
import assert from 'node:assert/strict'
import {runSlices} from '../src/work-slices.js'
import {walkingGraph,walkingGraphSteps} from '../src/pedestrian-trips.js'

test('startup work returns control immediately and never publishes an incomplete graph',()=>{
 const pending=[],steps=[]
 let time=0,result
 function* task(){for(let i=0;i<8;i++){steps.push(i);time+=2;yield}return 'complete'}
 runSlices(task(),r=>result=r,{enqueue:cb=>pending.push(cb),now:()=>time,limit:5})
 assert.deepEqual(steps,[])
 pending.shift()({timeRemaining:()=>.1,didTimeout:false})
 assert.deepEqual(steps,[])
 pending.shift()({timeRemaining:()=>30,didTimeout:false})
 assert.deepEqual(steps,[0,1,2])
 assert.equal(result,undefined)
 while(pending.length)pending.shift()({timeRemaining:()=>30,didTimeout:false})
 assert.deepEqual(steps,[0,1,2,3,4,5,6,7])
 assert.equal(result,'complete')
})
test('pedestrian graph yields during a long corridor and preserves links and nearby door targets',()=>{
 const line={id:1,k:'footway',w:2,b:[0,0,180,0],pts:[[0,0],[180,0]]}
 const side={id:2,k:'footway',w:2,b:[20,1,180,1],pts:[[20,1],[180,1]]}
 const args=[[line,side],[-2,-3,182,3],.40,()=>true,false,[{id:'place',x:161,y:1}],[{id:'door',p:[90,2]}]]
 const steps=walkingGraphSteps(...args)
 let iter=steps.next(),yields=0
 while(!iter.done){yields++;iter=steps.next()}
 assert.ok(yields>15)
 const graph=iter.value
 assert.deepEqual(graph,walkingGraph(...args))
 assert.ok(graph.targets.has(graph.doorNodes[0]))
 assert.equal(graph.nodes[graph.doorNodes[0]].entrance.id,'door')
})
