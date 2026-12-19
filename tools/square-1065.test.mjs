import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {square1065,square1065Arcade,square1065Opening,square1065Walk,square1065Parking} from '../src/square-1065-layout.js'
import {drawSquare1065Details} from '../src/square-1065.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {along,intersects,pointIn} from '../src/geo.js'

const data=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square')),A=[42,17,70,46]
const b=m.buildings.find(o=>o.id===square1065.id),g=square1065Arcade(b.rings[0]),safe=pedestrianClearance(m)

test('walkers can go under the arcade without hitting posts or walking through the recessed wall',()=>{
 const line=m.lines.find(l=>l.id===square1065Walk.id),door=buildingEntrances([b],A,.42)[0]
 assert.ok(door&&safe.safe(door.p,.42)&&pointIn(door.p,g.floor))
 let inside=0
 for(let d=0;d<=line.len;d+=.14){
  const p=along(line,d).slice(0,2)
  assert.ok(safe.safe(p,.42)&&!safe.inRoad(p),'walk '+p)
  if(pointIn(p,g.floor))inside++
 }
 assert.ok(inside>30)
 for(const {p} of g.piers)assert.ok(!safe.safe(p,.42))
 assert.ok(!safe.safe([60,32.2],.42))
})
test('two longitudinal parking positions stay clear of lane, access and shopfront',()=>{
 const lot=square1065Parking.ring,cars=parkedVehicles(m).filter(v=>v.lot===square1065Parking.id)
 assert.equal(cars.length,2)
 for(const v of cars){
  assert.ok(Math.abs(Math.sin(v.angle))>.99&&v.y>26)
  assert.ok(parkingFootprint(v.x,v.y,v.angle).every(p=>pointIn(p,lot)&&!pointIn(p,b.rings[0])&&!safe.inRoad(p)))
 }
 const fixtures=m.props.map(([,x,y])=>[x,y]).concat(transportDetails(m.lines,m.props,m.buildings,m.zones).lamps.map(o=>o.p)).filter(p=>p&&p[0]>=A[0]&&p[0]<=A[2]&&p[1]>=A[1]&&p[1]<=A[3])
 assert.ok(fixtures.every(p=>!pointIn(p,lot)&&!pointIn(p,b.rings[0])))
 for(const line of m.lines.filter(o=>intersects(o.b,A)&&['secondary','service','primary','cycleway','residential'].includes(o.k))) for(let d=0;d<=line.len;d+=.22){
  const [x,y,a,b]=along(line,d)
  for(const off of [-line.w/2,0,line.w/2])assert.ok(!pointIn([x-b*off,y+a*off],lot),'lane '+line.id)
 }
})
test('opaque window walls and posts take part in depth testing, not the arcade opening itself',()=>{
 for(let j=0;j<b.rings[0].length;j++){
  const w=square1065Opening(j,100,47,5,.89)
  assert.equal(!!w,[0,1,10].includes(j))
  if(w)assert.ok(!pointIn([60,-3],w)&&pointIn([60,-22],w))
  assert.equal(!!squareFrontSegments(b.id,j,100,47,5).length,j===10)
 }
 let sealed=false,n=0,painted=0
 const draw=drawSquare1065Details({s:4,t:0,P:{snow:'#ffffff',shadow:'#152036'},point:(x,y,z)=>[x*4,(y-z)*4],poly(){},
  zbuf:{face(id,vertices){assert.ok(!sealed&&id===b.id&&vertices.every(p=>p.every(Number.isFinite)));return ++n}},
  paint(key,draw){assert.ok(sealed&&key>0);draw();painted++}},{...b,H:10.7,base:329})
 assert.ok(n>110);sealed=true;draw();assert.equal(n,painted)
})
