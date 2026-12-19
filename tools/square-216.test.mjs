import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {square216,square216BalconySpecs,drawSquare216Facade,drawSquare216Balconies} from '../src/square-216.js'
import {square216Courtyard} from '../src/square-east-parking.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {along,intersects,pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {makeSearch} from '../src/places.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(read('city'),read('square')),search=read('search')
const A=[77,-13,114,24],b=m.buildings.find(o=>o.id===square216.id),ring=b.rings[0],safe=pedestrianClearance(m)
test('216/7 keeps its cadastral frontage, three actual doors and balcony clearance',()=>{
 const addr=search.addresses.find(([s,n])=>s==='Masarykovo náměstí'&&n==='216/7'),p=addr.slice(3).map(n=>n/10)
 assert.ok(pointIn(p,ring))
 assert.equal(makeSearch(m,search).lookup(b.id,...p,16)?.id,'namesti-216')
 const e=buildingEntrances([b],A,.42);assert.equal(e.length,3)
 for(const {p} of e)assert.ok(safe.safe(p,.42)&&!safe.inRoad(p))
 for(const o of square216BalconySpecs(ring))assert.ok(Math.min(...o.z)>4.4,'balcony leaves clear pedestrian headroom')
 for(let j=0;j<ring.length;j++){
  const g=squareFrontSegments(b.id,j,80,40,4)
  assert.equal(!!g.length,j===square216.main)
  for(const [x] of g)assert.ok(x<80*.43||x>=80*.57,'leave central raised bay clear')
 }
})
test('frontage remains clear and parking fits only at the rear without blocking the alley',()=>{
 const lot=p=>pointIn(p,square216Courtyard.ring),cars=parkedVehicles(m).filter(v=>v.lot===square216Courtyard.id)
 assert.equal(cars.length,2)
 const zone=m.zones.find(o=>o.id===square216Courtyard.id)
 // A third slot continuing the observed crosswise row would overrun the reviewed courtyard.
 const thirdBay=[107.8,21.58,-.13]
 assert.ok(parkingFootprint(...thirdBay).some(p=>!lot(p)))
 assert.equal(parkedVehicles({...m,zones:[{...zone,reviewedBays:[...zone.reviewedBays,thirdBay]}]}).filter(v=>v.lot===zone.id).length,2)
 assert.ok(!parkedVehicles(m).some(v=>v.x>83&&v.x<109&&v.y>-12&&v.y<4))
 for(const {x,y,angle} of cars){
  assert.ok(Math.abs(Math.cos(angle))>.97,'crosswise to alley')
  assert.ok(parkingFootprint(x,y,angle).every(p=>lot(p)&&!pointIn(p,ring)))
 }
 for(const l of m.lines.filter(o=>intersects(o.b,A)&&['secondary','service','footway','primary','cycleway','residential'].includes(o.k)))for(let d=0;d<=l.len;d+=.22){
  const [x,y,a,b]=along(l,d)
  for(const off of [-l.w/2,0,l.w/2]){
   const p=[x-b*off,y+a*off]
   assert.ok(!pointIn(p,ring)&&!lot(p),'lane or walk '+l.id)
  }
 }
 const poles=transportDetails(m.lines,m.props,m.buildings,m.zones).lamps.map(o=>o.p).filter(Boolean).filter(([x,y])=>x>77&&x<114&&y>-13&&y<24)
 assert.ok(poles.length>=1)
 assert.ok(poles.every(p=>!pointIn(p,ring)&&!lot(p)))
})
test('balcony masonry and narrow iron bars enter the depth buffer before it is sealed',()=>{
 let faces=0,painted=0,sealed=false
 const scene={cam:{S:.2,C:-.98},s:5,t:0,P:{shadow:'#14273c'},
  point:(x,y,z)=>[x*5,(y-z)*5],poly(){},
  zbuf:{face(id,vertices){assert.ok(!sealed&&id===square216.id&&vertices.length>=3);return ++faces}},
  paint(key,draw){assert.ok(sealed&&key>0);draw();painted++}
 }
 const draw=drawSquare216Balconies(scene,{...b,base:329})
 assert.ok(faces>30)
 assert.equal(painted,0)
 sealed=true;draw()
 assert.equal(painted,faces)
})

test('frontage retains the two arched portals and displays alongside the recessed double doors',()=>{
 const boxes=[],polys=[]
 drawSquare216Facade({s:4,box:(...args)=>boxes.push(args),poly:(...args)=>polys.push(args),ellipse(){},line(){},P:{shadow:'#14273c'}},{j:square216.main,L:180,h:48,shade:0})
 const arches=polys.filter(([v])=>v.length===13).map(([v])=>(v[0][0]+v.at(-1)[0])/360)
 assert.deepEqual(arches.map(t=>t.toFixed(3)),['0.130','0.910','0.738','0.363','0.555'])
 const doorX=square216.doors[1]*180
 const panes=boxes.filter(([x,y,w,h])=>Math.abs(h-2.27*4)<1e-8&&x<doorX+6&&x+w>doorX-6)
 assert.equal(panes.length,2)
 assert.ok(panes[0][0]+panes[0][2]<doorX&&panes[1][0]>doorX)
})
