import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {newTown50Review,latestMainTownReview,streetPatchSections} from '../src/trebetin-review.js'
import {cityData} from '../src/geo.js'
const base=JSON.parse(fs.readFileSync('data/city.json')),city=cityData(base,JSON.parse(fs.readFileSync('data/square.json')))
test('50 newly bounded town pockets are distinct; previous 260 street sections stay intact',()=>{
 assert.equal(newTown50Review.length,50)
 assert.equal(streetPatchSections.length,310)
 assert.equal(latestMainTownReview.length,20)
 assert.equal(new Set(streetPatchSections.map(s=>s.name)).size,310)
 assert.equal(new Set(newTown50Review.flatMap(s=>s.roofTones.map(x=>x[0]))).size,newTown50Review.flatMap(s=>s.roofTones).length)
 const old=new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)).flatMap(s=>s.roofTones.map(x=>x[0])))
 assert.ok(newTown50Review.flatMap(s=>s.roofTones).every(([id])=>!old.has(id)))
 for(const id of new Set(newTown50Review.flatMap(s=>s.roadIds))){
  const r=city.lines.find(l=>l.id===id),o=base.lines.find(l=>l[0]===id);assert.ok(r,id)
  // Earlier verified changes already shortened this mapped footway and added the riverside path.
  const prior=new Map([[1132297003,[[-211.8074074074074,-1057.3962962962962],[-192.6,-1275.1]]],[-170418,[[-154.07,-275],[-198.85,-52.4]]]])
  if(prior.has(id)){assert.deepEqual([r.pts[0],r.pts.at(-1)],prior.get(id));continue}
  assert.ok(o,id);assert.deepEqual(r.pts[0],o[4].slice(0,2).map(n=>n/10));assert.deepEqual(r.pts.at(-1),o[4].slice(-2).map(n=>n/10))
 }
})
