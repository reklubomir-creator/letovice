import fs from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {cityData,pointIn} from '../src/geo.js'
import {townWestReview} from '../src/town-west-review.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {westStreetAuditRoofs} from '../src/west-street-audit.js'
const r=JSON.parse(fs.readFileSync('data/city.json')),c=cityData(r,JSON.parse(fs.readFileSync('data/square.json')))
test('Ten bounded western sections use real existing roads and do not alter any centreline',()=>{
 assert.equal(townWestReview.length,10)
 assert.equal(new Set(townWestReview.map(s=>s.name)).size,10)
 assert.ok(townWestReview.every(s=>streetPatchSections.includes(s)))
 for(const id of new Set(townWestReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),raw=r.lines.find(q=>q[0]===id);assert.ok(l&&raw,id)
  assert.deepEqual(l.pts.flat(),raw[4].map(v=>v/10))
 }
})
test('Western garden pools and hardstanding are decorative, not extra parking or invented routes',()=>{
 const s=townWestReview.flatMap(s=>s.surfaces)
 assert.equal(new Set(s.map(v=>v.id)).size,s.length)
 assert.equal(s.filter(q=>q.k==='swimming_pool').length,6)
 for(const q of s){assert.equal(c.zones.find(z=>z.id===q.id)?.noAutoParking,true);assert.ok(!r.lines.find(l=>l[0]===q.id))}
 const roofs=townWestReview.flatMap(s=>s.roofTones)
 assert.equal(new Set(roofs.map(([id])=>id)).size,roofs.length)
 for(const [id,tone] of roofs){assert.ok(c.buildings.find(b=>b.id===id));assert.equal(westStreetAuditRoofs.get(id),tone)}
})

 test('Creek garden crowns are outside mapped roofs and not on the creek centerline',()=>{
 const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
 const trees=townWestReview.at(-1).trees,stream=c.lines.find(q=>q.id===1489433934);assert.equal(trees.length,12);
 for(const [x,y,h] of trees){const p=[x,y];assert.ok(!c.buildings.some(b=>pointIn(p,b.rings[0])));assert.ok(stream.pts.slice(1).every((b,i)=>dist(p,stream.pts[i],b)>stream.w/2+h*.38));}
 })
