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
import {bartKostelReview} from '../src/bartova-kostel-review.js'
import {martHajReview} from '../src/martinu-hajku-review.js'
import {klevetovReview} from '../src/klevetov-review.js'
import {zbonekReview} from '../src/zbonek-review.js'
import {brnBrahmReview} from '../src/brnenska-brahmsova-review.js'
import {albertAreaReview} from '../src/albert-area-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {capReview,capParking,noveMestoBays,noveMestoMarkings,noveMestoLoop,noveMestoBanks} from '../src/capkova-nove-mesto-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),c=cityData(raw,j('square'))
test('Čapkova and Nové Město add five bounded sections and preserve the original streets',()=>{
 assert.equal(capReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)).map(s=>s.name)).size,135)
 for(const id of new Set(capReview.flatMap(s=>s.roadIds))){const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id);if(id===708041743){assert.deepEqual(l.pts,noveMestoLoop);assert.deepEqual(l.pts[0],r[4].slice(0,2).map(v=>v/10));assert.deepEqual(l.pts.at(-1),r[4].slice(-2).map(v=>v/10))}else assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))}
 assert.ok(c.lines.some(q=>q.id===-113989789));assert.ok(c.lines.some(q=>q.id===-113989790))
})
test('actual parking arrangement leaves both fire routes free',()=>{
 const cars=parkedVehicles(c),lot=c.zones.find(q=>q.id===437497579)
 assert.deepEqual(lot.reviewedBays,noveMestoBays)
 const lotCars=cars.filter(q=>q.lot===437497579);assert.equal(noveMestoBanks.length,3);assert.equal(lotCars.length,noveMestoMarkings.length);assert.equal(lotCars.length,47)
 for(const r of noveMestoMarkings){const x=r.reduce((a,q)=>a+q[0]/4,0),y=r.reduce((a,q)=>a+q[1]/4,0);assert.ok(lotCars.some(q=>Math.hypot(q.x-x,q.y-y)<.02))}
 const street=cars.filter(q=>q.lot===-173381);assert.ok(street.length>=10&&street.every(q=>q.x>46&&Math.abs(Math.cos(q.angle))<.1));
 const walk=c.lines.find(q=>q.id===-113989791);assert.ok(walk.pts.every(([x])=>x>=126.2));
 for(const z of capParking){assert.ok(cars.some(q=>q.lot===z.id),String(z.id))}
 assert.ok(noveMestoMarkings.every(r=>r.length===4))
})

test('western Čapkova profile follows the photographed two full storeys and attached townhouse gable',async()=>{
 const {buildingProfile,roofGeometry}=await import('../src/building-types.js')
 const {capYellowRoof,capTanRoof,noveMestoIslandBeds,noveMestoIslands,islandClearance}=await import('../src/capkova-nove-mesto-review.js')
 for(const id of [113988448,113988922,113988796]){const b=c.buildings.find(o=>o.id===id);assert.deepEqual(b.rings[0].flat(),raw.buildings.find(o=>o[0]===id)[3][0].map(v=>v/10));assert.equal(buildingProfile(b).levels,2)}
 const villa=c.buildings.find(o=>o.id===113988448),yellow=c.buildings.find(o=>o.id===113988922),tan=c.buildings.find(o=>o.id===113988796)
 assert.equal(buildingProfile(villa).flat,true);assert.equal(roofGeometry(villa).length,0)
 assert.equal(capYellowRoof(yellow.roof)[0][48],386);assert.ok(Math.max(...capTanRoof(tan.roof)[0].filter((_,i)=>i%3===2))<Math.max(...tan.roof[0].filter((_,i)=>i%3===2)))
 assert.ok(noveMestoIslandBeds.every(r=>r.length>=30)&&noveMestoIslands.every(r=>r.length>=18))
 const {pointIn}=await import('../src/geo.js')
 for(const island of [...noveMestoIslandBeds,...noveMestoIslands]){assert.ok(island.every(p=>islandClearance(p)>.24));for(const m of noveMestoMarkings)assert.ok(!m.some(p=>pointIn(p,island))&&!island.some(p=>pointIn(p,m)))}
})

test('the southwest car park mouth is one asphalt surface, but never a new road to I/43',async()=>{
 const {noveMestoUnifiedPavement,noveMestoSouthFootwayId,noveMestoSouthFootwayEnd,noveMestoUnifiedRoadIds}=await import('../src/capkova-nove-mesto-review.js')
 const {pointIn}=await import('../src/geo.js')
 for(const id of noveMestoUnifiedRoadIds){const l=c.lines.find(q=>q.id===id);assert.ok(l.pts.every(p=>pointIn(p,noveMestoUnifiedPavement)),String(id))}
 const foot=c.lines.find(q=>q.id===noveMestoSouthFootwayId)
 assert.equal(foot.k,'footway');assert.deepEqual(foot.pts.at(-1),[85.4,185.3])
 assert.ok(pointIn([85.4,185.3],noveMestoUnifiedPavement))
 // The painted surface tapers to the pedestrian continuation and remains on the parking side of the main highway.
 assert.ok(Math.hypot(noveMestoSouthFootwayEnd[0]-70.4,noveMestoSouthFootwayEnd[1]-215.9)<.2)
 const highway=c.lines.find(q=>q.id===113989420)
 assert.ok(highway.pts.every(p=>!pointIn(p,noveMestoUnifiedPavement)))
 assert.ok(c.buildings.filter(b=>b.b[0]<145&&b.b[2]>69&&b.b[1]<217&&b.b[3]>139).every(b=>!b.rings[0].some(p=>pointIn(p,noveMestoUnifiedPavement))&&!noveMestoUnifiedPavement.some(p=>pointIn(p,b.rings[0]))))
})

test('highway-facing parking bank has a single straight continuous curb and real planted verge, not asphalt cutouts',async()=>{
 const {noveMestoOuterPavers,noveMestoOuterCurb,noveMestoVerge,noveMestoVergeTrees,noveMestoUnifiedPavement}=await import('../src/capkova-nove-mesto-review.js')
 const {pointIn}=await import('../src/geo.js')
 const [a,b]=noveMestoOuterCurb,dx=b[0]-a[0],dy=b[1]-a[1]
 const side=p=>(dx*(p[1]-a[1])-dy*(p[0]-a[0]))/Math.hypot(dx,dy)
 // Curb runs straight with the stalls; every stall stays within the paved row.
 assert.deepEqual(noveMestoOuterPavers.slice(1,3),noveMestoOuterCurb)
 for(const p of noveMestoBanks[2])assert.ok(pointIn(p,noveMestoOuterPavers))
 for(const p of noveMestoVergeTrees){assert.ok(pointIn(p,noveMestoVerge));assert.ok(side(p)<-1);assert.ok(!pointIn(p,noveMestoUnifiedPavement))}
 const h=c.lines.find(q=>q.id===113989420)
 const gap=(p,u,v)=>{const a=v[0]-u[0],b=v[1]-u[1],t=Math.min(1,Math.max(0,((p[0]-u[0])*a+(p[1]-u[1])*b)/(a*a+b*b||1)));return Math.hypot(p[0]-u[0]-t*a,p[1]-u[1]-t*b)}
 for(const [i,p] of noveMestoVerge.entries())for(let t=0;t<1;t+=.05){
  const q=noveMestoVerge[(i+1)%noveMestoVerge.length],x=p.map((v,k)=>v+(q[k]-v)*t)
  assert.ok(Math.min(...h.pts.slice(1).map((b,j)=>gap(x,h.pts[j],b)))>h.w/2+.5)
 }
})
