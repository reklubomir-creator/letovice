import test from 'node:test'
import assert from 'node:assert/strict'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {bounds} from '../src/geo.js'
test('ZŠ Komenského uses only its depicted main entrance, not blank facades',()=>{
 const ring=[[525,309.3],[551,309.3],[551,298],[525,298]]
 const b={id:55935891,k:'school',rings:[ring],b:bounds(ring)}
 const e=buildingEntrances([b],[500,280,600,350],.4)
 assert.equal(e.length,1)
 assert.ok(Math.abs(e[0].door[0]-538.3)<.001)
 assert.ok(Math.abs(e[0].door[1]-309.3)<.001)
 assert.ok(e[0].p[1]>309.3)
})
