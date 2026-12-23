import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {prazskaStredReview,streetPatchSections,reviewSurfaces} from '../src/trebetin-review.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {pennyReviewedBays,pennyReviewedParkingId,pennyTotem,drawPennyTotem} from '../src/prazska-stred-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')), raw=read('city'), c=cityData(raw,read('square'))
test('five central reviews have unique records and preserve surveyed routes',()=>{
 assert.equal(prazskaStredReview.length,5)
 assert.equal(new Set(prazskaStredReview.map(s=>s.name)).size,5)
 for(const section of prazskaStredReview){
  assert.ok(streetPatchSections.includes(section))
  for(const id of section.roadIds)assert.ok(c.lines.some(l=>l.id===id),id)
  for(const z of section.surfaces){
   assert.equal(reviewSurfaces.filter(q=>q.id===z.id).length,1)
   assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking,z.id)
  }
 }
})
test('Penny uses the observed perpendicular parking rows without replacing its grass islands',()=>{
 const lot=c.zones.find(z=>z.id===pennyReviewedParkingId)
 assert.deepEqual(lot.reviewedBays,pennyReviewedBays)
 assert.ok(pennyReviewedBays.length>=30)
 assert.ok(pennyReviewedBays.every(([x,y,a])=>[0,Math.PI/2].includes(a)&&pointIn([x,y],lot.rings[0])))
 for(const id of [1150661184,1150661185,1150661191])assert.equal(c.zones.find(z=>z.id===id).k,'grass')
 assert.ok(parkedVehicles(c).filter(v=>v.lot===pennyReviewedParkingId).length>=25)
 const cemetery=c.zones.find(z=>z.id===283440873)
 assert.ok(cemetery&&!cemetery.reviewedBays)
})
test('Penny roadside pylon stands in the observed grass strip away from movement',()=>{
 const {position:p,width,height,angle,panels}=pennyTotem
 assert.equal(panels.length,3)
 assert.deepEqual(panels.map(q=>q.label),['KiK','MASO','PENNY.'])
 assert.ok(height>7&&width>2)
 const ends=[-width/2-.16,width/2+.16].map(u=>[p[0]+u*Math.cos(angle),p[1]+u*Math.sin(angle)])
 const grass=c.zones.find(z=>z.id===1150661185)
 assert.ok(ends.every(q=>pointIn(q,grass.rings[0])))
 assert.ok(ends.every(q=>c.buildings.every(b=>!pointIn(q,b.rings[0]))))
 function distance(q,A,B){const x=B[0]-A[0],y=B[1]-A[1],t=Math.max(0,Math.min(1,((q[0]-A[0])*x+(q[1]-A[1])*y)/(x*x+y*y||1)));return Math.hypot(q[0]-A[0]-t*x,q[1]-A[1]-t*y)}
 assert.ok(ends.every(q=>c.lines.every(l=>l.pts.slice(1).every((B,i)=>distance(q,l.pts[i],B)>l.w/2+.25))))
 let count=0;const ink=[]
 drawPennyTotem({point:(x,y,z=0)=>[x,y-z],s:4,visible:()=>true,add:(d,f)=>f(),poly:()=>count++,cam:{height:()=>329},P:{shadow:'#566ca2'},t:0,paint:(k,f)=>f(),c:{save(){},restore(){},transform(){},fillText(s){ink.push(s)}}})
 assert.ok(count>15&&ink.includes('PENNY.'))
})
