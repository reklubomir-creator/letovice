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
import {borSlatReview} from '../src/borova-slatinka-review.js'
import {kroupVysluniReview} from '../src/kroupka-vysluni-review.js'
import {zastChalZahrReview} from '../src/zastavky-chaloupky-zahrady-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {bartKostelReview,bartKostelWall,bartKostelSolarId,bartovaPavedWalk} from '../src/bartova-kostel-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
test('Bártova and Pod Kostelem: five sections preserve road graph and original crossing',()=>{
 assert.equal(bartKostelReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)).map(s=>s.name)).size,165)
 for(const id of new Set(bartKostelReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id));assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 for(const s of bartKostelReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
 for(const id of bartovaPavedWalk)assert.ok(city.lines.find(l=>l.id===id).walkPavers)
 assert.ok(city.lines.some(l=>l.id===-170301&&l.k==='steps'))
 assert.equal(special.get(bartKostelSolarId)[2],1)
})
test('Castle direction on Bártova is on the wall outside the roadway and footprints',()=>{
 const {a,b,word}=bartKostelWall
 assert.equal(word,'ZÁMEK')
 const gap=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
 for(let i=0;i<=12;i++){
  const p=a.map((v,j)=>v+(b[j]-v)*i/12)
  assert.ok(!city.buildings.some(o=>p[0]>=o.b[0]&&p[0]<=o.b[2]&&p[1]>=o.b[1]&&p[1]<=o.b[3]&&pointIn(p,o.rings[0])))
  assert.ok(!city.lines.some(l=>['tertiary','service','primary','residential'].includes(l.k)&&p[0]>l.b[0]-12&&p[0]<l.b[2]+12&&p[1]>l.b[1]-12&&p[1]<l.b[3]+12&&l.pts.slice(1).some((q,j)=>gap(p,l.pts[j],q)<l.w/2+.1)))
 }
})
test('Bártova continuous curb east of Na Vyhlídce has no false paved notch into the traffic lane',()=>{
 assert.ok(!city.zones.some(z=>z.id===-173819))
 const road=city.lines.find(l=>l.id===366767628)
 assert.ok(road.pts.some(p=>p[0]===607.5&&p[1]===51))
 assert.equal(road.w,6.4)
 assert.ok(city.zones.some(z=>z.id===-173820))
 assert.ok(city.zones.some(z=>z.id===-173821))
})
