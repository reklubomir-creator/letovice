import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {purkynovaYardInfill as infill,purkynovaYardSurfaces as yards} from '../src/purkynova-yards.js'
const j=n=>JSON.parse(read('data/'+n+'.json','utf8')),raw=j('city'),city=cityData(raw,j('square'))
const edges=r=>r.map((v,i)=>[v,r[(i+1)%r.length]])
const side=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const cross=([a,b],[c,d])=>side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0
const overlap=(a,b)=>a.some(p=>pointIn(p,b))||b.some(p=>pointIn(p,a))||edges(a).some(e=>edges(b).some(f=>cross(e,f)))
test('Eastern Purkyňova detail keeps the old footprints, yards, and all traffic routes separate',()=>{
 assert.equal(infill.length,6)
 assert.equal(yards.filter(q=>q.k==='paved').length,10)
 assert.equal(yards.filter(q=>q.k==='swimming_pool').length,3)
 for(const q of [...infill,...yards]){
  assert.ok(!city.lines.some(l=>l.id===q.id))
  assert.deepEqual((q.k?city.zones:city.buildings).find(b=>b.id===q.id)?.rings[0],q.ring)
  assert.ok(!city.buildings.some(b=>b.id!==q.id&&overlap(q.ring,b.rings[0])),String(q.id))
 }
 const road=city.lines.find(l=>l.id===26438564)
 assert.deepEqual(road.pts.flat(),raw.lines.find(l=>l[0]===road.id)[4].map(v=>v/10))
 for(const q of yards)assert.ok(!edges(q.ring).some(e=>road.pts.slice(1).some((b,i)=>cross(e,[road.pts[i],b]))),String(q.id))
})
