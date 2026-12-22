import {albertAreaReview} from '../src/albert-area-review.js'
import {capReview} from '../src/capkova-nove-mesto-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {buildingProfile} from '../src/building-types.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {manNerReview,manNerParking} from '../src/manesova-nerudova-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),c=cityData(raw,j('square'))
test('five sections on Nerudova, Mánesova, Zámecká preserve the public road axes',()=>{
 assert.equal(manNerReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!albertAreaReview.includes(s)&&!capReview.includes(s)).map(s=>s.name)).size,130)
 for(const id of new Set(manNerReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id);assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 assert.ok(manNerReview[0].walks.length>0&&manNerReview[1].walks.length>0)
 assert.equal(manNerReview[2].walks.length,0);assert.equal(manNerReview[3].walks.length,0)
})
test('actual longitudinal parking is outside the driving lane, not across entrances',()=>{
 const cars=parkedVehicles(c)
 for(const z of manNerParking){
  const lot=c.zones.find(q=>q.id===z.id);assert.deepEqual(lot.reviewedBays,z.bays)
  assert.ok(cars.some(q=>q.lot===z.id),String(z.id))
  const a=z.bays[0][2]
  assert.ok(z.id===-173292?Math.abs(Math.cos(a))<.4:Math.abs(Math.sin(a))<.2)
 }
})
test('corner house retains recorded roof and models two photographed full floors',()=>{
 const b=c.buildings.find(o=>o.id===113989243),p=buildingProfile(b)
 assert.equal(p.levels,2);assert.equal(p.flat,false);assert.ok(b.roof.length)
})
