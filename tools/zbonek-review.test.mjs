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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
import {zbonekReview,zbonekParking,zbonekRoadWidths,zbonekGravelRoads,zbonekNotice} from '../src/zbonek-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
test('Zboněk: five inhabited sections, unchanged road axes and real narrow lane widths',()=>{
 assert.equal(zbonekReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)).map(s=>s.name)).size,150)
 for(const id of new Set(zbonekReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id));assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 for(const [id,w] of zbonekRoadWidths)assert.equal(city.lines.find(l=>l.id===id).w,w)
 assert.ok(zbonekGravelRoads.has(258574700))
 assert.ok(reviewFlatRoofs.has(258577181))
 assert.ok(zbonekReview.every(s=>!s.walks.length))
})
test('Dealer parked cars use only real unmarked rows, private driveways do not become parking',()=>{
 const ids=zbonekParking.map(z=>z.id),cars=parkedVehicles(city).filter(c=>ids.includes(c.lot))
 assert.ok(cars.filter(c=>c.lot===ids[0]).length>=7)
 assert.ok(cars.filter(c=>c.lot===ids[1]).length>=3)
 for(const s of zbonekReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
 assert.ok(zbonekNotice.height>1.5)
})
