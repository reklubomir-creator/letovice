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
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {martHajReview,martHajParking,martHajStyles} from '../src/martinu-hajku-review.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),city=cityData(raw,read('square'))
test('Ve Žlíbku, B. Martinů and U Hájku: five independent sections preserve mapped road axes',()=>{
 assert.equal(martHajReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)).map(s=>s.name)).size,160)
 for(const id of new Set(martHajReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id));assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 for(const s of martHajReview)for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
 for(const [id,spec] of martHajStyles){
  assert.ok(reviewFlatRoofs.has(id))
  assert.ok(city.buildings.some(b=>b.id===id))
  assert.equal(spec[2],2)
 }
})
test('B. Martinů north-side parking is separate from asphalt; no parking added on reconstructed U Hájku sidewalks',()=>{
 const cars=parkedVehicles(city).filter(c=>martHajParking.some(z=>z.id===c.lot))
 assert.ok(cars.length>=10)
 assert.ok(cars.every(c=>c.residentialParking))
 assert.ok(martHajReview[3].walks.length>=2)
 assert.ok(martHajReview[4].walks.length>=2)
 assert.ok(martHajReview[3].walks.every(w=>w.width>=1.5))
})
