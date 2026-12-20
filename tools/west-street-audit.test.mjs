import {naKopeckuInfill,naKopeckuSurfaces} from '../src/na-kopecku-infill.js'
import {naPozaruInfill,naPozaruSurfaces} from '../src/na-pozaru-infill.js'
import {ceskaServiceHall,ceskaFolerWorkshops,ceskaFerrokontHalls,ceskaFerrokontRooflights} from '../src/ceska-services.js'
import {special} from '../src/buildings.js'
import {ceskaKretinkaBridge,ceskaKretinkaParapet} from '../src/ceska-west-bridge.js'
import {rybnikyNativity} from '../src/rybniky-nativity.js'
import {dopazForecourt} from '../src/prazska-front.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn,geo} from '../src/geo.js'
import {westStreetSections,westStreetAuditRoofs,westStreetPaved,lesnaBend,podlesiShoulder,rybnikyJunction,rybnikyNorthMouth,ceskaFolerApron,ceskaFerrokontApron,ceskaDamYardApproach,kralovceStreet,kralovceGreenGarage,kralovceCycleSurface} from '../src/west-street-audit.js'
const read=k=>JSON.parse(readFileSync(new URL('../data/'+k+'.json',import.meta.url)))
const raw=read('city'), city=cityData(raw,read('square'))
const footprintIds=new Map(raw.buildings.map(b=>[b[0],b[3][0]]))
const buildings=new Map(city.buildings.map(b=>[b.id,b]))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1]
 const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const near=([x,y],b,r)=>x>b[0]-r&&x<b[2]+r&&y>b[1]-r&&y<b[3]+r
test('Ortofoto street roof overrides are individual and do not move footprints',()=>{
 assert.equal(westStreetAuditRoofs.size,westStreetSections.flatMap(s=>s.roofTones).length)
 for(const [id,tone] of westStreetAuditRoofs){
  assert.match(tone,/^#[a-f0-9]{6}$/)
  assert.deepEqual(buildings.get(id).rings[0].flat(),footprintIds.get(id).map(x=>x/10))
 }
})
for(const {key,trees} of westStreetSections)test(key+': reviewed trees stay away from roads and buildings',()=>{
 for(const [x,y,h] of trees){
  const p=[x,y]
  assert.ok(city.lines.filter(l=>near(p,l.b,14)).every(l=>Math.min(...l.pts.slice(1).map((b,i)=>gap(p,l.pts[i],b)))>l.w/2+h*.38),p.join(','))
  assert.ok(!city.buildings.some(b=>near(p,b.b,1)&&pointIn(p,b.rings[0])),p.join(','))
 }
})
test('The opposite-bank surface joins Lesná without adding a route or crossing the stream',()=>{
 const {id,ring}=westStreetPaved[0],water=city.lines.find(l=>l.id===1489433934)
 assert.ok(city.zones.some(z=>z.id===id&&z.k==='paved'))
 assert.ok(!city.lines.some(l=>l.id===id))
 for(const p of ring){
  assert.ok(Math.min(...water.pts.slice(1).map((b,i)=>gap(p,water.pts[i],b)))>water.w/2,p.join(','))
  assert.ok(!city.buildings.some(b=>near(p,b.b,1)&&pointIn(p,b.rings[0])),p.join(','))
 }
 const lesna=city.lines.find(l=>l.id===113989206)
 assert.ok(Math.min(...lesna.pts.slice(1).map((b,i)=>gap(ring[0],lesna.pts[i],b)))<lesna.w/2)
})

test('Lesná elbow widens existing asphalt without parks, alterations to road axes or blocked houses',()=>{
 const {id,ring}=lesnaBend,road=city.lines.find(l=>l.id===113989206)
 const z=city.zones.find(z=>z.id===id)
 assert.equal(z.k,'paved')
 assert.ok(!city.lines.some(l=>l.id===id))
 assert.ok(ring.some(p=>Math.min(...road.pts.slice(1).map((b,i)=>gap(p,road.pts[i],b)))<road.w/2))
 assert.ok(city.buildings.every(b=>ring.every(p=>!pointIn(p,b.rings[0]))&&b.rings[0].every(p=>!pointIn(p,ring))))
})

test('Podlesí shoulder joins the existing road and stays clear of buildings, river and rail',()=>{
 const {id,ring}=podlesiShoulder,road=city.lines.find(l=>l.id===147025592)
 assert.ok(city.zones.some(z=>z.id===id&&z.k==='paved'))
 assert.ok(!city.lines.some(l=>l.id===id))
 assert.ok(ring.some(p=>road.pts.slice(1).some((b,i)=>gap(p,road.pts[i],b)<road.w/2)))
 for(const p of ring){
  assert.ok(city.lines.filter(l=>near(p,l.b,14)&&['stream','river','rail'].includes(l.k)).every(l=>l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2)))
  assert.ok(!city.buildings.some(b=>near(p,b.b,1)&&pointIn(p,b.rings[0])))
 }
})

