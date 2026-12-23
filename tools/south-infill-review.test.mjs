import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {southInfillReview} from '../src/south-infill-review.js'
import {southSolarQuads,southSheetQuads,paintSouthIndustrialRoof} from '../src/south-industrial-roof.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {westStreetSections} from '../src/west-street-audit.js'
const base=JSON.parse(fs.readFileSync('data/city.json')),city=cityData(base,JSON.parse(fs.readFileSync('data/square.json')))
const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('Ten distinct southern infill pockets use existing routes and no duplicate roof overrides',()=>{
 assert.equal(southInfillReview.length,10)
 assert.ok(southInfillReview.every(s=>streetPatchSections.includes(s)))
 const ids=southInfillReview.flatMap(s=>s.roofTones.map(x=>x[0]))
 assert.equal(ids.length,new Set(ids).size)
 const previous=new Set([...westStreetSections.slice(0,21),...streetPatchSections.filter(s=>!southInfillReview.includes(s))].flatMap(s=>s.roofTones.map(x=>x[0])))
 assert.ok(ids.every(id=>!previous.has(id)&&city.buildings.some(b=>b.id===id)))
 for(const id of southInfillReview.flatMap(s=>s.roadIds)){
  const r=city.lines.find(l=>l.id===id),old=base.lines.find(l=>l[0]===id);assert.ok(r&&old)
  assert.deepEqual(r.pts[0],old[4].slice(0,2).map(n=>n/10));assert.deepEqual(r.pts.at(-1),old[4].slice(-2).map(n=>n/10))
 }
})
test('Only non-parking surfaces are added; trees remain outside buildings and traffic',()=>{
 const roads=city.lines.filter(l=>['primary','secondary','tertiary','residential','service','unclassified','living_street'].includes(l.k))
 for(const s of southInfillReview){
  for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking,z.id)
  for(const p of s.trees){
   assert.ok(!city.buildings.some(b=>p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&pointIn(p,b.rings[0])),p)
   assert.ok(!roads.some(l=>p[0]>l.b[0]-12&&p[0]<l.b[2]+12&&p[1]>l.b[1]-12&&p[1]<l.b[3]+12&&l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+1.6)),p)
  }
 }
 const yard=southInfillReview[5].surfaces[0],stream=city.lines.find(l=>l.id===81931186)
 assert.ok(yard.ring.every(p=>stream.pts.slice(1).every((q,i)=>dist(p,stream.pts[i],q)>2)))
})
test('Orthophoto solar rows and sheet bands are rendered only on confirmed existing roofs',()=>{
 for(const [id,quads] of southSolarQuads){const b=city.buildings.find(o=>o.id===id);assert.ok(b);assert.ok(quads.every(q=>q.length===4&&q.every(p=>pointIn(p,b.rings[0]))),id)}
 for(const id of southSheetQuads.keys())assert.ok(city.buildings.some(b=>b.id===id))
 const calls=[];const roof=city.buildings.find(o=>o.id===113988656);const c={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){}};const a={c,point:(x,y,z)=>[x,y-z],s:3,t:0,P:{snow:'#ffffff',shadow:'#223344'},poly:(q,col)=>calls.push(q),line(){} }
 assert.equal(paintSouthIndustrialRoof(a,{...roof,H:4,base:329}),true);assert.ok(calls.length>=15)
 assert.equal(paintSouthIndustrialRoof(a,{id:0}),false)
})
