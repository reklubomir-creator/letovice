import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {kladReview,kladWidths,kladChapel,kladChapelRoof,kladShelterRing} from '../src/kladoruby-zapad-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Kladoruby five western sections retain the surveyed road axes and bridges',()=>{
 assert.equal(kladReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)).map(s=>s.name)).size,215)
 for(const id of new Set(kladReview.flatMap(s=>s.roadIds))){
  assert.ok(raw.lines.some(l=>l[0]===id),id)
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of kladWidths)assert.equal(c.lines.find(l=>l.id===id).w,id===263140189?5.4:w)
 for(const s of kladReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
 for(const id of [289457315,289457312,289457343,289457347,289457310])assert.ok(c.lines.find(l=>l.id===id)?.bridge)
})
test('Kladoruby bell tower has a flared roof and open lantern on its original footprint',()=>{
 const b=c.buildings.find(o=>o.id===kladChapel.id)
 assert.equal(special.get(b.id)[4],'small-sacred')
 assert.ok(pointIn(kladChapel.p,b.rings[0]))
 const [xyz,faces]=kladChapelRoof(b.rings[0]);assert.equal(faces.length,28)
 assert.equal(Math.max(...xyz.filter((_,i)=>i%3===2)),37)
 const centre=kladShelterRing.reduce((p,q)=>p.map((v,k)=>v+q[k]/4),[0,0])
 assert.ok(!pointIn(centre,b.rings[0]))
})
