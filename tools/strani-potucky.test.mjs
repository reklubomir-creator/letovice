import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {straniReview,straniParking,straniPavedRoads} from '../src/strani-potucky-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')), raw=j('city'), c=cityData(raw,j('square'))
test('Five southern sections preserve the road graph and confirmed paving',()=>{
 assert.equal(straniReview.length,5);assert.ok(straniReview.every(s=>streetPatchSections.includes(s)))
 for(const id of new Set(straniReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id);assert.deepEqual(l.pts.flat(),raw.lines.find(q=>q[0]===id)[4].map(v=>v/10))
 }
 for(const id of straniPavedRoads)assert.equal(c.lines.find(q=>q.id===id).detail[1],'paving_stones')
})
test('Observed unmarked roadside and courtyard parking is clear of driving paths',()=>{
 const cars=parkedVehicles(c)
 for(const z of straniParking){
  assert.ok(c.zones.find(q=>q.id===z.id).unmarked)
  assert.equal(cars.filter(v=>v.lot===z.id).length,1,String(z.id))
 }
})
