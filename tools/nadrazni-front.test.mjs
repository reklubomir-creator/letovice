import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,segmentCross} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {nadrazniFront as n,nadrazniLot,nadrazniSidewalk,paintNadrazniFront} from '../src/nadrazni-front.js'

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