test('Rybníky fork keeps the nativity separate and does not add a new traffic link',()=>{
 const {id,ring}=rybnikyJunction
 const routes=city.lines.filter(l=>[361226863,431067547].includes(l.id))
 assert.equal(routes.length,2)
 assert.ok(routes.every(l=>ring.some(p=>l.pts.slice(1).some((b,i)=>gap(p,l.pts[i],b)<l.w/2))))
 assert.ok(!city.lines.some(l=>l.id===id))
 assert.ok(!pointIn(rybnikyNativity.p,ring))
 assert.notEqual(dopazForecourt.id,rybnikyNativity.id)
 assert.ok(city.buildings.every(b=>ring.every(p=>!pointIn(p,b.rings[0]))&&b.rings[0].every(p=>!pointIn(p,ring))))
})

test('Northern Rybníky taper meets Česká without a new route, parking or bridge edit',()=>{
 const {id,ring}=rybnikyNorthMouth
 const routes=city.lines.filter(l=>[361226863,503949242].includes(l.id))
 assert.equal(routes.length,2)
 assert.ok(routes.every(l=>ring.some(p=>l.pts.slice(1).some((b,i)=>gap(p,l.pts[i],b)<l.w/2))))
 assert.ok(city.zones.some(z=>z.id===id&&z.k==='paved'))
 assert.ok(!city.lines.some(l=>l.id===id))
 assert.ok(city.lines.filter(l=>l.bridge&&l.name==='Česká').every(l=>ring.every(p=>l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2))))
 assert.ok(city.buildings.every(b=>ring.every(p=>!pointIn(p,b.rings[0]))&&b.rings[0].every(p=>!pointIn(p,ring))))
})

test('Česká parapet stays on the northern shoulder of the original bridge',()=>{
 const l=city.lines.find(l=>l.id===ceskaKretinkaBridge.id)
 assert.equal(l.bridge,1)
 const ring=ceskaKretinkaParapet(l)
 const [x,y]=l.pts[0],[X,Y]=l.pts.at(-1)
 for(const p of ring){
  assert.ok((X-x)*(p[1]-y)-(Y-y)*(p[0]-x)<0)
  assert.ok(gap(p,[x,y],[X,Y])>l.w/2)
  assert.ok(gap(p,[x,y],[X,Y])<l.w/2+1)
 }
 assert.equal(ceskaKretinkaParapet({id:338711226,bridge:1}),null)
})

test('Technical Services correction is a low roof on its original street-side hall',()=>{
 const h=ceskaServiceHall,b=buildings.get(h.id)
 assert.deepEqual(special.get(h.id),[h.wallTone,h.roofTone,1,h.wall,h.kind])
 assert.deepEqual(b.rings[0].flat(),footprintIds.get(h.id).map(x=>x/10))
 assert.ok(b.roof.length&&b.roof[0].filter((_,i)=>i%3===2).every(z=>z*h.roofScale/10<1.6))
 assert.ok(!special.has(113989551),'adjacent dark-roofed building remains independent')
})

