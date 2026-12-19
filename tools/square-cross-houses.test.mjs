import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {square1097,square1098,crossRoof} from '../src/square-cross-houses.js'
import {crossFrontParking} from '../src/square-east-parking.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {intersects,pointIn,along} from '../src/geo.js'
import {parkingFootprint,parkedVehicles} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {makeSearch} from '../src/places.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(read('city'),read('square')),search=read('search')
const houses=[square1097,square1098].map(x=>m.buildings.find(o=>o.id===x.id)),area=[104,-22,146,12]
const clear=pedestrianClearance(m),insideHouse=p=>houses.some(h=>pointIn(p,h.rings[0]))
test('two address points stay in distinct unchanged footprints with one connected roof ridge',()=>{
 const index=makeSearch(m,search),ridges=[]
 for(const [i,spec] of [square1097,square1098].entries()){
  const house=houses[i],ring=house.rings[0],addr=search.addresses.find(([s,n])=>s==='Masarykovo náměstí'&&n===spec.address)
  const p=addr.slice(3).map(n=>n/10)
  assert.ok(pointIn(p,ring))
  assert.equal(index.lookup(house.id,...p,16)?.id,'namesti-'+spec.address.split('/')[0])
  const [xyz,faces]=crossRoof(ring,spec.id)
  assert.deepEqual(xyz.slice(0,ring.length*3),ring.flatMap(([x,y])=>[Math.round(x*10),Math.round(y*10),0]))
  assert.ok(faces.every(f=>f.length>=3&&f.every(i=>i<xyz.length/3)))
  ridges.push(xyz.slice(ring.length*3,ring.length*3+3))
  assert.ok(squareFrontSegments(house.id,spec.wing,48,25,4).length)
  for(const [j] of ring.entries())if(j!==spec.wing)assert.equal(squareFrontSegments(house.id,j,48,25,4).length,0)
 }
 assert.deepEqual(ridges[0],ridges[1])
 const doors=buildingEntrances(houses,area,.42)
 assert.equal(doors.length,5)
 for(const {p} of doors)assert.ok(clear.safe(p,.42)&&!clear.inRoad(p),'entrance outside traffic '+p)
})
test('new parallel lay-by fits two cars outside the carriageway, approach, signs and footway',()=>{
 const row=parkedVehicles(m).filter(v=>v.lot===crossFrontParking.id)
 assert.equal(row.length,2)
 const zone=p=>pointIn(p,crossFrontParking.ring),cars=row.flatMap(({x,y,angle})=>{
  assert.ok(Math.abs(Math.cos(angle))>.96,'parallel to street')
  return parkingFootprint(x,y,angle)
 })
 assert.ok(cars.every(p=>zone(p)&&!insideHouse(p)))
 for(const l of m.lines.filter(o=>intersects(o.b,area)&&['secondary','service','footway','primary','cycleway','residential'].includes(o.k))){
  for(let d=0;d<=l.len;d+=.22){
   const [x,y,a,b]=along(l,d)
   for(const off of [-l.w/2,0,l.w/2]){
    const p=[x-b*off,y+a*off]
    assert.ok(!insideHouse(p)&&!zone(p),'street, approach or walk '+l.id)
   }
  }
 }
 const [X,Y]=m.props.find(([k,x])=>k==='crossing'&&x>130&&x<137)?.slice(1,3)||[133.1,-18.7]
 assert.ok(cars.every(([x,y])=>Math.hypot(x-X,y-Y)>5))
 const objects=[...m.props.map(([,x,y])=>[x,y]),...transportDetails(m.lines,m.props,m.buildings,m.zones).lamps.map(o=>o.p)].filter(Boolean).filter(([x,y])=>x>104&&x<146&&y>-22&&y<12)
 assert.ok(objects.length>=2)
 for(const p of objects)assert.ok(!insideHouse(p)&&!zone(p),'sign or pole '+p)
})
