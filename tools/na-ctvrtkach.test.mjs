import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {ctvrtkyWalk,ctvrtkySheds,ctvrtkySurfaces,ctvrtkyBlock,ctvrtkyBlockRoof,ctvrtkyRowSpecs,ctvrtkyWestVerge} from '../src/na-ctvrtkach.js'
import {trebetinskaSchoolWalk} from '../src/trebetinska-school-link.js'
const j=n=>JSON.parse(read('data/'+n+'.json','utf8')),raw=j('city'),city=cityData(raw,j('square'))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const sample=r=>r.slice(1).flatMap((q,i)=>{
 const n=Math.max(1,Math.ceil(Math.hypot(q[0]-r[i][0],q[1]-r[i][1])))
 return Array.from({length:n+1},(_,k)=>r[i].map((x,j)=>x+(q[j]-x)*k/n))
})
const ringSamples=r=>sample([...r,r[0]])
test('Na čtvrtkách connects the illustrated walk and preserves all route geometry',()=>{
 const ids=[259324941,260971309,260971315,503949235]
 const roads=city.lines.filter(l=>ids.includes(l.id))
 assert.deepEqual(ctvrtkyWalk.pts[0],trebetinskaSchoolWalk.pts.at(-1))
 for(const l of roads)assert.deepEqual(l.pts.flat(),raw.lines.find(r=>r[0]===l.id)[4].map(v=>v/10))
 for(const pt of sample(ctvrtkyWalk.pts)){
  assert.ok(roads.every(l=>l.pts.slice(1).every((b,i)=>gap(pt,l.pts[i],b)>l.w/2+.83)),pt.join(','))
  assert.ok(!city.buildings.some(b=>pt[0]>=b.b[0]&&pt[0]<=b.b[2]&&pt[1]>=b.b[1]&&pt[1]<=b.b[3]&&pointIn(pt,b.rings[0])),pt.join(','))
 }
})
test('Na čtvrtkách keeps yards, observed parking and low sheds out of the route graph',()=>{
 for(const a of [...ctvrtkySurfaces,...ctvrtkySheds]){
  assert.ok(!city.lines.some(l=>l.id===a.id))
  const v=(a.k?city.zones:city.buildings).find(b=>b.id===a.id)
  assert.deepEqual(v?.rings[0],a.ring)
  if(a.k==='parking'){assert.ok(v.unmarked && v.noAutoParking);assert.equal(v.reviewedBays,undefined)}
  for(const p of ringSamples(a.ring))assert.ok(!city.buildings.some(b=>b.id!==a.id&&p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&pointIn(p,b.rings[0])),a.id+': '+p.join(','))
 }
})
test('Verified residential block and attached terraced homes keep footprints and retain two floors',()=>{
 const b=city.buildings.find(b=>b.id===ctvrtkyBlock.id),roof=ctvrtkyBlockRoof(b.roof)
 assert.equal(b.k,'residential')
 const edge=ctvrtkyBlock.front
 assert.ok(b.rings[0][edge][1]<b.y&&b.rings[0][edge+1][1]<b.y)
 assert.deepEqual(roof[1],b.roof[1])
 assert.ok(Math.max(...roof[0].filter((_,i)=>i%3===2))<Math.max(...b.roof[0].filter((_,i)=>i%3===2)))
 assert.ok(roof[0].every((v,i)=>i%3===2||v===b.roof[0][i]))
 for(const id of [b.id,...ctvrtkyRowSpecs.keys()])assert.equal(special.get(id)[2],2)
})
test('The surveyed western cul-de-sac retains the existing walkway end and isolated private yards',()=>{
 const way=city.lines.find(l=>l.id===260971315)
 assert.deepEqual(way.pts.flat(),raw.lines.find(r=>r[0]===way.id)[4].map(v=>v/10))
 assert.deepEqual(ctvrtkyWalk.pts.at(-1),[871.94,-1377.03])
 for(const p of sample(ctvrtkyWestVerge.pts))assert.ok(way.pts.slice(1).every((b,i)=>gap(p,way.pts[i],b)>way.w/2+ctvrtkyWestVerge.width/2+.24),p.join(","))
 for(const id of [394959660,394959555,394959559,394959566]){
  assert.ok(city.buildings.some(b=>b.id===id))
  assert.equal(ctvrtkyRowSpecs.get(id)[2],2)
 }
 assert.equal(ctvrtkyRowSpecs.get(394959660)[1],'#eae5da')
 for(const id of [-170589,-170590]){
  const pool=city.zones.find(z=>z.id===id)
  assert.equal(pool.k,'swimming_pool')
  assert.ok(pool.noAutoParking)
  assert.ok(Math.max(...pool.rings[0].map(p=>p[1]))<-1417)
 }
 for(const id of [-170580,-170581,-170582,-170583]){
  const yard=ctvrtkySurfaces.find(s=>s.id===id)
  assert.equal(yard.k,'paved')
  assert.ok(ringSamples(yard.ring).every(p=>way.pts.slice(1).every((b,i)=>gap(p,way.pts[i],b)>way.w/2)),String(id))
 }
})
