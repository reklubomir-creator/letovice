import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
import {register} from '../src/place-register.js'
import {parcelLockers,parcelLockerRegistry} from '../src/parcel-lockers.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=cityData(read('city'),read('square'))
const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('14 physical delivery sites, each cabinet selectable and searchable, PPL and DHL share one location',()=>{
 assert.equal(parcelLockers.length,15);assert.equal(parcelLockerRegistry.length,14)
 const idx=makeSearch(city,read('search'),[],register)
 assert.equal(idx.search('boxy').length,14)
 assert.equal(idx.search('výdejní boxy').length,14)
 assert.equal(idx.catalog.byId.has('closed-ppl-maxim'),false)
 const picks=new Set()
 for(const o of parcelLockers){
  const b=city.buildings.find(b=>b.id===o.id);assert.ok(b)
  const p=idx.lookup(o.id,b.x,b.y,17);assert.ok(p?.registry?.category==='Výdejní box')
  assert.ok(p.registry.ids.includes(o.id))
  assert.ok(p.registry.sources.location)
  assert.ok(!p.related)
  picks.add(p.id)
 }
 assert.equal(picks.size,14)
 assert.equal(idx.catalog.byBuilding.get(-173430)[0].id,idx.catalog.byBuilding.get(-173431)[0].id)
 assert.equal(idx.search('Zásilkovna').filter(p=>p.registry?.category==='Výdejní box').length,4)
})
test('new cabinets are actual obstacles separate from buildings, pedestrian routes and existing roads',()=>{
 const cars=parkedVehicles(city)
 for(const o of parcelLockers){
  const b=city.buildings.find(b=>b.id===o.id);assert.ok(b)
  assert.deepEqual(b.rings[0],o.ring)
  const near=city.buildings.filter(k=>k.id!==b.id&&k.b[0]<b.b[2]&&k.b[2]>b.b[0]&&k.b[1]<b.b[3]&&k.b[3]>b.b[1])
  assert.ok(near.every(k=>!b.rings[0].some(p=>pointIn(p,k.rings[0]))),o.label)
  for(const l of city.lines.filter(l=>['residential','service','primary','secondary','footway','cycleway','living_street','unclassified','tertiary'].includes(l.k)&&l.b[0]<b.b[2]+10&&l.b[2]>b.b[0]-10&&l.b[1]<b.b[3]+10&&l.b[3]>b.b[1]-10))
   for(const p of o.ring)assert.ok(Math.min(...l.pts.slice(1).map((q,j)=>dist(p,l.pts[j],q)))>l.w/2+.1, o.name+' '+l.id)
  for(const v of cars.filter(v=>Math.hypot(v.x-b.x,v.y-b.y)<8)){
   const r=parkingFootprint(v.x,v.y,v.angle)
   assert.ok(!r.some(p=>pointIn(p,o.ring))&&!o.ring.some(p=>pointIn(p,r)),o.label)
  }
 }
})

test('box shortcut is second from right, replaces only the reservoir shortcut and keeps reservoir searchable',()=>{
 const html=fs.readFileSync('src/index.html','utf8'),nav=html.match(/<nav id="shortcuts"[\s\S]*?<\/nav>/)[0]
 const buttons=[...nav.matchAll(/<button[^>]*>(.*?)<\/button>/g)]
 assert.equal(buttons.length,6)
 assert.ok(buttons.at(-2)[0].includes('id="lockersToggle"')&&buttons.at(-2)[1].endsWith('Boxy'))
 assert.ok(buttons.at(-1)[0].includes('id="adventToggle"'))
 assert.ok(!nav.includes('data-place="prehrada"'))
 assert.equal(makeSearch(city,read('search'),[],register).search('přehrada')[0].id,'prehrada')
 const app=fs.readFileSync('src/app.js','utf8')
 assert.ok(app.includes("open('lockers','Výdejní boxy'")&&app.includes("const lockers=index.search('boxy')"))
 const z=parcelLockers.find(o=>o.id===-173454),g=parcelLockers.find(o=>o.id===-173455)
 assert.ok([...z.ring,...g.ring].every(p=>p[1]<228),'both cabinets are north of the shop entrance')
})
