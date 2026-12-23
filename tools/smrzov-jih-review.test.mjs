import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {smrSouthReview,smrSouthWidths,smrSouthStyles,smrCourt} from '../src/smrzov-jih-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Dolní Smržov five southern sections retain original road termini and reviewed court',()=>{
 assert.equal(smrSouthReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)).map(s=>s.name)).size,235)
 for(const id of new Set(smrSouthReview.flatMap(s=>s.roadIds))){
  assert.ok(raw.lines.some(l=>l[0]===id),id)
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts[0],r[4].slice(0,2).map(v=>v/10))
  assert.deepEqual(l.pts.at(-1),r[4].slice(-2).map(v=>v/10))
 }
 for(const [id,w] of smrSouthWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const [id,style] of smrSouthStyles){assert.ok(raw.buildings.some(b=>b[0]===id));assert.deepEqual(special.get(id),style)}
 for(const s of smrSouthReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
 assert.ok(smrSouthReview[4].surfaces.some(s=>JSON.stringify(s.ring)===JSON.stringify(smrCourt)))
})
