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
 assert.ok(walk.pts.every(p=>gap(p,l)>walk.w/2+.24))
 for(const b of [n.six,n.low,n.eight,n.back].map(house))for(const path of [walk.pts,nadrazniLot.fence,lot.rings[0]]){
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
 const f=nadrazniLot.fence,first=f[0],last=f.at(-1),wall=house(n.eight).rings[0]
 assert.ok(first[0]<-163&&last[0]<-163&&Math.hypot(first[0]-last[0],first[1]-last[1])>4)
 assert.ok([f[2],f[3]].every(p=>dist(p,wall[0],wall[1])<.2))
 for(const v of parkedVehicles(data).filter(v=>v.lot===n.parking))
  for(const p of parkingFootprint(v.x,v.y,v.angle))assert.ok(f.slice(1).every((q,i)=>dist(p,f[i],q)>.08))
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
   assert.ok(!o.ring.some(p=>pointIn(p,r))&&!r.some(p=>pointIn(p,o.ring)))
   for(let i=0;i<o.ring.length;i++)for(let j=0;j<r.length;j++)
    assert.ok(!segmentCross(o.ring[i],o.ring[(i+1)%o.ring.length],r[j],r[(j+1)%r.length]))
  }
 }
})
test('Nádražní: the high parking side uses terrain-aware factory walls and segmented fence posts',()=>{
 const bytes=k=>new Uint8Array(read('data/'+k+'.bin')).buffer
 const h=terrain(bytes('relief'),bytes('valley')),b=house(n.eight)
 assert.ok(h(...nadrazniLot.fence[2])-h(b.x,b.y)>3)
 assert.ok(nadrazniTerrainWall(n.eight)&&nadrazniTerrainWall(n.back))
 const panels=nadrazniFencePanels()
 assert.deepEqual(panels[0][0],nadrazniLot.fence[0])
 assert.deepEqual(panels.at(-1)[1],nadrazniLot.fence.at(-1))
 assert.ok(panels.every(([p,q])=>Math.hypot(p[0]-q[0],p[1]-q[1])<=1.85+1e-8))
})
test('Nádražní: fence does not draw over an intervening building face',()=>{
 const a={s:4,w:100,h:50,depthY:()=>10,point:(u,v,z)=>[u,v-z],zbuf:{levels:new Float32Array(5000).fill(-Infinity)}}
 for(let x=45;x<55;x++)a.zbuf.levels[20*100+x]=12
 const r=visibleNadrazniFenceRuns(a,[10,20.5],0,[90,20.5],0)
 assert.equal(r.length,2)
 assert.ok(r[0][1][0]<46&&r[1][0][0]>=55)
})
