import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {estateParkingRows,estateParkingId,pointIn} from '../src/geo.js'
import {druzstevniKomWest,druzstevniKomEast,druzstevniKomWestArc,druzstevniKomEastArc,druzstevniKomTreeClear,druzstevniKomOuter,druzstevniKomOuterArc,druzstevniParkingVergeTrees} from '../src/druzstevni-review.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=prepareCity(j('city'),j('square'));city.transport=transportDetails(city.lines,city.props,city.buildings,city.zones)
const cars=parkedVehicles(city)
test('Družstevní and Průchodní rows are perpendicular as observed, and gaps remain open',()=>{
 for(let i=0;i<estateParkingRows.length;i++){
  const [a,b]=estateParkingRows[i],direction=Math.atan2(b[1]-a[1],b[0]-a[0])
  const v=cars.filter(c=>c.lot===estateParkingId(i))
  assert.ok(v.length>0)
  assert.ok(v.every(c=>Math.abs(Math.sin(c.angle-direction))>.95))
 }
 assert.ok(cars.filter(c=>c.lot===estateParkingId(1)).length>=5)
})
test('Komenského bend has two smooth paved kerb arcs but no invented traffic link or tree on the asphalt',()=>{
 for(const z of [druzstevniKomWest,druzstevniKomEast,druzstevniKomOuter]){
  assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.ok(!city.lines.some(l=>l.id===z.id))
 }
 for(const arc of [druzstevniKomWestArc,druzstevniKomEastArc,druzstevniKomOuterArc]){
  assert.ok(arc.length>25)
  for(const p of arc)assert.equal(druzstevniKomTreeClear(...p,1.3),false)
 }
})

test('Real small verge trees have trunks outside all parking and both road lanes',()=>{
 const gap=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
 for(const [x,y] of druzstevniParkingVergeTrees){
  const p=[x,y]
  assert.ok(city.lines.filter(l=>[27138363,282549796].includes(l.id)).every(l=>Math.min(...l.pts.slice(1).map((b,i)=>gap(p,l.pts[i],b)))>l.w/2+.18))
  assert.ok(city.zones.filter(z=>z.k==='parking').every(z=>!pointIn(p,z.rings[0])))
 }
})

test('Six three-entrance blocks have exactly three south-facing doors and each path reaches its own door',async()=>{
 const {komenskehoEntrances}=await import('../src/buildings.js')
 const {druzstevniAccessWalks}=await import('../src/druzstevni-review.js')
 for(const {id,walks} of druzstevniAccessWalks){
  const ring=city.buildings.find(b=>b.id===id).rings[0]
  const doors=ring.flatMap((p,j)=>{
   const q=ring[(j+1)%ring.length]
   return komenskehoEntrances(id,j).map(t=>[q[0]+t*(p[0]-q[0]),q[1]+t*(p[1]-q[1])])
  })
  assert.equal(doors.length,3)
  assert.equal(walks.length,3)
  for(const d of doors)assert.equal(walks.filter(w=>Math.hypot(w.pts[0][0]-d[0],w.pts[0][1]-d[1])<.45).length,1,id+' '+d)
 }
})
test('Northern parking is split into two lots, with the original continuous rectangle removed',async()=>{
 const {druzstevniNorthGrass}=await import('../src/druzstevni-review.js')
 assert.ok(!city.zones.some(z=>z.id===708044390))
 for(const i of [3,4]){
  const row=city.zones.find(z=>z.id===estateParkingId(i))
  assert.ok(row.unmarked)
  for(const car of cars.filter(c=>c.lot===row.id))assert.ok(druzstevniNorthGrass.every(g=>!pointIn([car.x,car.y],g.ring)))
 }
 assert.ok([282549779,282549776,708044383].every(id=>city.lines.find(l=>l.id===id).w===3.1))
})
test('Street View confirmed the three refuse shelters, clear of through lanes and parked cars',async()=>{
 const {refuseShelters,refuseShelterRing}=await import('../src/estate-refuse-shelters.js')
 const {parkingFootprint}=await import('../src/vehicle-life.js')
 assert.equal(refuseShelters.filter(o=>o.id>=-173222&&o.id<=-173220).length,3)
 for(const o of refuseShelters){
  const ring=refuseShelterRing(o)
  assert.deepEqual(city.buildings.find(b=>b.id===o.id)?.rings[0],ring)
  assert.ok(!city.lines.some(l=>l.id===o.id))
  assert.ok(cars.every(c=>parkingFootprint(c.x,c.y,c.angle).every(p=>!pointIn(p,ring))))
  for(const p of ring)for(const l of city.lines.filter(l=>['primary','secondary','tertiary','residential','service'].includes(l.k)&&p[0]>=l.b[0]-10&&p[0]<=l.b[2]+10&&p[1]>=l.b[1]-10&&p[1]<=l.b[3]+10))for(let i=1;i<l.pts.length;i++){
   const a=l.pts[i-1],b=l.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
   assert.ok(Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)>l.w/2-.05,o.id+' '+l.id+' '+p)
  }
 }
})
test('Rear access points are visible in Street View and connect to their actual rear doors',async()=>{
 const {estateRearDoorRows,estateRearAccessWalks}=await import('../src/druzstevni-review.js')
 const {apartmentFacadeLayout}=await import('../src/buildings.js')
 for(const [id,rows] of estateRearDoorRows){
  const building=city.buildings.find(b=>b.id===id),ring=building.rings[0],walks=estateRearAccessWalks.find(o=>o.id===id).walks
  assert.equal(rows.length,3)
  for(const [j,t] of rows){
   const p=ring[j],q=ring[(j+1)%ring.length],d=p.map((n,k)=>n+(q[k]-n)*t)
   assert.ok(apartmentFacadeLayout(building,j).doors.some(a=>Math.abs(a-(1-t))<.001))
   assert.equal(walks.filter(w=>Math.hypot(w.pts[0][0]-d[0],w.pts[0][1]-d[1])<.6).length,1,id+' '+d)
  }
 }
})
