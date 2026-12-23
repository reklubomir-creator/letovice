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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {albertAreaReview,albertWestParking,albertPaverDividers,albertStreetFence,alberAreaStyles} from '../src/albert-area-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {special} from '../src/buildings.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),c=cityData(raw,j('square'))
test('Českobratrská five measured urban reaches retain the route network and approved Albert parking',()=>{
 assert.equal(albertAreaReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)).map(s=>s.name)).size,140)
 for(const id of new Set(albertAreaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id);assert.ok(l)
  if(id!==69728072)assert.deepEqual(l.pts.flat(),raw.lines.find(q=>q[0]===id)[4].map(v=>v/10))
 }
 const cars=parkedVehicles(c)
 assert.equal(cars.filter(q=>q.lot===360010938).length,9)
 assert.equal(albertPaverDividers.length,10)
 for(const z of albertWestParking){
  const vs=cars.filter(q=>q.lot===z.id);assert.equal(vs.length,z.bays.length)
  for(const v of vs){
   assert.ok(Math.abs(Math.cos(v.angle))<.1)
   assert.ok(parkingFootprint(v.x,v.y,v.angle).every(p=>pointIn(p,z.ring)&&!(p[1]>-113&&p[1]<-104.5)))
  }
 }
})
test('actual Stolmat and Kimex profiles retain the registered footprints and no demolished Bytex hall is recreated',()=>{
 for(const [id,spec] of alberAreaStyles){
  assert.deepEqual(special.get(id),spec)
  const b=c.buildings.find(o=>o.id===id),r=raw.buildings.find(o=>o[0]===id)
  assert.deepEqual(b.rings[0].flat(),r[3][0].map(v=>v/10))
 }
 assert.equal(special.get(113988792)[2],3)
 assert.equal(special.get(113988671)[2],1)
 assert.ok([113988768,113990187,113989522,113989552].every(id=>!c.buildings.some(b=>b.id===id)))
 assert.equal(albertStreetFence.find(f=>f.kind==='gate').a[1],-113)
})

test('actual boulevard trunk positions remain between the transport corridors',async()=>{
 const {albertBoulevardTrees}=await import('../src/albert-area-review.js')
 const roads=c.lines.filter(l=>['primary','secondary','residential','service','footway','cycleway'].includes(l.k))
 const gap=(p,u,v)=>{const a=v[0]-u[0],b=v[1]-u[1],t=Math.min(1,Math.max(0,((p[0]-u[0])*a+(p[1]-u[1])*b)/(a*a+b*b||1)));return Math.hypot(p[0]-u[0]-t*a,p[1]-u[1]-t*b)}
 for(const p of albertBoulevardTrees)assert.ok(roads.filter(l=>l.b[0]<p[0]+10&&l.b[2]>p[0]-10&&l.b[1]<p[1]+10&&l.b[3]>p[1]-10).every(l=>Math.min(...l.pts.slice(1).map((b,j)=>gap(p,l.pts[j],b)))>l.w/2+.5))
})

test('Kimex lockers and four northern garage roofs are physical geometry with the real access side',async()=>{
 const {albertParcelLockers,albertMetalGarages}=await import('../src/albert-area-review.js')
 assert.equal(albertParcelLockers.length,8);assert.equal(albertMetalGarages.length,4)
 const objects=[...albertParcelLockers,...albertMetalGarages]
 for(const o of objects){
  const b=c.buildings.find(b=>b.id===o.id);assert.ok(b);assert.deepEqual(b.rings[0],o.ring)
  assert.ok(c.buildings.filter(k=>k.id!==b.id&&k.b[0]<b.b[2]&&k.b[2]>b.b[0]&&k.b[1]<b.b[3]&&k.b[3]>b.b[1]).every(k=>!b.rings[0].some(p=>pointIn(p,k.rings[0]))))
  assert.ok(c.lines.filter(l=>['residential','service','primary','secondary','footway'].includes(l.k)).every(l=>!l.pts.some(p=>pointIn(p,o.ring))))
 }
 assert.deepEqual(albertParcelLockers.slice(0,5).map(o=>o.label),['PPL','DHL','DPD','GLS','One Box'])
 assert.equal(albertParcelLockers.find(o=>o.label==='AlzaBox').front,0)
 assert.equal(albertParcelLockers.find(o=>o.label==='Balíkovna').front,2)
 assert.equal(albertParcelLockers.find(o=>o.label.startsWith('Zásilkovna')).front,1)
 assert.ok(!fs.readFileSync('src/buildings.js','utf8').includes('paintElektroBox'), 'one physical Z-BOX, no old duplicate sprite')
 assert.ok(albertParcelLockers.every(o=>o.ring[2][1]>o.ring[1][1]))
 assert.ok(albertMetalGarages.every(o=>o.front===0))
 const roads=c.lines.filter(l=>[36932431,36932432].includes(l.id))
 const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
 for(const o of albertParcelLockers)for(const p of o.ring)for(const l of roads)assert.ok(Math.min(...l.pts.slice(1).map((b,j)=>dist(p,l.pts[j],b)))>l.w/2+.1, o.label)

})
