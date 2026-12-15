import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,estateParkingRows,estateParkingId,pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint,parkingOccupancy} from '../src/vehicle-life.js'
test('estate parking: separate perpendicular rows and residential occupancy',()=>{
 const data=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),JSON.parse(readFileSync(new URL('../data/square.json',import.meta.url))))
 const ids=estateParkingRows.map((_,i)=>estateParkingId(i))
 assert.equal(ids.length,11)
 const cars=parkedVehicles(data).filter(c=>ids.includes(c.lot))
 assert.ok(cars.length>=20,'at least 20 safe estate spaces')
 for(const group of [ids.slice(0,5),ids.slice(5,9),ids.slice(9)])assert.ok(cars.some(c=>group.includes(c.lot)))
 for(const car of cars){
  const z=data.zones.find(z=>z.id===car.lot)
  const [a,b]=estateParkingRows[ids.indexOf(car.lot)],axis=Math.atan2(b[1]-a[1],b[0]-a[0])
  assert.ok(Math.abs(Math.cos(car.angle-axis))<.01)
  assert.ok(parkingFootprint(car.x,car.y,car.angle).every(p=>pointIn(p,z.rings[0])))
  assert.equal(parkingOccupancy({...car,occupancy:.7},21),true)
  assert.equal(parkingOccupancy({...car,occupancy:.7},12),false)
 }
 assert.ok(data.zones.filter(z=>[282549820,708044390].includes(z.id)).every(z=>z.noAutoParking))
})
