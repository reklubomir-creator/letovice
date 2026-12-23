import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {smrNorthReview,smrNorthWidths,smrNorthStyles} from '../src/smrzov-sever-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Dolní Smržov five northern sections preserve road termini and verified building IDs',()=>{
 assert.equal(smrNorthReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)).map(s=>s.name)).size,240)
 for(const id of new Set(smrNorthReview.flatMap(s=>s.roadIds))){
  assert.ok(raw.lines.some(l=>l[0]===id),id)
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts[0],r[4].slice(0,2).map(v=>v/10))
  assert.deepEqual(l.pts.at(-1),r[4].slice(-2).map(v=>v/10))
 }
 for(const [id,w] of smrNorthWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const [id,style] of smrNorthStyles){assert.ok(raw.buildings.some(b=>b[0]===id));assert.deepEqual(special.get(id),style)}
 for(const s of smrNorthReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
