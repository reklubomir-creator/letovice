import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {albert,albertPlatform,albertParking} from '../src/albert-layout.js'
import {drawAlbertFront,drawAlbertWall} from '../src/albert-front.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {along,intersects,pointIn} from '../src/geo.js'

const data=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
const b=m.buildings.find(o=>o.id===albert.id),area=[62,-103,102,-60],platform=albertPlatform(b.rings[0])
const structure=p=>platform.some(r=>pointIn(p,r))||pointIn(p,b.rings[0])
test('Albert keeps the public lane and the nine perpendicular modelled bays clear',()=>{
 const cars=parkedVehicles(m).filter(v=>v.lot===albertParking.id)
 assert.equal(cars.length,albertParking.bays.length)
 for(const line of m.lines.filter(o=>intersects(o.b,area)&&['secondary','service','footway','primary','cycleway','residential'].includes(o.k))) for(let d=0;d<=line.len;d+=.3){
  const [x,y,a,b]=along(line,d)
  for(const off of [-line.w/2,0,line.w/2]){
   const p=[x-b*off,y+a*off]
   assert.ok(!structure(p)&&!pointIn(p,albertParking.ring),'lane '+line.id)
  }
 }
 for(const v of cars){
  assert.ok(Math.abs(Math.cos(v.angle))>.99)
  assert.ok(parkingFootprint(v.x,v.y,v.angle).every(p=>!structure(p)&&pointIn(p,albertParking.ring)))
 }
 const relevant=([x,y])=>x>=65&&x<=74&&y>=-101&&y<=-61
 const fixtures=m.props.map(([,x,y])=>[x,y]).concat(transportDetails(m.lines,m.props,m.buildings,m.zones).lamps.map(o=>o.p)).filter(p=>p&&relevant(p))
 assert.ok(fixtures.every(p=>!structure(p)))
})
test('pedestrians approach the right-hand stairs and do not walk through the terrace',()=>{
 const e=buildingEntrances([b],area,.42)
 assert.equal(e.length,1)
 const safe=pedestrianClearance(m)
 assert.ok(safe.safe(e[0].p,.42)&&!safe.inRoad(e[0].p)&&!pointIn(e[0].p,albertParking.ring))
 for(const ring of platform){const p=ring[0].map((x,i)=>(x+ring[2][i])/2);assert.ok(!safe.safe(p,.42))}
})
test('only the west wall has the four storefront murals, and the 3D fascia enters the depth buffer',()=>{
 const labels=[],c={fillText(t){labels.push(t)}}
 const scene={s:4,t:0,P:{snow:'#ffffff',shadow:'#152036'},box(){},ellipse(){},c}
 drawAlbertWall(scene,{j:albert.front,L:144,h:18,shade:.1});assert.deepEqual(labels,['Lahůdky','Maso','Pekařství','Tržnice'])
 labels.length=0;drawAlbertWall(scene,{j:2,L:144,h:18,shade:.1});assert.equal(labels.length,0)
 let faces=0,painters=0,finished=false
 const draw=drawAlbertFront({...scene,s:1,point:(x,y,z)=>[x,(y-z)*.9],poly(){},
  zbuf:{face(id,v){assert.ok(!finished&&id===albert.id&&v.every(p=>p.every(Number.isFinite)));return ++faces}},
  paint(key,draw){assert.ok(finished&&key>0);draw();painters++}}, {...b,base:329})
 assert.ok(faces>100);finished=true;draw();assert.equal(painters,faces)
})

test('rear circular illuminated sign on the Pražská grass verge does not occupy pedestrian or road space',async()=>{
 const {albertRearSign,drawAlbertRearSign}=await import('../src/albert-front.js')
 const {camera}=await import('../src/geo.js'),{position:[x,y],radius}=albertRearSign
 assert.ok(radius>1&&radius<2)
 for(const line of m.lines.filter(o=>intersects(o.b,[x-12,y-12,x+12,y+12])&&['primary','cycleway','footway','residential','service'].includes(o.k))) for(let d=0;d<=line.len;d+=.3){const [X,Y]=along(line,d);assert.ok(Math.hypot(X-x,Y-y)>line.w/2+.24,'clearance '+line.id)}
 assert.ok(!m.buildings.some(b=>b.rings.some(r=>pointIn([x,y],r))))
 for(const q of [0,.5,1,1.5,2,2.5,3,3.5]){
  let count=0,labels=[],glows=0;const cam=camera(()=>329,q)
  const c={save(){},restore(){},transform(...v){assert.ok(v.every(Number.isFinite))},beginPath(){},ellipse(){},fill(){},fillRect(){},fillText(s){labels.push(s)}}
  const a={s:10,t:1,cam,P:{shadow:'#142036'},c,point:(x,y,z,b)=>cam.proj(x,y,z,b).map(n=>n*10),visible:()=>true,zbuf:{face(id,pp){assert.ok(pp.every(p=>p.every(Number.isFinite)));return 1}},poly(){count++},add(y,draw){draw()},paint(k,draw){draw()},glow(){glows++}}
  drawAlbertRearSign(a);assert.ok(count>=54)
  if(q===1){assert.deepEqual(labels,['albert','SUPERMARKET']);assert.equal(glows,1)}
  if(q===3){assert.equal(labels.length,0);assert.equal(glows,0)}
 }
})
