import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,segmentCross} from '../src/topology.js'
import {pointIn,terrain} from '../src/geo.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {nadrazniFront as n,nadrazniLot,nadrazniSidewalk,paintNadrazniFront,noNadrazniStreetDoor,nadrazniInfill,nadrazniTerrainWall,nadrazniFencePanels,visibleNadrazniFenceRuns} from '../src/nadrazni-front.js'

const d=name=>JSON.parse(read('data/'+name+'.json'))
const data=prepareCity(d('city'),d('square'))
const house=id=>data.buildings.find(b=>b.id===id)
const line=id=>data.lines.find(l=>l.id===id)
function dist([x,y],[a,b],[c,d]){
 const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)))
 return Math.hypot(x-a-t*u,y-b-t*v)
}
const gap=(p,l)=>Math.min(...l.pts.slice(1).map((q,i)=>dist(p,l.pts[i],q)))-l.w/2
test('Nádražní: the sidewalk and gravel lot stay outside the carriageway and the two factory volumes',()=>{
 const l=line(283082965),walk=line(n.walk),lot=data.zones.find(z=>z.id===n.parking)
 assert.equal(l.w,6.4);assert.deepEqual(walk.pts,nadrazniSidewalk.pts)
 assert.ok(lot.unmarked&&lot.reviewedBays.length===3)

 for(const b of [n.six,n.low,n.eight,n.back].map(house))for(const path of [walk.pts,lot.rings[0]]){
  assert.ok(path.every(p=>!pointIn(p,b.rings[0])))
  for(let i=1;i<path.length;i++)for(let j=0;j<b.rings[0].length;j++)
   assert.equal(Boolean(segmentCross(path[i-1],path[i],b.rings[0][j],b.rings[0][(j+1)%b.rings[0].length])),false)
 }
 const cars=parkedVehicles(data).filter(v=>v.lot===n.parking)
 assert.equal(cars.length,3)
 for(const v of cars)assert.ok(parkingFootprint(v.x,v.y,v.angle).every(p=>gap(p,walk)>.25&&gap(p,l)>.8))
})
test('only the measured street-facing edges receive custom windows',()=>{
 for(const id of [n.low,n.eight]){
  const b={...house(id),H:id===n.low?3.54:10.05}
  const a={s:2,box:()=>{},line:()=>{},P:{shadow:'#495165'}}
  for(let j=0;j<b.rings[0].length;j++)
   assert.equal(paintNadrazniFront(a,b,{j},{L:38,h:b.H*1.78,shade:.1}),j===b.streetFace)
 }
})

test('Karlov Gym rear corner and roof clear the restored 6.4 m road profile',()=>{
 const b=house(69728064),l=line(283082965)
 const [p,q]=l.pts.slice(-2),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)
 assert.deepEqual([p,q],[[-172.9,-213.2],[-202.2,-75.5]])
 assert.equal(l.w,6.4)
 assert.deepEqual(b.rings[0].slice(0,2),[[-173.3,-59],[-199.6,-62.6]])
 for(let t=L-53;t<L-4;t+=.25)for(const d of [-3.19,3.19]){
  const pt=[p[0]+(t*dx+d*dy)/L,p[1]+(t*dy-d*dx)/L]
  assert.ok(pointIn(pt,l.pavement[0][0])&&!pointIn(pt,b.rings[0]))
 }
 assert.ok(b.rings[0].filter(([x,y])=>y<=-75.5).every(p=>gap(p,l)>1.4))
 const pts=b.roof[0]
 for(let i=0;i<pts.length;i+=3)if(pts[i+1]<=-755)assert.ok(gap([pts[i]/10,pts[i+1]/10],l)>1.39)
})
test('no inferred door at no. 8 and exactly one fence opening, on the street side',()=>{
 assert.ok(noNadrazniStreetDoor(n.eight)&&noNadrazniStreetDoor(n.back))
 assert.ok(!noNadrazniStreetDoor(n.low))
 const [north,south]=nadrazniLot.fences,wall=house(n.eight).rings[0]
 assert.ok([north[0],south[0]].every(p=>dist(p,wall[0],wall[1])<.001))
 const slope=f=>(f[1][1]-f[0][1])/(f[1][0]-f[0][0])
 assert.ok(Math.abs(slope(north)-slope(south))<1e-10)
 for(const q of [north,south]){
  assert.ok(q.slice(1).every(p=>dist(p,wall[0],wall[1])>5))
  assert.ok(q.every((p,i)=>!i||!pointIn(p,wall)))
 }
 const [a,b]=[north.at(-1),south.at(-1)]
 assert.ok(a[0]<-163&&b[0]<-163&&Math.hypot(a[0]-b[0],a[1]-b[1])>4)
 for(const v of parkedVehicles(data).filter(v=>v.lot===n.parking))
  for(const p of parkingFootprint(v.x,v.y,v.angle))assert.ok(nadrazniLot.fences.every(f=>f.slice(1).every((q,i)=>dist(p,f[i],q)>.08)))

})

