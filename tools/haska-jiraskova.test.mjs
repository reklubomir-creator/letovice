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
import {cityData,pointIn} from '../src/geo.js'
import {buildingProfile,roofGeometry} from '../src/building-types.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {hasJirExistingBays,hasJirParking,hasJirPavedRoads,hasJirProfiles,hasJirReview} from '../src/haska-jiraskova-review.js'
import {manNerReview,streetPatchSections} from '../src/trebetin-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),c=cityData(raw,j('square'))
test('five Haška and Jiráskova sections preserve every mapped driving axis',()=>{
 assert.equal(hasJirReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)).map(s=>s.name)).size,125)
 for(const id of new Set(hasJirReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 for(const id of hasJirPavedRoads)assert.equal(c.lines.find(q=>q.id===id).detail[1],'paving_stones')
})
test('observed parking preserves two separate rows and garage entrances',()=>{
 const cars=parkedVehicles(c)
 for(const [id,bays] of hasJirExistingBays){
  const z=c.zones.find(q=>q.id===id);assert.deepEqual(z.reviewedBays,bays)
  if(bays.length)assert.ok(cars.some(q=>q.lot===id),String(id))
  else assert.ok(!cars.some(q=>q.lot===id))
 }
 for(const q of hasJirParking)assert.ok(cars.filter(v=>v.lot===q.id).length>=4)
})
test('photographed apartment has three full levels and actual roof; courtyard remains open',()=>{
 const b=c.buildings.find(o=>o.id===113989100)
 assert.equal(buildingProfile(b).levels,3);assert.equal(buildingProfile(b).flat,false)
 for(const id of hasJirProfiles.keys()){
  const b=c.buildings.find(o=>o.id===id),[v,f]=roofGeometry(b)
  assert.ok(v.length>0&&f.length>0)
  for(const face of f){
   const p=face.map(i=>[v[i*3]/10,v[i*3+1]/10])
   const center=[0,1].map(k=>p.reduce((t,v)=>t+v[k],0)/p.length)
   assert.ok(pointIn(center,b.rings[0]),id+' '+face.join(','))
  }
 }
})

test('Haška 14 and 16: four visible bands, genuine west entrance, no invented end doors',async()=>{
 const {apartmentFacadeLayout}=await import('../src/buildings.js')
 const {haskaDoublehouse}=await import('../src/haska-doublehouse.js')
 const {buildingEntrances}=await import('../src/pedestrian-entrances.js')
 for(const [id,s] of haskaDoublehouse){
  const b=c.buildings.find(o=>o.id===id),profile=buildingProfile(b)
  assert.equal(profile.levels,4)
  const layouts=b.rings[0].map((_,j)=>apartmentFacadeLayout({...b,profile},j))
  assert.equal(layouts.flatMap(o=>o.doors).length,1)
  assert.equal(layouts[s.west[1]].doors.length,1)
  assert.ok(layouts[s.outside].end)
  assert.ok(layouts[s.shared].blank)
  assert.ok(layouts[s.west[0]].balconies.length)
  assert.ok(layouts[s.west[2]].balconies.length)
  const doors=buildingEntrances([b],b.b,.4)
  assert.equal(doors.length,1)
  assert.ok(doors[0].normal[0]<-.95)
  const [v,f]=roofGeometry(b)
  assert.equal(v.length/3,28)
  assert.ok(f.some(a=>a.join(',')==='20,21,22'))
  assert.ok(f.some(a=>a.join(',')==='24,25,26'))
 }
})
