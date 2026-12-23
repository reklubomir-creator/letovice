import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {reservoirFacility as f,reservoirFacilityRing as ring,reservoirFacilityRoof,reservoirFacilityPaving as apron} from '../src/prehrada-zazemi.js'
import {cityData,pointIn,wgs} from '../src/geo.js'
import {byId} from '../src/places.js'
import {special} from '../src/buildings.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n,import.meta.url)))
test('actual 2026 reservoir facility is a single low gabled building with an apron and its own place card',()=>{
 const data=cityData(read('city.json'),read('square.json'))
 const b=data.buildings.filter(b=>b.id===f.id)
 assert.equal(b.length,1);assert.equal(b[0].l,1);assert.equal(special.get(f.id)[4],'reservoir-facility')
 const dims=ring.map((p,i)=>Math.hypot(p[0]-ring[(i+1)%4][0],p[1]-ring[(i+1)%4][1]))
 assert.ok(Math.abs(dims[0]-16.56)<.001);assert.ok(Math.abs(dims[1]-5.55)<.001)
 assert.ok(ring.every(p=>pointIn(p,apron)))
 const parking=data.zones.find(z=>z.id===f.parkingId)
 assert.ok(parking.rings.slice(1).some(r=>pointIn(f.p,r)))
 const paved=data.zones.find(z=>z.id===f.pavingId)
 assert.equal(paved.k,'paved')
 const [lon,lat]=wgs(f.p);assert.ok(lat>49.55570&&lat<49.55582&&lon>16.53801&&lon<16.53816)
 const [vertices,faces]=reservoirFacilityRoof();assert.equal(vertices.length,18);assert.equal(faces.length,4)
 assert.equal(byId['prehrada-zazemi'].ids[0],f.id)
})
test('reservoir parking uses observed separated unmarked rows, preserves the access graph and leaves the facility clear',async()=>{
 const data=cityData(read('city.json'),read('square.json'))
 const {reservoirWestParking,reservoirAccess,reservoirBenches}=await import('../src/prehrada-zazemi.js')
 const {parkedVehicles,parkingFootprint}=await import('../src/vehicle-life.js')
 const zones=data.zones.filter(z=>[f.parkingId,reservoirWestParking.id].includes(z.id))
 assert.equal(zones.length,2);assert.ok(zones.every(z=>z.unmarked&&z.reviewedBays.length))
 const cars=parkedVehicles({...data,zones}).filter(c=>zones.some(z=>z.id===c.lot))
 assert.ok(cars.filter(c=>c.lot===f.parkingId).length>=19)
 assert.ok(cars.filter(c=>c.lot===reservoirWestParking.id).length>=5)
 assert.ok(cars.every(c=>parkingFootprint(c.x,c.y,c.angle).every(p=>!pointIn(p,apron))))
 assert.ok(data.lines.find(l=>l.id===967391160).w>=4.5)
 assert.ok(data.zones.some(z=>z.id===reservoirAccess.id&&z.k==='paved'))
 assert.equal(reservoirBenches.length,3)
})
test('walkable gravel front and rear are excluded from parking and log benches stand farther from the porch',async()=>{
 const data=cityData(read('city.json'),read('square.json'))
 const {reservoirWalkway,reservoirBenches}=await import('../src/prehrada-zazemi.js')
 const {parkedVehicles,parkingFootprint}=await import('../src/vehicle-life.js')
 const z=data.zones.find(z=>z.id===reservoirWalkway.id),lot=data.zones.find(z=>z.id===f.parkingId)
 assert.equal(z.k,'cleared');assert.ok(z.noAutoParking)
 assert.ok(lot.rings.includes(reservoirWalkway.ring))
 const cars=parkedVehicles({...data,zones:[lot]}).filter(c=>c.lot===f.parkingId)
 assert.ok(cars.every(c=>parkingFootprint(c.x,c.y,c.angle).every(p=>!pointIn(p,z.rings[0]))))
 for(const [,x,y] of reservoirBenches){
  const b=f.bearing*Math.PI/180
  const v=(x-f.p[0])*Math.cos(b)+(y-f.p[1])*Math.sin(b)
  assert.ok(v>7.5);assert.ok(pointIn([x,y],z.rings[0]));assert.ok(!pointIn([x,y],apron))
 }
 const road=data.lines.find(l=>l.id===1041457600)
 for(let i=1;i<road.pts.length;i++){
  const a=road.pts[i-1],b=road.pts[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))
  for(let j=0;j<=n;j++)assert.ok(!pointIn([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],z.rings[0]))
 }
})
test('click on the reservoir building opens the descriptive place card with the verified opening date',async()=>{
 const data=cityData(read('city.json'),read('square.json'))
 const {makeSearch}=await import('../src/places.js')
 const place=makeSearch(data,read('search.json')).lookup(f.id,...f.p,12)
 assert.equal(place.id,'prehrada-zazemi')
 assert.match(place.text,/28\. srpna 2026/)
 assert.match(place.text,/bezbariérový/)
 assert.ok(place.sources.some(s=>s.includes('blanensky.denik.cz/galerie')))
})
