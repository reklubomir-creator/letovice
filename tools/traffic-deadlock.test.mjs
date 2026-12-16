import test from 'node:test'
import assert from 'node:assert/strict'
import {deadlockVictims,advanceRoad} from '../src/road-traffic.js'
import {distancePath} from '../src/geo.js'
const item=(id,gps=false,bus=false)=>({id,gps,bus,state:{blockedFor:9,blockedBy:[]}})
const wait=(a,b)=>a.state.blockedBy=[b.state]
test('Resolve an actual cycle in favour of GPS buses and remove only a simulated vehicle',()=>{
 const bus=item('bus:1',true,true),car=item('car:1'),other=item('bus:2',false,true)
 wait(bus,car);wait(car,other);wait(other,bus)
 assert.deepEqual([...deadlockVictims([bus,car,other])],['car:1'])
 car.state.blockedFor=7
 assert.equal(deadlockVictims([bus,car,other]).size,0)
})
test('Normal queues and cycles of exclusively GPS vehicles do not remove real traffic',()=>{
 const a=item('a',true,true),b=item('b',true,true),c=item('c')
 wait(c,a);wait(a,b)
 assert.equal(deadlockVictims([a,b,c]).size,0)
 wait(b,a)
 assert.equal(deadlockVictims([a,b,c]).size,0)
})
test('Two blocked simulated oncoming cars recover without crossing each other',()=>{
 const a={id:'a',l:distancePath([[0,0],[100,0]]),half:5.2,width:1.21,maxSpeed:12,gates:[],target:t=>45+t*12,state:{d:45,time:0,speed:0}}
 const b={id:'b',l:distancePath([[100,0],[0,0]]),half:5.2,width:1.21,maxSpeed:12,gates:[],target:t=>45+t*12,state:{d:45,time:0,speed:0}}
 // Constrain both to the same single lane, already nose to nose.
 a.l.lanes=[[0,100,0]];b.l.lanes=[[0,100,0]]
 let released=new Set()
 for(let i=0;i<100&&!released.size;i++)released=advanceRoad([a,b],new Set(),.1)
 assert.equal(released.size,1)
 const survivor=released.has('a')?b:a,before=survivor.state.d
 for(let i=0;i<30;i++)advanceRoad([survivor],new Set(),.1)
 assert.ok(survivor.state.d>before)
})
