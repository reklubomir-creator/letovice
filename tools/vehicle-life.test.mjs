import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint,parkingOccupancy,emergencyTrips,vehicleLampEnds,stationDepotBays} from '../src/vehicle-life.js'
test('Parked cars stay on mapped parking polygons',()=>{
 const json=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),data=cityData(json('city'),json('square'))
 const vehicles=parkedVehicles(data),cars=vehicles.filter(c=>!c.depot)
 const buses=vehicles.filter(c=>c.depot)
 assert.ok(buses.length>0)
 for(const bus of buses){
  if(!bus.truckYard)assert.ok(stationDepotBays.some(([x,y])=>x===bus.x&&y===bus.y))
  const dx=Math.cos(bus.angle),dy=Math.sin(bus.angle)
  for(const u of [-5,0,5])for(const v of [-1.2,0,1.2]){
   const p=[bus.x+dx*u-dy*v,bus.y+dy*u+dx*v]
   assert.ok(!data.buildings.some(b=>pointIn(p,b.rings[0])&&!b.rings.slice(1).some(h=>pointIn(p,h))))
  }
 }
 assert.ok(cars.length>20)
 assert.ok(new Set(cars.map(c=>c.lot)).size>10)
 for(const c of cars){
  const z=data.zones.find(z=>z.id===c.lot&&z.k==='parking')
  assert.ok(z)
  assert.ok(parkingFootprint(c.x,c.y,c.angle).every(p=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(h=>pointIn(p,h))))
 }
 assert.equal(parkingOccupancy({lot:437497916,occupancy:.7},12),false)
 assert.equal(parkingOccupancy({lot:437497916,occupancy:.7},23),true)
})
test('Emergency traffic is sparse, stable and may run with or without beacons',()=>{
 const runs=Array.from({length:24},(_,h)=>emergencyTrips(20800,h,[1,2,3])).flat()
 assert.equal(runs.length,72)
 assert.ok(runs.some(r=>r.active)&&runs.some(r=>!r.active))
 assert.equal(new Set(runs.map(r=>r.kind)).size,3)
 assert.deepEqual(emergencyTrips(20800,10,[1,2]),emergencyTrips(20800,10,[1,2]))
 assert.deepEqual(emergencyTrips(20800,10,[]),[])
})
test('Only train ends are lit; parked cars are dark',()=>{
 assert.deepEqual(vehicleLampEnds(),{front:true,rear:true})
 assert.deepEqual(vehicleLampEnds({parked:true}),{front:false,rear:false})
 assert.deepEqual(vehicleLampEnds({train:true}),{front:false,rear:false})
 assert.deepEqual(vehicleLampEnds({train:true,engine:true}),{front:true,rear:false})
 assert.deepEqual(vehicleLampEnds({train:true,tail:true}),{front:false,rear:true})
})
