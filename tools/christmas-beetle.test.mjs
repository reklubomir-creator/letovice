import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,squareParkingId,squareParkingAngle,squareBaySkew,squareParkingRoadId,distancePath} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {beetleFrame,bearDaylight} from '../src/christmas-beetle.js'
import {roadPlanner} from '../src/police-fleet.js'
import {bodyClass} from '../src/vehicle-style.js'
test('square parking produces a cleared bay for the New Beetle',()=>{
 const j=f=>JSON.parse(read('data/'+f+'.json'))
 const data=cityData(j('city'),j('square'))
 const slots=parkedVehicles(data).filter(p=>p.lot===squareParkingId)
 assert.equal(slots.length,6)
 for(const slot of slots)assert.ok(Math.abs(Math.cos(slot.angle-squareParkingAngle-squareBaySkew))<1e-8,'observed diagonally angled parking')
 for(const slot of slots)assert.ok(Math.cos(slot.angle)>0&&Math.sin(slot.angle)<0,'parked front faces north-east')
 const road=data.lines.find(l=>l.id===squareParkingRoadId)
 assert.equal(road.detail[4],1)
 assert.equal(road.detail[0],'1')
 assert.ok(road.pts[0][0]<road.pts.at(-1)[0],'towards Svitava')
 assert.equal(bodyClass(1,'newbeetle'),'newbeetle')
})
test('bear only appears during daylight; beetle stays parked overnight',()=>{
 assert.equal(bearDaylight(12,0),true)
 assert.equal(bearDaylight(18,.55),false)
 assert.equal(bearDaylight(2,1),false)
 const bay={path:{len:10},at:5}
 assert.equal(beetleFrame({bay,outings:[]},Date.parse('2026-12-16T01:00:00+01:00')).moving,false)
})

test('one-way parking street cannot be routed in reverse',()=>{
 const road={id:squareParkingRoadId,k:'service',w:4.5,detail:['1',null,null,null,1],...distancePath([[0,0],[100,0]])}
 const route=roadPlanner({lines:[road],buildings:[]})
 assert.ok(route({x:0,y:0},{x:100,y:0}))
 assert.equal(route({x:100,y:0},{x:0,y:0}),null)
})
