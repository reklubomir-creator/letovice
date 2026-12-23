import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {podReview,podWidths,podBridge,podStyles,podTimetable} from '../src/podoli-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Podolí five sections preserve road identities, bridge and surveyed building footprints',()=>{
 assert.equal(podReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)).map(s=>s.name)).size,225)
 for(const id of new Set(podReview.flatMap(s=>s.roadIds))){
  assert.ok(raw.lines.some(l=>l[0]===id),id)
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts[0],r[4].slice(0,2).map(v=>v/10))
  assert.deepEqual(l.pts.at(-1),r[4].slice(-2).map(v=>v/10))
 }
 for(const [id,w] of podWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const [id,style] of podStyles){assert.ok(raw.buildings.some(b=>b[0]===id));assert.deepEqual(special.get(id),style)}
 assert.equal(c.lines.find(l=>l.id===podBridge).bridge,1)
 for(const s of podReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
 assert.ok(podTimetable[0]>3080&&podTimetable[0]<3130)
})
