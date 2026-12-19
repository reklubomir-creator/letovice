import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {schoolBuildingSpecs,flatSchoolRoof,schoolPorchPlan,secondaryVolumes,trebetinskaRoof} from '../src/school-buildings.js'
import {schoolParking,schoolBayMarkings} from '../src/school-parking.js'
import {parkingFootprint,parkedVehicles} from '../src/vehicle-life.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
const data=cityData(read('city'),read('square'))
const locate=id=>data.buildings.find(o=>o.id===id).rings[0]
const area=r=>r.reduce((z,p,i)=>z+(p[0]*r[(i+1)%r.length][1]-p[1]*r[(i+1)%r.length][0])*.5,0)
test('separate tier and roof types follow the four nursery buildings',()=>{
 for(const [id,levels,flat] of [[113989454,2,false],[55935890,2,true],[113989971,1,true],[394959882,2,false]]){
  assert.ok(locate(id).length>=4)
  assert.equal(schoolBuildingSpecs.get(id)[2],levels)
  assert.equal(flatSchoolRoof(id),flat)
 }
 const r=locate(394959882),[vert,faces]=trebetinskaRoof(r)
 assert.deepEqual(vert.slice(0,24),r.flatMap(([x,y])=>[Math.round(x*10),Math.round(y*10),0]))
 assert.ok(faces.every(f=>f.length>=3&&f.every(i=>i<vert.length/3)))
 const roofArea=faces.reduce((sum,f)=>sum+Math.abs(area(f.map(i=>vert.slice(3*i,3*i+2)))),0)/100
 assert.ok(Math.abs(roofArea-area(r))<.5)
})
test('entrances face the documented side without changing the school outlines',()=>{
 for(const [id,axis,sign] of [[113989971,0,1],[394959882,1,1],[113989461,1,-1],[113989492,0,1]]){
  const r=locate(id),{edge,t,depth}=schoolPorchPlan(id),p=r[edge],q=r[(edge+1)%r.length]
  const x=p[0]*t+q[0]*(1-t),y=p[1]*t+q[1]*(1-t)
  const dx=q[0]-p[0],dy=q[1]-p[1],D=Math.hypot(dx,dy),off=[dy/D*depth,-dx/D*depth]
  assert.ok(off[axis]*sign>depth*.90,id)
  assert.ok(!pointIn([x+off[0],y+off[1]],r),id)
 }
})
test('Masarykova střední škola has two rear wings adjoining the street block without extending its plan',()=>{
 const r=locate(113989492),parts=secondaryVolumes(r)
 assert.deepEqual(parts.map(p=>p.wing),[undefined,'north','south'])
 assert.ok(parts.every(p=>p.edges.length===p.ring.length&&area(p.ring)>75))
 assert.ok(Math.abs(parts.reduce((a,p)=>a+area(p.ring),0)-area(r))<1e-6)
})
test('reviewed perpendicular school bays leave building outlines and traffic lanes clear',()=>{
 const accepted=parkedVehicles(data)
 for(const lot of schoolParking){
  const vehicles=accepted.filter(p=>p.lot===lot.id)
  assert.ok(vehicles.length>=2,[lot.id,vehicles.length])
  assert.ok(vehicles.length<=lot.bays.length)
  for(const p of vehicles)assert.ok(parkingFootprint(p.x,p.y,p.angle).every(pt=>pointIn(pt,lot.ring)))
 }
 assert.equal(schoolBayMarkings.length,schoolParking.reduce((a,p)=>a+p.bays.length,0))
})

test('Spektrum has two north and four south dormers with depth-registered roof faces',async()=>{
 const {spektrumRoofDetails}=await import('../src/school-buildings.js')
 const b=data.buildings.find(o=>o.id===113989461)
 const plan=[]
 const a={
  s:3,point:(x,y,h)=>[x,y-h],P:{shadow:'#171717',snow:'#ffffff',ink:'#000000'},t:0,
  zbuf:{face:(id,ps)=>{assert.equal(id,113989461);assert.ok(ps.every(v=>v.every(Number.isFinite)));plan.push(ps);return plan.length}},paint:(k,draw)=>{assert.ok(k>0);draw()},poly:()=>{},
 }
 const draw=spektrumRoofDetails(a,{...b,H:9.25,base:345,roofData:b.roof,pts:[]})
 assert.equal(typeof draw,'function')
 assert.equal(plan.length,6*7)
 draw()
})