test('Nádražní: low infill stays outside the existing buildings and carriageway',()=>{
 assert.ok(house(n.four))
 for(const o of nadrazniInfill){
  const b=house(o.id)
  assert.deepEqual(b.rings[0],o.ring)
  assert.ok(b.roof[0].some((z,i)=>i%3===2&&z>0))
  assert.ok(o.ring.every(p=>gap(p,line(283082965))>1.3))
  for(const other of data.buildings.filter(other=>other.id!==b.id&&other.b[0]<b.b[2]&&other.b[2]>b.b[0]&&other.b[1]<b.b[3]&&other.b[3]>b.b[1])){
   const r=other.rings[0]
   const within=(p,ring)=>pointIn(p,ring)&&ring.every((q,i)=>dist(p,q,ring[(i+1)%ring.length])>.001)
   assert.ok(!o.ring.some(p=>within(p,r))&&!r.some(p=>within(p,o.ring)),o.id+" / "+other.id)
   for(let i=0;i<o.ring.length;i++)for(let j=0;j<r.length;j++){
    const [a,b,c,d]=[o.ring[i],o.ring[(i+1)%o.ring.length],r[j],r[(j+1)%r.length]]
    if([a,b].some(p=>[c,d].some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<.001)))continue
    assert.ok(!segmentCross(a,b,c,d),o.id+" / "+other.id)
   }
  }
 }
})
test('Nádražní: the high parking side uses terrain-aware factory walls and segmented fence posts',()=>{
 const bytes=k=>new Uint8Array(read('data/'+k+'.bin')).buffer
 const h=terrain(bytes('relief'),bytes('valley')),b=house(n.eight)
 assert.ok(h(...nadrazniLot.fences[0][0])-h(b.x,b.y)>3)
 assert.ok(nadrazniTerrainWall(n.eight)&&nadrazniTerrainWall(n.back))
 const panels=nadrazniFencePanels()
 assert.deepEqual(panels[0][0],nadrazniLot.fences[0][0])
 assert.deepEqual(panels.at(-1)[1],nadrazniLot.fences[1].at(-1))
 assert.ok(panels.every(([p,q])=>Math.hypot(p[0]-q[0],p[1]-q[1])<=1.85+1e-8))
})
test('Nádražní: fence does not draw over an intervening building face',()=>{
 const a={s:4,w:100,h:50,depthY:()=>10,point:(u,v,z)=>[u,v-z],zbuf:{levels:new Float32Array(5000).fill(-Infinity)}}
 for(let x=45;x<55;x++)a.zbuf.levels[20*100+x]=12
 const r=visibleNadrazniFenceRuns(a,[10,20.5],0,[90,20.5],0)
 assert.equal(r.length,2)
 assert.ok(r[0][1][0]<46&&r[1][0][0]>=55)
})

test('Nádražní: continuous east-side walk passes no. 8 and reaches the southern frontage',()=>{
 const walk=line(n.walk),roads=[line(283082965),line(1168439648)]
 assert.ok(walk.len>210&&walk.pts[0][1]<-260&&walk.pts.at(-1)[1]>-54)
 const b=data.buildings.filter(o=>o.b[0]<-144&&o.b[2]>-220&&o.b[1]<-51&&o.b[3]>-278)
 for(let i=1;i<walk.pts.length;i++){
  const [a,q]=walk.pts.slice(i-1,i+1),dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy)
  for(let d=0;d<=l;d+=.22)for(const half of [-walk.w/2,0,walk.w/2]){
   const p=[a[0]+(dx*d+dy*half)/l,a[1]+(dy*d-dx*half)/l]
   assert.ok(roads.every(r=>gap(p,r)>-.02),'road '+p)
   assert.ok(b.every(o=>!pointIn(p,o.rings[0])),'house '+p)
   assert.ok(nadrazniLot.fences.every(f=>f.slice(1).every((q,j)=>dist(p,f[j],q)>.015)),'fence '+p)
  }
 }
})

test('no. 8 has no generated pedestrian entrances, nor inferred openings on its west return',async()=>{
 const {buildingEntrances}=await import('../src/pedestrian-entrances.js')
 const b=house(n.eight)
 assert.deepEqual(buildingEntrances([b],b.b,.5),[])
 assert.equal(paintNadrazniFront({}, {...b,streetFace:1},{j:3,westFacing:true},{}),true)
 assert.equal(paintNadrazniFront({}, {...b,streetFace:1},{j:3,westFacing:false},{}),false)
})

test('the green Nádražní 204/8 house has no door on its west street facade only',async()=>{
 const {buildingEntrances}=await import('../src/pedestrian-entrances.js')
 const b=house(n.greenEight)
 assert.ok(pointIn([-154.6,-246],b.rings[0]))
 assert.deepEqual(b.rings[0].slice(0,2),[[-161.9,-238.8],[-157.9,-254.1]])
 assert.equal(noNadrazniStreetDoor(b.id,0),true)
 assert.equal(noNadrazniStreetDoor(b.id,1),false)
 assert.equal(noNadrazniStreetDoor(113989434,0),false)
 const entrances=buildingEntrances([b],b.b,.5)
 assert.ok(entrances.length>0)
 assert.ok(!entrances.some(e=>e.id.startsWith('door:'+b.id+':0:')))
})
