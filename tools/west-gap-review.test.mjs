import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {westGapReview,reviewFlatRoofs,streetPatchSections} from '../src/trebetin-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')), raw=read('city'), c=cityData(raw,read('square'))
test('five town-gap sections preserve original road geometry and known roof footprints',()=>{
 assert.equal(westGapReview.length,5)
 assert.equal(new Set(westGapReview.map(s=>s.name)).size,5)
 for(const s of westGapReview){
  assert.ok(streetPatchSections.includes(s))
  for(const id of s.roadIds){
   const road=c.lines.find(q=>q.id===id), rawRoad=raw.lines.find(q=>q[0]===id)
   assert.ok(road&&rawRoad,String(id))
   assert.deepEqual(road.pts.flat(),rawRoad[4].map(v=>v/10))
  }
  for(const [id] of s.roofTones)assert.ok(c.buildings.some(b=>b.id===id),String(id))
  for(const surface of s.surfaces)assert.ok(c.zones.find(q=>q.id===surface.id)?.noAutoParking)
 }
 assert.ok(reviewFlatRoofs.has(113989834))
 assert.equal(special.get(113989834)?.[2],2)
})
