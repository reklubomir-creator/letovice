import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {centerInfillReview} from '../src/center-infill-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const raw=read('city'), c=cityData(raw,read('square'))
test('10 central sections are distinct, integrated, and do not replace surveyed public road axes',()=>{
 assert.equal(centerInfillReview.length,10)
 assert.equal(new Set(centerInfillReview.map(s=>s.name)).size,10)
 for(const s of centerInfillReview){
  assert.ok(streetPatchSections.includes(s))
  assert.ok(s.surfaces.length+s.roofTones.length+s.trees.length>0)
  for(const id of s.roadIds)assert.ok(c.lines.some(l=>l.id===id),id)
  for(const z of s.surfaces){
   const zone=c.zones.find(q=>q.id===z.id)
   assert.ok(zone?.noAutoParking,z.id)
   assert.deepEqual(zone.rings[0],z.ring)
  }
  for(const [id] of s.roofTones){
   assert.ok(c.buildings.some(b=>b.id===id),id)
   assert.ok(!special.has(id),id)
  }
 }
})
test('new crowns remain outside building footprints, and paths/road centerlines are not modified by the review',()=>{
 for(const s of centerInfillReview){
  assert.equal(s.walks.length,0)
  for(const [x,y,h] of s.trees){
   assert.ok(h>=3&&h<=8)
   assert.ok(c.buildings.every(b=>!pointIn([x,y],b.rings[0])),[x,y].join(','))
  }
 }
})
