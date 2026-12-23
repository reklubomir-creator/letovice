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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {special} from '../src/buildings.js'
import {cityData,pointIn} from '../src/geo.js'
import {transportDetails} from '../src/topology.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
import {zastChalZahrReview,zastChalZahrWidths,zastChalZahrPavedRoads,zahradyConcreteFence,wasteCabin,wasteBins} from '../src/zastavky-chaloupky-zahrady-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
const gap=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
const onBuilding=p=>city.buildings.some(o=>p[0]>=o.b[0]&&p[0]<=o.b[2]&&p[1]>=o.b[1]&&p[1]<=o.b[3]&&pointIn(p,o.rings[0]))
const onRoad=(p,margin=.1)=>city.lines.some(l=>['tertiary','service','primary','residential','rail'].includes(l.k)&&p[0]>l.b[0]-15&&p[0]<l.b[2]+15&&p[1]>l.b[1]-15&&p[1]<l.b[3]+15&&l.pts.slice(1).some((q,j)=>gap(p,l.pts[j],q)<l.w/2+margin))
test('U Zastávky, V Chaloupkách and V Zahradách: five sections preserve road graph and P6814',()=>{
 assert.equal(zastChalZahrReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)).map(s=>s.name)).size,170)
 for(const id of new Set(zastChalZahrReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id));assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 const crossing=transportDetails(city.lines,city.props,city.buildings,city.zones).crossings.find(z=>z.number==='P6814');assert.ok(crossing)
 for(const [id,w] of zastChalZahrWidths)assert.equal(city.lines.find(l=>l.id===id).w,w)
 assert.ok(zastChalZahrPavedRoads.has(36932441));assert.equal(special.get(113988921)[2],1)
 assert.ok(reviewFlatRoofs.has(wasteCabin.id)&&city.buildings.some(b=>b.id===wasteCabin.id))
})
test('Factory fence and refuse collection bins do not cover roads or building footprints',()=>{
 for(const pts of zahradyConcreteFence)for(let k=1;k<pts.length;k++)for(let i=0;i<=10;i++){
  const p=pts[k-1].map((v,j)=>v+(pts[k][j]-v)*i/10)
  assert.ok(!onBuilding(p)&&!onRoad(p),p.join(','))
 }
 for(const o of wasteBins)assert.ok(!onBuilding(o.p)&&!onRoad(o.p,.8),o.p.join(','))
})
