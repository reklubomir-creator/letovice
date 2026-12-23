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
import {capReview} from '../src/capkova-nove-mesto-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {buildingProfile} from '../src/building-types.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {manNerReview,manNerParking} from '../src/manesova-nerudova-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),c=cityData(raw,j('square'))
test('five sections on Nerudova, Mánesova, Zámecká preserve the public road axes',()=>{
 assert.equal(manNerReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)).map(s=>s.name)).size,130)
 for(const id of new Set(manNerReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id);assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 assert.ok(manNerReview[0].walks.length>0&&manNerReview[1].walks.length>0)
 assert.equal(manNerReview[2].walks.length,0);assert.equal(manNerReview[3].walks.length,0)
})
test('actual longitudinal parking is outside the driving lane, not across entrances',()=>{
 const cars=parkedVehicles(c)
 for(const z of manNerParking){
  const lot=c.zones.find(q=>q.id===z.id);assert.deepEqual(lot.reviewedBays,z.bays)
  assert.ok(cars.some(q=>q.lot===z.id),String(z.id))
  const a=z.bays[0][2]
  assert.ok(z.id===-173292?Math.abs(Math.cos(a))<.4:Math.abs(Math.sin(a))<.2)
 }
})
test('corner house retains recorded roof and models two photographed full floors',()=>{
 const b=c.buildings.find(o=>o.id===113989243),p=buildingProfile(b)
 assert.equal(p.levels,2);assert.equal(p.flat,false);assert.ok(b.roof.length)
})
