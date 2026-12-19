import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {photoSquareStar,paintPhotoMotif,elektroComets,elektro} from '../src/photo-holiday-lights.js'
import {byId} from '../src/places.js'
const city=()=>{const d=n=>JSON.parse(read('data/'+n+'.json'));return prepareCity(d('city'),d('square'))}
test('only three photographed west-side poles on Cesko­bratrska get comets and cafe and elektro keep separate cards',()=>{
 const m=city()
 const details=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const comets=details.lamps.filter(l=>l.source==='elektro-comet')
 assert.deepEqual(comets.map(l=>l.p),elektroComets)
 assert.ok(comets.every(l=>l.id===36932431&&l.p[0]<61))
 const stars=details.lamps.filter(photoSquareStar)
 assert.ok(stars.length>=4&&stars.every(l=>l.id===69728072))
 assert.ok(!details.garlands.some(g=>g.some(([x,y])=>stars.some(l=>l.p[0]===x&&l.p[1]===y))))
 assert.equal(byId['ak-elektro'].ids[0],elektro.id)
 assert.notEqual(byId['cafe-kk'].ids[0],elektro.id)
})

test('every square star is attached to the carriageway side, including at the bends',()=>{
 const m=city(),details=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const road=m.lines.find(l=>l.id===69728072)
 const distance=([x,y])=>Math.min(...road.pts.slice(1).map(([bx,by],i)=>{
  const [ax,ay]=road.pts[i],dx=bx-ax,dy=by-ay
  const f=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)))
  return Math.hypot(ax+f*dx-x,ay+f*dy-y)
 }))
 const stars=details.lamps.filter(photoSquareStar)
 assert.equal(stars.length,5)
 assert.ok(stars.some(l=>Math.abs(l.towardRoad[0])>.1),'must follow the road bend')
 for(const {p,towardRoad} of stars){
  assert.ok(Math.abs(Math.hypot(...towardRoad)-1)<1e-8)
  const lines=[],lights=[]
  paintPhotoMotif({point:(x,y)=>[x,y],s:2,t:1,P:{ink:'#000'},visible:()=>true,line:pts=>lines.push(pts),glow:(x,y)=>lights.push([x,y])},p,'star',towardRoad)
  assert.deepEqual(lines[0][0],p)
  assert.ok(distance(lines[0][1])<distance(p))
  assert.ok(Math.abs(distance(p)-distance(lights[0])-1.04)<.001)
 }
})
