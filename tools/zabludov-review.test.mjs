import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import {kochReview} from '../src/kochov-review.js'
import {novChReview} from '../src/novici-chlum-review.js'
import {jasReview} from '../src/jasinov-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
import {zabReview,zabWidths,zabChapel,zabChapelRoof,zabRows,zabShelterRing} from '../src/zabludov-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Zábludov five bounded sections preserve original road geometry',()=>{
 assert.equal(zabReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)).map(s=>s.name)).size,195)
 for(const id of new Set(zabReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of zabWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const s of zabReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Zábludov chapel and four two-storey flat-roof rowhouses are retained',()=>{
 assert.equal(special.get(zabChapel.id)[4],'small-sacred')
 const [xyz,faces]=zabChapelRoof(c.buildings.find(o=>o.id===zabChapel.id).rings[0]);assert.equal(faces.length,12);assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=30)
 for(const id of zabRows){assert.equal(special.get(id)[2],2);assert.equal(reviewFlatRoofs.has(id),true)}
})
test('Zábludov blue shelter is outside building footprints',()=>{
 for(const p of zabShelterRing)assert.ok(!c.buildings.some(b=>p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&pointIn(p,b.rings[0])))
})
