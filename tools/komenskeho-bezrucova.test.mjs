import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {pointIn} from '../src/geo.js'
import {komBezParking,komBezReplacedLots,komBezArcs,komBezMansards} from '../src/komenskeho-bezrucova-review.js'
import {buildingProfile,roofGeometry} from '../src/building-types.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),city=prepareCity(j('city'),j('square'))
city.transport=transportDetails(city.lines,city.props,city.buildings,city.zones)
const cars=parkedVehicles(city)
test('Observed parking stays parallel on western Komenského, perpendicular on the estate lanes',()=>{
 for(const z of komBezParking){
  const v=cars.filter(c=>c.lot===z.id),a=z.bays[0][2]
  assert.ok(v.length>0,String(z.id))
  assert.ok(v.every(p=>Math.abs(Math.cos(p.angle-a))>.99&&parkingFootprint(p.x,p.y,p.angle).every(p=>pointIn(p,z.ring))))
 }
 for(const id of komBezReplacedLots)assert.ok(city.zones.find(z=>z.id===id).noAutoParking)
})
test('The surveyed road edges form smooth display curves and no invented route',()=>{
 for(const z of komBezArcs){
  assert.ok(z.ring.length>25)
  assert.ok(city.zones.find(q=>q.id===z.id).noAutoParking)
  assert.ok(!city.lines.some(l=>l.id===z.id))
 }
})
test('Three photographed mansard buildings use two full floors and retain pitched roofs',()=>{
 for(const [id,m] of komBezMansards){
  const b=city.buildings.find(o=>o.id===id),p=buildingProfile(b)
  assert.equal(p.levels,2);assert.equal(p.flat,false);assert.ok(roofGeometry(b,p).length)
 }
})
