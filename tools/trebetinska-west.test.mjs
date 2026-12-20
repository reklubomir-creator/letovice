import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {trebetinskaWestInfill as infill,trebetinskaWestYards as yards,trebetinskaWestWalk as walk,trebetinskaWestHedges as hedges} from '../src/trebetinska-west.js'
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
 const road=city.lines.find(l=>l.id===503949234),roads=city.lines.filter(l=>[26438564,47198369,259324941,503949234,763309454].includes(l.id))
 assert.deepEqual(road.pts.flat(),raw.lines.find(l=>l[0]===road.id)[4].map(v=>v/10))
 assert.ok(walk.pts[0][0]>road.pts[0][0]&&walk.pts.at(-1)[0]<road.pts.at(-1)[0])
 assert.ok(sample(walk.pts).every(p=>roads.every(l=>l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2+.18))))
 for(const q of [...infill,...yards]){
  assert.ok(!city.lines.some(l=>l.id===q.id))
  assert.deepEqual((q.k?city.zones:city.buildings).find(b=>b.id===q.id)?.rings[0],q.ring)
  assert.ok(!city.buildings.some(b=>b.id!==q.id&&overlap(q.ring,b.rings[0])),String(q.id))
  assert.ok(roads.every(l=>!edges(q.ring).some(e=>l.pts.slice(1).some((b,i)=>cross(e,[l.pts[i],b])))),String(q.id))
 }
 for(const h of hedges)assert.ok(sample(h.pts).every(p=>!yards.some(y=>pointIn(p,y.ring))&&walk.pts.slice(1).every((b,i)=>gap(p,walk.pts[i],b)>(h.width+walk.width)/2)))
})
