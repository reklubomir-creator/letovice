import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,squareParkingId} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {beetleFrame,bearDaylight} from '../src/christmas-beetle.js'
import {bodyClass} from '../src/vehicle-style.js'
test('square parking produces a cleared bay for the New Beetle',()=>{
 const j=f=>JSON.parse(read('data/'+f+'.json'))
 assert.ok(parkedVehicles(cityData(j('city'),j('square'))).some(p=>p.lot===squareParkingId))
 assert.equal(bodyClass(1,'newbeetle'),'newbeetle')
})
test('bear only appears during daylight; beetle stays parked overnight',()=>{
 assert.equal(bearDaylight(12,0),true)
 assert.equal(bearDaylight(18,.55),false)
 assert.equal(bearDaylight(2,1),false)
 const bay={path:{len:10},at:5}
 assert.equal(beetleFrame({bay,outings:[]},Date.parse('2026-12-16T01:00:00+01:00')).moving,false)
})
