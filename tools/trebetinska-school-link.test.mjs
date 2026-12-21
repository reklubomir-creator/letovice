import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {trebetinskaSchoolInfill as infill,trebetinskaSchoolYards as yards,trebetinskaSchoolWalk as walk,trebetinskaSchoolHedges as hedges} from '../src/trebetinska-school-link.js'
import {trebetinskaWestWalk} from '../src/trebetinska-west.js'
const j=n=>JSON.parse(read('data/'+n+'.json','utf8')),raw=j('city'),city=cityData(raw,j('square'))
const edges=r=>r.map((v,i)=>[v,r[(i+1)%r.length]])
const side=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const cross=([a,b],[c,d])=>side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0
const overlap=(a,b)=>a.some(p=>pointIn(p,b))||b.some(p=>pointIn(p,a))||edges(a).some(e=>edges(b).some(f=>cross(e,f)))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const sample=r=>r.slice(1).flatMap((q,i)=>{
 const n=Math.max(1,Math.ceil(Math.hypot(q[0]-r[i][0],q[1]-r[i][1])))
 return Array.from({length:n+1},(_,k)=>r[i].map((x,j)=>x+(q[j]-x)*k/n))
})
test('Třebětínská frontage adds visible fabric without changing road geometry or public access',()=>{
 const roads=city.lines.filter(l=>[259324941,260971288,260971309,260971315,503949234,503949235,503949236,763309454].includes(l.id))
 for(const road of roads)assert.deepEqual(road.pts.flat(),raw.lines.find(l=>l[0]===road.id)[4].map(v=>v/10))
 assert.deepEqual(walk.pts[0],trebetinskaWestWalk.pts.at(-1))
 assert.ok(walk.pts.at(-1)[1]<-1360&&walk.pts.at(-1)[0]<904)
 assert.ok(!city.lines.some(l=>l.pts===walk.pts))
 for(const p of sample(walk.pts))assert.ok(roads.every(l=>l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2+.87)),p.join(','))
 for(const q of [...infill,...yards]){
  assert.ok(!city.lines.some(l=>l.id===q.id))
  assert.deepEqual((q.k?city.zones:city.buildings).find(b=>b.id===q.id)?.rings[0],q.ring)
  assert.ok(!city.buildings.some(b=>b.id!==q.id&&overlap(q.ring,b.rings[0])),String(q.id))
  assert.ok(roads.filter(l=>q.k==='paved'?l.id===259324941:true).every(l=>!edges(q.ring).some(e=>l.pts.slice(1).some((b,i)=>cross(e,[l.pts[i],b])))),String(q.id))
 }
 for(const h of hedges)assert.ok(sample(h.pts).every(p=>!yards.some(y=>pointIn(p,y.ring))&&walk.pts.slice(1).every((b,i)=>gap(p,walk.pts[i],b)>(h.width+walk.width)/2)))
})

test('Centreline suppression is exact and leaves the rest of the road unchanged', async()=>{
 const {trebetinskaSchoolCenterPaint}=await import('../src/trebetinska-school-link.js')
 const road=city.lines.find(l=>l.id===259324941)
 assert.deepEqual(trebetinskaSchoolCenterPaint(road),road.pts.slice(3))
 assert.equal(trebetinskaSchoolCenterPaint({...road,id:503949234}),null)
})
