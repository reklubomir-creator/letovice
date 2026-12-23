import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {northIndustrialReview,northIndustrialStyles} from '../src/prazska-industry-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('five Pražská frontage sections retain roads and private hardstanding is not parking',()=>{
 assert.equal(northIndustrialReview.length,5)
 assert.equal(new Set(northIndustrialReview.map(s=>s.name)).size,5)
 for(const s of northIndustrialReview) assert.ok(streetPatchSections.includes(s))
 for(const id of new Set(northIndustrialReview.flatMap(s=>s.roadIds))){
  const r=raw.lines.find(q=>q[0]===id),l=c.lines.find(q=>q.id===id)
  assert.ok(r&&l,id)
  assert.deepEqual(l.pts[0],r[4].slice(0,2).map(v=>v/10))
  assert.deepEqual(l.pts.at(-1),r[4].slice(-2).map(v=>v/10))
 }
 for(const [id,style] of northIndustrialStyles){assert.ok(raw.buildings.some(b=>b[0]===id));assert.deepEqual(special.get(id),style)}
 const ids=northIndustrialReview.flatMap(s=>s.surfaces.map(z=>z.id))
 assert.equal(ids.length,new Set(ids).size)
 for(const id of ids)assert.ok(c.zones.find(q=>q.id===id)?.noAutoParking,id)
})