test('Foler workshop apron renders without a new route or parking and stays clear of building footprints',()=>{
 for(const [id,spec] of ceskaFolerWorkshops){
  assert.deepEqual(special.get(id),spec)
  assert.deepEqual(buildings.get(id).rings[0].flat(),footprintIds.get(id).map(v=>v/10))
  assert.equal(spec[2],1)
 }
 assert.notEqual(ceskaFolerWorkshops.get(113988503)[1],ceskaFolerWorkshops.get(113989374)[1])
 const {id,ring}=ceskaFolerApron
 assert.equal(city.zones.find(z=>z.id===id)?.k,'paved')
 assert.ok(!city.lines.some(l=>l.id===id))
 for(const [i,p] of ring.entries()){
  const q=ring[(i+1)%ring.length]
  for(let t=0;t<1;t+=.1){
   const a=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
   assert.ok(!city.buildings.some(b=>near(a,b.b,1)&&pointIn(a,b.rings[0])),a.join(','))
   assert.ok(city.lines.filter(l=>near(a,l.b,14)).every(l=>Math.min(...l.pts.slice(1).map((b,j)=>gap(a,l.pts[j],b)))>l.w/2),a.join(','))
  }
 }
})

test('Ferrokont low halls, rooflights and forecourt respect original footprints and street',()=>{
 for(const [id,spec] of ceskaFerrokontHalls){
  assert.deepEqual(special.get(id),spec)
  assert.deepEqual(buildings.get(id).rings[0].flat(),footprintIds.get(id).map(v=>v/10))
  assert.equal(spec[2],1)
 }
 const r=buildings.get(ceskaFerrokontRooflights.id).rings[0]
 assert.equal(ceskaFerrokontRooflights.rings.length,2)
 assert.ok(ceskaFerrokontRooflights.rings.every(s=>s.every(p=>pointIn(p,r))))
 const {id,ring}=ceskaFerrokontApron
 assert.equal(city.zones.find(z=>z.id===id)?.k,'paved')
 assert.ok(!city.lines.some(l=>l.id===id))
 for(const [i,p] of ring.entries())for(let t=0;t<1;t+=.1){
  const q=ring[(i+1)%ring.length], a=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
  assert.ok(!city.buildings.some(b=>near(a,b.b,1)&&pointIn(a,b.rings[0])),a.join(','))
  assert.ok(city.lines.filter(l=>near(a,l.b,14)).every(l=>Math.min(...l.pts.slice(1).map((b,j)=>gap(a,l.pts[j],b)))>l.w/2),a.join(','))
 }
})

test('Below-dam yard surface stays outside mapped roads and does not create access',()=>{
 const {id,ring}=ceskaDamYardApproach
 assert.equal(city.zones.find(z=>z.id===id)?.k,'paved')
 assert.ok(!city.lines.some(l=>l.id===id))
 for(const [i,p] of ring.entries())for(let t=0;t<1;t+=.1){
  const q=ring[(i+1)%ring.length], a=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
  assert.ok(!city.buildings.some(b=>near(a,b.b,1)&&pointIn(a,b.rings[0])),a.join(','))
  assert.ok(city.lines.filter(l=>near(a,l.b,14)).every(l=>Math.min(...l.pts.slice(1).map((b,j)=>gap(a,l.pts[j],b)))>l.w/2),a.join(','))
 }
})

test('U Královce keeps the existing flat garage and clears the playground',()=>{
 const g=raw.buildings.find(o=>o[0]===kralovceGreenGarage.id)
 assert.equal(g[1],'garage')
 assert.deepEqual(g[4],[])
 assert.deepEqual(buildings.get(g[0]).rings[0].flat(),g[3][0].map(v=>v/10))
 assert.notEqual(kralovceGreenGarage.roofTone,kralovceGreenGarage.coping)
 const ring=buildings.get(g[0]).rings[0], e=kralovceGreenGarage.frontEdge
 assert.deepEqual([ring[e],ring[(e+1)%ring.length]],g[3][0].slice(e*2,e*2+4).reduce((p,x,i)=>{if(i%2)p.at(-1).push(x/10);else p.push([x/10]);return p},[]))
 assert.ok(Math.min(ring[e][0],ring[(e+1)%ring.length][0])>Math.max(ring[0][0],ring[1][0]))
 assert.ok(kralovceGreenGarage.doorStart>0&&kralovceGreenGarage.doorEnd<1)
 assert.match(kralovceGreenGarage.source,/3rStQZFLB_X_o1nWiAi_BQ/)
 const [px,py]=geo([16.56914,49.54361])
 assert.ok(kralovceStreet.trees.every(([x,y])=>Math.hypot(x-px,y-py)>25))
})

