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
 assert.equal(hasJirReview.length,5);assert.equal(new Set(streetPatchSections.filter(s=>!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)).map(s=>s.name)).size,125)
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
