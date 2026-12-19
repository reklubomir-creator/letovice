import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {camera,intersects,pointIn} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {tyrsovaTrees} from '../src/tyrsova-trees.js'
import {afkClub,paintAfkFacade,afkApron} from '../src/afk-front.js'
import {drawTyrsovaSouth,tyrsovaSouthPaving,tyrsovaSouthRoofs,tyrsovaSouthEdges} from '../src/tyrsova-south.js'

const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=prepareCity(data('city'),data('square'))
const tr=transportDetails(city.lines,city.props,city.buildings,city.zones)
const corridor=[-286,160,-140,424]
const northEnd=[[-159.55,164.85],[-150.37,164.85]]
const distance=([x,y],a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(1,Math.max(0,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)
}
test('Tyršova continuous sidewalks clear the traffic lane, footprints and crossing gates',()=>{
 const flushDriveways=new Set([1454405232,708031878,708031879])
 const ways=city.lines.filter(l=>['tertiary','secondary','residential','service','rail'].includes(l.k)&&!flushDriveways.has(l.id)&&intersects(corridor,l.b))
 const buildings=city.buildings.filter(b=>intersects(corridor,b.b))
 const gate=tr.crossings.find(c=>c.number==='P6815')
 assert.ok(gate)
 assert.equal(tyrsovaSouthPaving.length,2)
 assert.deepEqual(tyrsovaSouthPaving.map(s=>s.pts[0]),northEnd)
 assert.ok(tyrsovaSouthPaving[0].pts.at(-1)[1]>410)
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
  assert.equal(shapes.length,2)
  for(const shape of shapes)assert.ok(shape.length>10&&shape.every(p=>p.every(Number.isFinite)))
 }
})

test('AFK northwest street facade shows the documented name and leaves the street outside the facade',()=>{
 const b=city.buildings.find(o=>o.id===afkClub.id)
 assert.ok(b)
 const p=b.rings[0][afkClub.front],q=b.rings[0][(afkClub.front+1)%b.rings[0].length]
 assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])>=22)
 const scene={s:4,box(){},line(){},poly(){},ellipse(){},P:{shadow:'#171717'},c:{fillText:label=>labels.push(label)}}
 const labels=[]
 paintAfkFacade(scene,{j:1},92,22,.12)
 assert.deepEqual(labels,[])
 paintAfkFacade(scene,{j:afkClub.front},92,22,.12)
 assert.deepEqual(labels,['AFK LETOVICE'])
 assert.ok(afkApron.every(p=>p.every(Number.isFinite)))
})

test('reviewed Tyršova trees leave the pavement, bright lamp sites and rail gates clear',()=>{
 const clear=furnitureClearance(city.lines,tr.crossings,city.buildings,city.zones,tr.lamps)
 for(const [x,y,h,pine] of tyrsovaTrees){
  const p=[x,y],r=h*(pine?.26:.38)
  assert.ok(clear.tree(p,r),String(p))
  for(const strip of tyrsovaSouthPaving)for(let j=1;j<strip.pts.length;j++)
   assert.ok(distance(p,strip.pts[j-1],strip.pts[j])>strip.w/2+r)
 }
})
