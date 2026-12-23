import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import {kochReview} from '../src/kochov-review.js'
import {novChReview} from '../src/novici-chlum-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {jasReview,jasWidths,jasChapel,jasChapelRoof,jasReservoir,jasFence,jasNewHouse} from '../src/jasinov-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Jasinov five sections retain original public road geometry',()=>{
 assert.equal(jasReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)).map(s=>s.name)).size,200)
 for(const id of new Set(jasReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of jasWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const s of jasReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Jasinov chapel is modeled with taller offset tower and new house has actual footprint',()=>{
 assert.equal(special.get(jasChapel.id)[4],'small-sacred')
 const [xyz,faces]=jasChapelRoof(c.buildings.find(o=>o.id===jasChapel.id).rings[0]);assert.equal(faces.length,12);assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=50)
 const h=c.buildings.find(o=>o.id===jasNewHouse.id);assert.equal(h.k,'house');assert.deepEqual(h.rings[0],jasNewHouse.ring);assert.ok(h.roof.length)
})
test('Jasinov fire reservoir is a water polygon rather than parking or a traffic route',()=>{
 const z=c.zones.find(o=>o.id===jasReservoir.id);assert.equal(z.k,'water')
 assert.ok(!c.lines.some(l=>l.id===z.id));assert.ok(z.noAutoParking)
 for(const p of jasFence)assert.ok(!pointIn(p,z.rings[0]))
})