test('Northern U Královce only recolors the existing signed-off cycleway reach',()=>{
 const path=city.lines.find(l=>l.id===kralovceCycleSurface.id)
 const street=city.lines.find(l=>l.id===113989568)
 assert.equal(path.k,'cycleway')
 assert.equal(path.w,2.5)
 assert.deepEqual(path.pts[0],street.pts[0])
 assert.deepEqual(path.pts.flat(),raw.lines.find(l=>l[0]===path.id)[4].map(v=>v/10))
 assert.ok(kralovceCycleSurface.length>=90&&kralovceCycleSurface.length<path.len/3)
 assert.ok(!city.zones.some(z=>z.id===path.id))
})


test('Na Požáru adds distinct outbuildings and a private yard surface without changing traffic',()=>{
 const old=city.buildings.filter(b=>!naPozaruInfill.some(m=>m.id===b.id))
 const edges=r=>r.map((p,i)=>[p,r[(i+1)%r.length]])
 const side=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 const crossing=([a,b],[c,d])=>side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0
 const overlap=(a,b)=>a.some(p=>pointIn(p,b))||b.some(p=>pointIn(p,a))||edges(a).some(edge=>edges(b).some(other=>crossing(edge,other)))
 const road=city.lines.find(l=>l.id===356585022)
 const toRoad=p=>Math.min(...road.pts.slice(1).map((b,i)=>gap(p,road.pts[i],b)))
 const [drive,patio,pool]=naPozaruSurfaces
 for(const {id,ring} of naPozaruInfill){
  const b=buildings.get(id)
  assert.deepEqual(b.rings[0],ring)
  assert.ok(b.roof.length&&b.l===1)
  assert.ok(!old.some(b=>overlap(ring,b.rings[0])),String(id))
  assert.ok(ring.every(p=>city.lines.filter(l=>near(p,l.b,14)).every(l=>l.pts.slice(1).every((b,i)=>gap(p,l.pts[i],b)>l.w/2))),String(id))
 }
 for(const {id,k,ring} of naPozaruSurfaces){
  assert.equal(city.zones.find(z=>z.id===id).k,k)
  assert.ok(!city.lines.some(l=>l.id===id))
  assert.ok(!city.buildings.some(b=>overlap(ring,b.rings[0])),String(id))
 }
 assert.ok(Math.min(...drive.ring.map(toRoad))<road.w/2+1.6)
 assert.ok(drive.ring.every(p=>toRoad(p)>1.8))
 assert.ok(pool.ring.every(p=>pointIn(p,patio.ring)))
})


test('Na Kopečku renders a private apron and pool without adding a route or parking',()=>{
 const road=city.lines.find(l=>l.id===36932456)
 const offset=p=>Math.min(...road.pts.slice(1).map((b,i)=>gap(p,road.pts[i],b)))
 const [apron,pool]=naKopeckuSurfaces
 assert.ok(apron.ring.every(p=>offset(p)>1.4))
 assert.ok(Math.min(...apron.ring.map(offset))<road.w/2+1.6)
 for(const {id,k,ring} of naKopeckuSurfaces){
  assert.equal(city.zones.find(z=>z.id===id).k,k)
  assert.ok(!city.lines.some(l=>l.id===id))
  assert.ok(city.buildings.every(b=>ring.every(p=>!pointIn(p,b.rings[0]))&&b.rings[0].every(p=>!pointIn(p,ring))))
 }
 for(const {id,ring} of naKopeckuInfill){
  assert.deepEqual(buildings.get(id).rings[0],ring)
  assert.ok(ring.every(p=>offset(p)>road.w/2))
  assert.ok(city.buildings.filter(b=>b.id!==id).every(b=>ring.every(p=>!pointIn(p,b.rings[0]))&&b.rings[0].every(p=>!pointIn(p,ring))))
 }
 assert.ok(pool.ring.every(p=>offset(p)>10))
 const middle=naKopeckuSurfaces.slice(2)
 assert.equal(middle.length,3)
 for(const access of middle.slice(0,2)){
  assert.ok(access.ring.every(p=>offset(p)>1.3),String(access.id))
  assert.ok(Math.min(...access.ring.map(offset))<road.w/2+1.6,String(access.id))
 }
 assert.ok(middle[2].ring.every(p=>offset(p)>15))

})
