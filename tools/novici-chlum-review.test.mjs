import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import {kochReview} from '../src/kochov-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
import {novChReview,novChWidths,novChapel,novChapelRoof,novNew} from '../src/novici-chlum-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Novičí and Chlum five sections preserve the road axes and have no invented parking',()=>{
 assert.equal(novChReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)).map(s=>s.name)).size,205)
 for(const id of new Set(novChReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of novChWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const s of novChReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Novičí chapel has the offset wooden tower, newer house and Chlum flat civic roof',()=>{
 assert.equal(special.get(novChapel.id)[4],'small-sacred')
 const [xyz,faces]=novChapelRoof(c.buildings.find(o=>o.id===novChapel.id).rings[0]);assert.equal(faces.length,12);assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=55)
 const h=c.buildings.find(o=>o.id===novNew.id);assert.equal(h.k,'house');assert.deepEqual(h.rings[0],novNew.ring);assert.ok(h.roof.length)
 assert.equal(special.get(152007860)[2],2);assert.ok(reviewFlatRoofs.has(152007860))
})
