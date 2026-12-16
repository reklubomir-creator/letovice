import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,stationForecourtId,pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint,parkingKind,parkingOccupancy} from '../src/vehicle-life.js'
test('station forecourt has usable daytime parking outside through routes',()=>{
 const json=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),data=cityData(json('city'),json('square'))
 const ids=new Set([0,1,2].map(stationForecourtId))
 const cars=parkedVehicles(data).filter(c=>ids.has(c.lot))
 assert.ok(cars.length>=4,'usable station spaces: '+cars.length)
 const gap=(p,a,b)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
  return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
 }
 const lines=data.lines.filter(l=>['service','tertiary','rail','platform','footway'].includes(l.k)&&l.b[0]<-225&&l.b[2]>-265&&l.b[1]<-1130&&l.b[3]>-1210)
 for(const c of cars){
  assert.equal(parkingKind(c),'station')
  const z=data.zones.find(z=>z.id===c.lot)
  for(const p of parkingFootprint(c.x,c.y,c.angle)){
   assert.ok(pointIn(p,z.rings[0]))
   assert.ok(!lines.some(l=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<l.w/2+.24)))
  }
 }
 assert.ok(cars.filter(c=>parkingOccupancy(c,12)).length>cars.filter(c=>parkingOccupancy(c,2)).length)
})
import {bayBody,clearParking} from '../src/vehicle-life.js'
import {roadOverlap} from '../src/road-collision.js'
test('south of station has transverse bays and no overlapping vehicle pairs citywide',()=>{
 const json=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),data=cityData(json('city'),json('square'))
 const cars=parkedVehicles(data)
 for(const i of [2,3]){
  const row=cars.filter(c=>c.lot===stationForecourtId(i))
  assert.ok(row.length>=5)
  assert.ok(row.every(c=>Math.abs(Math.cos(c.angle))>.97))
  if(i===3)assert.ok(row.every(c=>c.y> -980&&c.y< -900))
 }
 const bodies=cars.map(bayBody)
 for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
  const a=bodies[i],b=bodies[j]
  if(Math.abs(a.x-b.x)<20&&Math.abs(a.y-b.y)<20)assert.ok(!roadOverlap(a,b,.119))
 }
 assert.ok(cars.some(c=>c.heavy)&&cars.some(c=>c.depot))
})
test('continuous parking clearance rejects a thin wall crossing a long vehicle',()=>{
 const car={x:0,y:0,heavy:true,angle:0}
 const wall={k:'wall',w:.2,b:[5,-5,5,5],pts:[[5,-5],[5,5]]}
 assert.equal(clearParking([car],{buildings:[],lines:[wall]}).length,0)
})
