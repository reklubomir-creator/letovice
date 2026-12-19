import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {camera,intersects,pointIn} from '../src/geo.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {drawTyrsovaSouth,tyrsovaSouthPaving,tyrsovaSouthRoofs,tyrsovaSouthEdges} from '../src/tyrsova-south.js'

const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=prepareCity(data('city'),data('square'))
const tr=transportDetails(city.lines,city.props,city.buildings,city.zones)
const corridor=[-286,160,-140,424]
const distance=([x,y],a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(1,Math.max(0,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)
}
test('Tyršova southern pavement stays clear of driveways, streets, buildings and rail crossing',()=>{
 const ways=city.lines.filter(l=>['tertiary','secondary','residential','service','rail'].includes(l.k)&&intersects(corridor,l.b))
 const buildings=city.buildings.filter(b=>intersects(corridor,b.b))
 const gate=tr.crossings.find(c=>c.number==='P6815')
 assert.ok(gate)
 assert.equal(tyrsovaSouthPaving.length,8)
 for(const strip of tyrsovaSouthPaving){
  const {inner,outer}=tyrsovaSouthEdges(strip)
  for(const p of [...inner,...outer]){
   assert.ok(Math.hypot(p[0]-gate.x,p[1]-gate.y)>20)
   assert.ok(buildings.every(b=>!pointIn(p,b.rings[0])),JSON.stringify(p))
   for(const l of ways)for(let j=1;j<l.pts.length;j++)
    assert.ok(distance(p,l.pts[j-1],l.pts[j])>l.w/2+.03,l.id+': '+JSON.stringify(p))
  }
 }
})
test('Tyršova roof corrections refer to surveyed footprints, pavement renders in four headings',()=>{
 assert.ok([...tyrsovaSouthRoofs].every(([id,c])=>city.buildings.some(b=>b.id===id)&&/^#[0-9a-f]{6}$/.test(c)))
 for(let q=0;q<4;q++){
  const cam=camera(()=>329,q),shapes=[]
  drawTyrsovaSouth({s:4,bounds:corridor,P:{pave:'#d1d1d1',snow:'#ffffff',edge:'#8a8a8a',shade:'#b0b0b0'},point:(x,y)=>cam.proj(x,y),poly:r=>shapes.push(r),line(){}})
  assert.equal(shapes.length,8)
  for(const shape of shapes)assert.ok(shape.length>10&&shape.every(p=>p.every(Number.isFinite)))
 }
})
