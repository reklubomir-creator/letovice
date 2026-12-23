import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {chimneyGeometry,ceramicChimney} from '../src/ceramic-chimney.js'
import {mrazekWorks,mrazekStack,paintMrazekFront} from '../src/mrazek-works.js'
import {byId} from '../src/places.js'
import {special} from '../src/buildings.js'
import {westOfRailRoofs,westOfRailTrees} from '../src/west-of-rail.js'

const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=prepareCity(data('city'),data('square'))
const tr=transportDetails(city.lines,city.props,city.buildings,city.zones)
const westOfRail=([x,y])=>city.lines.filter(l=>l.k==='rail'&&l.b[1]<=y&&l.b[3]>=y)
 .some(l=>l.pts.some(([a,b],i)=>{
  if(i===0)return false
  const [u,v]=l.pts[i-1]
  return y>=Math.min(v,b)&&y<=Math.max(v,b)&&y>=-1400&&Math.abs(v-b)>.01&&u+(a-u)*(y-v)/(b-v)-x>8
 }))

test('west of rail greenery spans three areas with safe separation from streets, gates, buildings and mapped paths',()=>{
 const clear=furnitureClearance(city.lines,tr.crossings,city.buildings,city.zones,tr.lamps)
 const spans=new Set()
 for(const [x,y,h,pine] of westOfRailTrees){
  const p=[x,y],r=h*(pine?.26:.38)
  assert.ok(westOfRail(p),String(p))
  assert.ok(clear.tree(p,r),String(p))
  spans.add(y<0?0:y<425?1:2)
 }
 assert.equal(spans.size,3)
 assert.ok(westOfRailTrees.length>=25)
})
test('roof colour corrections preserve building geometry and earlier hand-painted facades',()=>{
 // These previously generic colors are now supplied by individually reviewed hall models.
 const movedToModels=[113988559,113989208,113989718,113989085,113989834]
 assert.ok(westOfRailRoofs.size+movedToModels.length>=55)
 for(const id of movedToModels){
  assert.ok(!westOfRailRoofs.has(id))
  assert.match(special.get(id)?.[1]??'',/^#[a-f0-9]{6}$/)
 }
 for(const [id,col] of westOfRailRoofs){
  const b=city.buildings.find(o=>o.id===id)
  assert.ok(b&&/^#[a-f0-9]{6}$/.test(col),id)
  assert.ok(!special.has(id),id)
 }
})
test('the public landmark is the historical ceramics factory, not the stork chimney',()=>{
 const b=city.buildings.find(o=>o.id===mrazekWorks.id)
 assert.ok(b&&pointIn(mrazekWorks.position,b.rings[0]))
 assert.ok(westOfRail(mrazekWorks.position))
 assert.ok(!pointIn(mrazekStack.position,b.rings[0]))
 assert.ok(westOfRail(mrazekStack.position))
 assert.equal(mrazekStack.height,30)
 assert.notEqual(mrazekStack.id,ceramicChimney.id)
 assert.ok(chimneyGeometry(mrazekStack).every(f=>f.points.every(p=>p.every(Number.isFinite))))
 assert.deepEqual(byId['mrazkova-keramicka'].ids,[mrazekWorks.id,mrazekStack.id])
 const strokes=[]
 const scene={s:4,box(){},line:p=>strokes.push(p),poly(){},ellipse(){},P:{shadow:'#171717'},c:{}}
 assert.equal(paintMrazekFront(scene,{j:3},74,34,.13),true)
 assert.equal(strokes.length,0)
 assert.ok(paintMrazekFront(scene,{j:4},74,34,.13)&&strokes.length>=20)
})
