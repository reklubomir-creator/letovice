import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {parkedVehicles,parkingFootprint,blocksMonasteryGate} from '../src/vehicle-life.js'
import {pointIn} from '../src/geo.js'
import {albinaParkingBays,albinaObservedParking} from '../src/albina-parking.js'
import {protectedParking} from '../src/osm-street-objects.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=prepareCity(j('city'),j('square'))
city.transport=transportDetails(city.lines,city.props,city.buildings,city.zones)
const cars=parkedVehicles(city)
const parallel=(a,b)=>Math.abs(Math.cos(a-b))>.95
test('Albína Krejčího parking follows surveyed rows and never creates new driveways',()=>{
 for(const [id,bays] of [...albinaParkingBays,...albinaObservedParking.map(s=>[s.id,s.bays])]){
  const z=city.zones.find(z=>z.id===id),v=cars.filter(c=>c.lot===id)
  assert.ok(z.unmarked&&protectedParking(z))
  assert.ok(v.length>0,String(id))
  for(const c of v){
   assert.ok(bays.some(([x,y,a])=>Math.hypot(x-c.x,y-c.y)<.01&&parallel(a,c.angle)))
   assert.ok(parkingFootprint(c.x,c.y,c.angle).every(p=>pointIn(p,z.rings[0])&&!blocksMonasteryGate(p)))
  }
  assert.ok(!city.lines.some(l=>l.id===id))
 }
 assert.ok(cars.filter(c=>c.lot===283442019).length>=12)
 assert.ok(cars.filter(c=>c.lot===283442021).length>=7)
 assert.ok(cars.filter(c=>c.lot===437497916).length>=7)
 assert.ok(cars.filter(c=>c.lot===437497917).length>=4)
 for(const id of [283442019,283442021])assert.ok(cars.filter(c=>c.lot===id).every(c=>Math.abs(Math.sin(c.angle+.36))>.87))
 for(const id of [-173186,-173187,-173188,437497917])assert.ok(cars.filter(c=>c.lot===id).every(c=>parallel(c.angle,-.45)))
})
test('The Družstevní curb joins both road directions tangentially and trees clear the curved asphalt',async()=>{
 const {albinaDruzstevniArc:a,albinaDruzstevniFlare:z,albinaDruzstevniTreeClear:clear}=await import('../src/albina-review.js')
 const heading=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])
 assert.ok(Math.abs(heading(a[0],a[1])-Math.atan2(-20.7,44.4))<.08)
 assert.ok(Math.abs(heading(a.at(-2),a.at(-1))-Math.atan2(36.6,9.6))<.10)
 for(const p of a)assert.equal(clear(...p,1.3),false)
 assert.equal(clear(765.8,85,1.55),true)
 assert.equal(clear(771,72,1.4),false)
 assert.ok(city.zones.some(q=>q.id===z.id&&q.noAutoParking))
})
