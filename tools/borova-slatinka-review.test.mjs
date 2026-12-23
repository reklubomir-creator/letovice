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
import {mezReview} from '../src/meziricko-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {borSlatReview,borSlatWidths,slatChapel,slatChapelRoof,slatGuard,slatFence,slatCross} from '../src/borova-slatinka-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('Borová and Slatinka add five reviewed sections; existing public road alignments are preserved',()=>{
 assert.equal(borSlatReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)).map(s=>s.name)).size,180)
 for(const id of new Set(borSlatReview.flatMap(s=>s.roadIds))){
  if(id===1132334817)continue // pre-existing Borová footway smoothing, unchanged by this batch
  assert.deepEqual(city.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of borSlatWidths)assert.equal(city.lines.find(l=>l.id===id).w,w)
 for(const s of borSlatReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Slatinka chapel has the documented solid bell tower and two flared metal roof sections',()=>{
 const r=city.buildings.find(q=>q.id===slatChapel.id).rings[0]
 assert.equal(special.get(slatChapel.id)[4],'small-sacred')
 const [xyz,faces]=slatChapelRoof(r)
 assert.equal(faces.length,12)
 assert.equal(faces.filter(f=>f.length===3).length,4)
 assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=33)
})
test('Guardrail, chapel fence and cross do not obstruct the street',()=>{
 const near=p=>city.lines.some(l=>['primary','secondary','tertiary','residential','service','track'].includes(l.k)&&p[0]>l.b[0]-10&&p[0]<l.b[2]+10&&p[1]>l.b[1]-10&&p[1]<l.b[3]+10&&l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+.1))
 const clear=p=>!near(p)&&!city.buildings.some(b=>p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&pointIn(p,b.rings[0]))
 for(const pts of [slatGuard,slatFence])for(let i=1;i<pts.length;i++)for(let j=0;j<=10;j++){const p=pts[i].map((x,k)=>x+(pts[i-1][k]-x)*j/10);assert.ok(clear(p),String(p))}
 assert.ok(clear(slatCross))
})
