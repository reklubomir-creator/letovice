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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {transportDetails} from '../src/topology.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {klevetovReview,zbonekTruckRest,klevetovPlatformRails} from '../src/klevetov-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
test('Klevetov: five inhabited sections with unchanged roads, railway platforms and crossing',()=>{
 assert.equal(klevetovReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)).map(s=>s.name)).size,155)
 for(const id of new Set(klevetovReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id));assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 const crossing=transportDetails(city.lines,city.props,city.buildings,city.zones).crossings.find(z=>z.number==='P6813')
 assert.ok(crossing&&crossing.points.length>=2)
 assert.equal(klevetovPlatformRails.length,2)
})
test('Zboněk rest area has long vehicles only and six unobstructed truck positions',()=>{
 const cars=parkedVehicles(city).filter(c=>c.lot===zbonekTruckRest.id)
 assert.ok(cars.length>=6)
 assert.ok(cars.every(c=>c.heavy&&c.truckYard))
 for(const s of klevetovReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
})

test('South yard stops at the Svitava bank, not above the water',()=>{
 const river=city.lines.find(l=>l.id===90000119),z=klevetovReview[0].surfaces[1]
 const gap=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
 for(const p of z.ring)assert.ok(Math.min(...river.pts.slice(1).map((b,i)=>gap(p,river.pts[i],b)))>river.w/2+.5)
})
