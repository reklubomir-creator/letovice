import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {dopazCanopy,dopazForecourt,dopazTruckYard} from '../src/prazska-front.js'
import {trebetinskaStreetTrees,trebetinskaStreetRoofs} from '../src/trebetinska-front.js'
import {bayBody,parkedVehicles} from '../src/vehicle-life.js'
const read=k=>JSON.parse(readFileSync(new URL('../data/'+k+'.json',import.meta.url)))
const city=cityData(read('city'),read('square'))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1]
 const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const fromLine=(p,l)=>Math.min(...l.pts.slice(1).map((b,i)=>gap(p,l.pts[i],b)))-l.w/2
const local=(p,lines,margin)=>lines.filter(l=>p[0]>=l.b[0]-margin&&p[1]>=l.b[1]-margin&&p[0]<=l.b[2]+margin&&p[1]<=l.b[3]+margin)
test('DOPAZ canopy clears the main road and the truck lot',()=>{
 const {center:[x,y],halfWidth:W,halfDepth:D,angle}=dopazCanopy
 const C=Math.cos(angle),S=Math.sin(angle)
 const yard=city.zones.find(z=>z.id===dopazTruckYard.id)
 for(const u of [-W,0,W])for(const v of [-D,0,D]){
  const p=[x+C*u-S*v,y+S*u+C*v]
  assert.ok(!pointIn(p,yard.rings[0]))
  assert.ok(local(p,city.lines,15).filter(l=>l.name==='Pražská'&&l.k!=='service').every(l=>fromLine(p,l)>2))
 }
})
test('DOPAZ perimeter parking keeps vehicles in the yard and out of its centre',()=>{
 const yard=city.zones.find(z=>z.id===dopazTruckYard.id)
 const v=parkedVehicles({...city,zones:[yard]}).filter(c=>c.lot===yard.id)
 assert.equal(v.filter(c=>c.heavy).length,8)
 assert.equal(v.filter(c=>c.depot).length,1)
 for(const c of v){
  const {dx,dy,half,width}=bayBody(c)
  for(const u of [-half,0,half])for(const w of [-width,0,width]){
   const p=[c.x+dx*u-dy*w,c.y+dy*u+dx*w]
   assert.ok(pointIn(p,yard.rings[0]))
   assert.ok(Math.hypot(p[0]+111,p[1]+1552)>11)
  }
 }
})
test('Třebětínská reviewed trees are in the verges, not the road or buildings',()=>{
 for(const [x,y,h] of trebetinskaStreetTrees){
  const p=[x,y]
  assert.ok(local(p,city.lines,15).filter(l=>l.name==='Třebětínská'||l.name==='Třebětínské náměstí').every(l=>fromLine(p,l)>.38*h),p.join(','))
  assert.ok(!local(p,city.buildings,2).some(b=>pointIn(p,b.rings[0])),p.join(','))
 }
})

test('Ortofoto corrections keep green islands and original building geometry',()=>{
 const surf=city.zones.find(z=>z.id===dopazForecourt.id)
 assert.equal(surf.k,'paved')
 assert.equal(surf.rings.length,3)
 for(const hole of surf.rings.slice(1))assert.ok(hole.every(p=>pointIn(p,surf.rings[0])))
 const originals=read('city').buildings
 for(const [id,tone] of trebetinskaStreetRoofs){
  assert.match(tone,/^#[a-f0-9]{6}$/)
  assert.deepEqual(city.buildings.find(o=>o.id===id).rings[0].flat().map(x=>Math.round(x*10)),originals.find(o=>o[0]===id)[3][0])
 }
})
