import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {purkynovaHedges,purkynovaPlanting} from '../src/purkynova-gardens.js'
import {purkynovaYardSurfaces} from '../src/purkynova-yards.js'
import {purkynovaEastWalk} from '../src/purkynova-west.js'
const j=n=>JSON.parse(read('data/'+n+'.json','utf8')),city=cityData(j('city'),j('square'))
const sample=r=>r.slice(1).flatMap((q,i)=>{
 const n=Math.max(1,Math.ceil(Math.hypot(q[0]-r[i][0],q[1]-r[i][1])))
 return Array.from({length:n+1},(_,k)=>r[i].map((x,j)=>x+(q[j]-x)*k/n))
})
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1]
 const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const inYard=p=>purkynovaYardSurfaces.some(y=>pointIn(p,y.ring))
const inBuilding=p=>city.buildings.some(b=>pointIn(p,b.rings[0]))
test('Purkyňova vegetation stays off the paved areas and does not change streets or access',()=>{
 const roads=city.lines.filter(l=>[26438564,47198369,260971344,503949234].includes(l.id))
 assert.equal(purkynovaHedges.length,10)
 for(const [i,h] of purkynovaHedges.entries())for(const p of sample(h.pts)){
  assert.ok(!inBuilding(p)&&!inYard(p),String(i))
  for(const l of [...roads,{pts:purkynovaEastWalk.pts,w:purkynovaEastWalk.width}])
   assert.ok(l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2+h.width/2),String(i))
 }
 for(const [i,g] of purkynovaPlanting.entries())for(const p of sample([...g.ring,g.ring[0]]))
  assert.ok(!inBuilding(p)&&!inYard(p),String(i))
})
