import test from 'node:test'
import assert from 'node:assert/strict'
import {pedestrianProfile} from '../src/life.js'
test('walkers vary predictably with realistic accessory speed and step restrictions',()=>{
 const profiles=Array.from({length:500},(_,i)=>pedestrianProfile(i))
 for(const type of ['adult','child','stroller','cane'])assert.ok(profiles.some(p=>p.type===type))
 assert.ok(profiles.filter(p=>p.type==='cane'||p.type==='stroller').every(p=>p.speed<1))
 assert.ok(Array.from({length:500},(_,i)=>pedestrianProfile(i,false)).every(p=>p.type!=='stroller'))
 assert.deepEqual(pedestrianProfile(123),pedestrianProfile(123))
 assert.equal(pedestrianProfile(123,true,true).type,'adult')
})
