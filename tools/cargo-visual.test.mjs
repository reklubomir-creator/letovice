import test from 'node:test'
import assert from 'node:assert/strict'
import {cargoFaces,truckBeacon,openCargoFaces} from '../src/vehicle-style.js'
import {camera} from '../src/geo.js'
test('closed cargo has three opaque visible faces at each bearing and never inverted caps',()=>{
 for(let q=0;q<4;q+=1/18){
  const cam=camera(()=>329,q),p=(u,v,h)=>cam.proj(u,v,h)
  const faces=cargoFaces(p,-8,3,1.2,.9,3.8)
  assert.deepEqual(faces.map(f=>f.kind),['side','end','top'])
  assert.ok(faces[2].points.every(p=>p[2]===3.8))
  assert.equal(new Set(faces[0].points.map(p=>p[1])).size,1)
  assert.equal(new Set(faces[1].points.map(p=>p[0])).size,1)
 }
})
test('orange beacon selection is stable and limited to selected trucks',()=>{
 assert.equal(truckBeacon('semi',11),true)
 assert.equal(truckBeacon('semi',12),false)
 assert.equal(truckBeacon('sedan',11),false)
 const count=Array.from({length:110},(_,i)=>truckBeacon('semi',i)).filter(Boolean).length
 assert.equal(count,10)
})

test('open cargo has a lowered floor and opaque near and far walls',()=>{
 for(let q=0;q<4;q+=1/18){
  const cam=camera(()=>329,q),faces=openCargoFaces((u,v,h)=>cam.proj(u,v,h),-4,.46,1.21,.82,2.4,.78)
  assert.deepEqual(faces.map(f=>f.kind),['far','far','floor','near','near'])
  assert.ok(Math.max(...faces[2].points.map(p=>p[2]))<2.4)
 }
})
