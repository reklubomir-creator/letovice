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
import {zabReview} from '../src/zabludov-review.js'
import {lhoKneReview} from '../src/lhota-knezevisko-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {mezReview,mezWidths,mezChapel,mezChapelRoof,mezChapelCanopy,mezShelterId,mezShelterRing} from '../src/meziricko-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('Meziříčko adds five reviewed sections and retains existing public road axes',()=>{
 assert.equal(mezReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)).map(s=>s.name)).size,185)
 for(const id of new Set(mezReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(city.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of mezWidths)assert.equal(city.lines.find(l=>l.id===id).w,w)
 for(const s of mezReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Meziříčko chapel spire has a gabled base with an open bell stage',()=>{
 const r=city.buildings.find(q=>q.id===mezChapel.id).rings[0]
 assert.equal(special.get(mezChapel.id)[4],'small-sacred')
 const [xyz,faces]=mezChapelRoof(r)
 assert.equal(faces.length,24)
 assert.equal(faces.filter(f=>f.length===3).length,6)
 assert.equal(Math.max(...xyz.filter((_,i)=>i%3===2)),51)
})
test('The chapel porch and real shelter stay out of travel lanes',()=>{
 assert.ok(city.buildings.some(b=>b.id===mezShelterId))
 const near=p=>city.lines.some(l=>['primary','secondary','tertiary','residential','service'].includes(l.k)&&p[0]>l.b[0]-10&&p[0]<l.b[2]+10&&p[1]>l.b[1]-10&&p[1]<l.b[3]+10&&l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+.1))
 for(const r of [mezChapelCanopy,mezShelterRing])for(const p of r)assert.ok(!near(p),String(p))
})
