import test from 'node:test'
import assert from 'node:assert/strict'
import {observeQueue,stepQueue,queueSpeedCap} from '../src/gps-queue.js'
const sample=(at,stamp)=>({id:'bus',at,stamp})
function slowQueue(){
 let q=observeQueue(null,sample(100,100000),[],1000,100000)
 q=observeQueue(q,sample(112,110000),[],1000,110000)
 assert.equal(q.active,false)
 return observeQueue(q,sample(124,120000),[],1000,120000)
}
test('queue needs repeated slow reports, duplicates do not count',()=>{
 const q=slowQueue()
 assert.equal(q.active,true)
 assert.equal(observeQueue(q,sample(124,120000),[],1000,121000).slow,20)
})
test('speed recovery, stale report and passenger stop clear the queue',()=>{
 const q=slowQueue()
 assert.equal(observeQueue(q,sample(200,130000),[],1000,130000).active,false)
 assert.equal(observeQueue(q,sample(124,120000),[],1000,166000).active,false)
 assert.equal(observeQueue(q,sample(125,130000),[125],1000,130000).active,false)
})
test('illustrative cars are spaced ahead and move while fading',()=>{
 const cars=stepQueue([],true,100,1,1000,1)
 assert.equal(cars.length,3)
 assert.ok(cars.every(c=>c.d>110))
 const next=stepQueue(cars,false,100,1,1000,1)
 assert.ok(next[0].d>cars[0].d&&next[0].alpha<cars[0].alpha)
})
test('speed adjustment only affects traffic ahead in the same lane',()=>{
 const zone={bus:{x:0,y:0},speed:1,points:[{x:35,y:0,dx:1,dy:0}]}
 assert.equal(queueSpeedCap({x:35,y:0,dx:1,dy:0},zone),2.5)
 assert.equal(queueSpeedCap({x:35,y:0,dx:-1,dy:0},zone),Infinity)
 assert.equal(queueSpeedCap({x:35,y:4,dx:1,dy:0},zone),Infinity)
 assert.equal(queueSpeedCap({x:10,y:0,dx:1,dy:0},zone),Infinity)
})
