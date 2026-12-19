import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {northSquareRow,northSquareWalk,northSquareParking} from '../src/north-square-row-layout.js'
import {drawNorthSquareFront,northSquareRoofObjects} from '../src/north-square-row-front.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {pointIn,along,intersects,clamp} from '../src/geo.js'

const data=n=>JSON.parse(read('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
const area=[-56,-70,55,-11],row=m.buildings.filter(b=>northSquareRow.has(b.id)),safe=pedestrianClearance(m),blocked=p=>row.some(b=>pointIn(p,b.rings[0]))
const walk=m.lines.find(l=>l.id===northSquareWalk.id)
function distance(p,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
test('seven specific houses match the cadastral addresses; only public front walls carry garlands',()=>{
 const addresses=data('search').addresses
 const labels=[],scene={s:4,box(){},poly(){},line(){},spark(){},glow(){},ellipse(){},P:{shadow:'#111e32'},c:{fillText(label){labels.push(label)}}}
 assert.equal(row.length,7)
 for(const b of row){
  const cfg=northSquareRow.get(b.id),r=b.rings[0]
  const addr=addresses.find(a=>a[0]==='Masarykovo náměstí'&&a[1]===cfg.address)
  assert.ok(pointIn(addr.slice(3).map(n=>n/10),r))
  for(let j=0;j<r.length;j++)assert.equal(!!squareFrontSegments(b.id,j,50,24,4).length,j===cfg.front)
  assert.ok(drawNorthSquareFront(scene,b,{j:cfg.front},{L:55,h:cfg.H*4,shade:.1}))
  for(const f of northSquareRoofObjects({...b,H:cfg.H}))assert.ok(f.points.every(p=>pointIn(p,r)))
 }
 assert.deepEqual(labels.sort(),['ASTRA','FOTO','elprum'])
 for(const id of [113988451,113989411])assert.ok(northSquareRoofObjects({...row.find(b=>b.id===id),H:northSquareRow.get(id).H}).length>=10)
})
test('new sidewalk skirts walls and vehicle lanes and the actual doors are walkable',()=>{
 const doors=buildingEntrances(row,area,.42)
 assert.equal(doors.length,12)
 for(const {p} of doors)assert.ok(safe.safe(p,.42)&&!safe.inRoad(p)&&!blocked(p))
 for(let i=0;i<walk.len;i+=.17){
  const [x,y,a,b]=along(walk,i)
  for(const off of [-walk.w/2,0,walk.w/2]){const p=[x-b*off,y+a*off];assert.ok(!blocked(p)&&!safe.inRoad(p),'walk '+p)}
 }
 for(const p of m.transport.lamps.map(({p})=>p).filter(Boolean).filter(([x,y])=>x>=area[0]&&x<=area[2]&&y>=area[1]&&y<=area[3]))assert.ok(!blocked(p))
 for(const l of m.lines.filter(o=>intersects(o.b,area)&&['residential','service','tertiary','secondary'].includes(o.k))) for(let d=0;d<l.len;d+=.3){
  const [x,y,a,b]=along(l,d)
  for(const off of [-l.w/2,0,l.w/2])assert.ok(!blocked([x-b*off,y+a*off]),'lane '+l.id)
 }
})
test('one reviewed angled parking row leaves the tree island and crossing clear',()=>{
 const park=parkedVehicles(m).filter(v=>v.lot===northSquareParking.id)
 assert.equal(park.length,15)
 for(const v of park){
  assert.ok(v.x> -35&&v.x<37&&(v.x<9||v.x>14))
  assert.ok(Math.abs(Math.cos(v.angle)-Math.cos(-1.13))<.001||Math.abs(Math.cos(v.angle)+Math.cos(-1.13))<.001)
  for(const p of parkingFootprint(v.x,v.y,v.angle)){
   assert.ok(!blocked(p)&&!safe.inRoad(p)&&pointIn(p,northSquareParking.ring))
   assert.ok(walk.pts.slice(1).every((q,i)=>distance(p,walk.pts[i],q)>walk.w/2))
  }
 }
})
