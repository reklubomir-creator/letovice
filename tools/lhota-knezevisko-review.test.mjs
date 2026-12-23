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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {lhoKneReview,lhoWidths,lhoChapel,kneChapel,lhoKneRoof,lhoParking,lhoBins,lhoStoneWall,kneBench,kneSteps} from '../src/lhota-knezevisko-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('Lhota and Kněževísko add five reviewed sections and preserve public road axes',()=>{
 assert.equal(lhoKneReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)).map(s=>s.name)).size,190)
 for(const id of new Set(lhoKneReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(city.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of lhoWidths)assert.equal(city.lines.find(l=>l.id===id).w,w)
 for(const s of lhoKneReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Lhota and Kněževísko keep the photographed small belfries with open bell stages',()=>{
 for(const ch of [lhoChapel,kneChapel]){
  const r=city.buildings.find(q=>q.id===ch.id).rings[0]
  assert.equal(special.get(ch.id)[4],'small-sacred')
  const [xyz,faces]=lhoKneRoof(r,ch.id)
  assert.ok(faces.length>=16)
  assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=30)
 }
})
test('Lhota parking spaces are unmarked and three observed stalls clear the roads and houses',()=>{
 const lot=city.zones.find(z=>z.id===lhoParking[0].id)
 assert.ok(lot?.unmarked)
 assert.equal(parkedVehicles(city).filter(v=>v.lot===lot.id).length,3)
})
test('Roadside wall, waste bins, bench and chapel steps do not obstruct lanes',()=>{
 const near=p=>city.lines.some(l=>['primary','secondary','tertiary','residential','service','track','footway','unclassified'].includes(l.k)&&p[0]>l.b[0]-10&&p[0]<l.b[2]+10&&p[1]>l.b[1]-10&&p[1]<l.b[3]+10&&l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+.1))
 const clear=p=>!near(p)&&!city.buildings.some(b=>p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&pointIn(p,b.rings[0]))
 for(const pts of [lhoStoneWall,kneSteps])for(let i=1;i<pts.length;i++)for(let j=0;j<=5;j++){const p=pts[i].map((x,k)=>x+(pts[i-1][k]-x)*j/5);assert.ok(clear(p),String(p))}
 for(const p of [...lhoBins.map(x=>x.p),kneBench])assert.ok(clear(p),String(p))
})
test('Lhota guesthouse has a pitched roof and the eastern photographed new house has its own footprint',async()=>{
 const {lhoGuesthouseId,lhoGuestRoof,lhoNewHouse}=await import('../src/lhota-knezevisko-review.js')
 const b=city.buildings.find(o=>o.id===lhoGuesthouseId)
 const [xyz,faces]=lhoGuestRoof(b.rings[0])
 assert.ok(faces.length>=2)
 assert.ok(Math.max(...xyz.filter((_,i)=>i%3===2))>=30)
 const h=city.buildings.find(o=>o.id===lhoNewHouse.id)
 assert.equal(h.k,'house');assert.deepEqual(h.rings[0],lhoNewHouse.ring)
 assert.ok(h.roof.length)
})
