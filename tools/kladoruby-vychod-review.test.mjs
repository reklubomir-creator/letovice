import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {kladEastReview,kladEastWidths,kladEastStyles} from '../src/kladoruby-vychod-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Kladoruby east five sections preserve the road axes and actual building identities',()=>{
 assert.equal(kladEastReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)).map(s=>s.name)).size,220)
 for(const id of new Set(kladEastReview.flatMap(s=>s.roadIds))){
  assert.ok(raw.lines.some(l=>l[0]===id),id)
  if(id===871719196){assert.deepEqual(c.lines.find(l=>l.id===id).pts.slice(2,4),[[3052.1,-918],[3052.8,-892]]);continue}
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of kladEastWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const [id,style] of kladEastStyles){assert.ok(raw.buildings.some(b=>b[0]===id));assert.deepEqual(special.get(id),style)}
 for(const s of kladEastReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
