import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {tylexOverpass,tylexPoint,tylexPierRings} from '../src/tylex-overpass.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=cityData(read('city'),read('square'))
const dist=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)}
test('Tylex enclosed crossing joins factory walls above Brněnská, without obstructing the road',()=>{
 const road=city.lines.find(l=>l.id===27453972),d=p=>Math.min(...road.pts.slice(1).map((b,i)=>dist(p,road.pts[i],b)))
 assert.ok(Array.from({length:401},(_,i)=>tylexPoint(i/400)).some(p=>d(p)<.12))
 assert.ok(tylexOverpass.underside>=4.5)
 assert.ok(tylexOverpass.top-tylexOverpass.underside>2)
 for(const ring of tylexPierRings)for(const p of ring)assert.ok(d(p)>road.w/2+.5)
 for(const [t,id] of [[0,113989573],[1,113988656]]){
  const b=city.buildings.find(o=>o.id===id)
  const p=tylexPoint(t)
  assert.ok(pointIn(p,b.rings[0])||b.rings[0].some((a,i)=>dist(p,a,b.rings[0][(i+1)%b.rings[0].length])<1.5))
 }
})
