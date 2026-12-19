import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pointIn,wgs} from '../src/geo.js'
import {drawSchoolGround,schoolBears,schoolGardens,schoolPlaza} from '../src/school-grounds.js'
import {prepareCity} from '../src/topology.js'
import {palette} from '../src/palette.js'
import {makeSearch} from '../src/places.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
const owns=(p,b)=>pointIn(p,b.rings[0])&&!b.rings.slice(1).some(r=>pointIn(p,r))
test('confirmed school art stays in the planting bed and is searchable and pickable',()=>{
 const [lon,lat]=wgs(schoolBears.position)
 assert.ok(Math.abs(lat-49.54385855645566)<1e-8)
 assert.ok(Math.abs(lon-16.58199514094042)<1e-8)
 assert.ok(pointIn(schoolBears.position,schoolPlaza.bed))
 assert.ok(!city.buildings.some(b=>owns(schoolBears.position,b)))
 const index=makeSearch(city,read('search'))
 assert.equal(index.search('Medvědi')[0]?.id,'medvedi-zs')
 assert.equal(index.lookup(schoolBears.id,...schoolBears.position,15)?.id,'medvedi-zs')
})
test('school garden scenery is restricted to confirmed grounds and outside the school buildings',()=>{
 const ids=schoolGardens.map(x=>x.id)
 assert.deepEqual(ids.filter(id=>id.startsWith('ms-')),['ms-tyrsova','ms-komenskeho','ms-capkova','ms-trebetinska'])
 for(const site of schoolGardens)for(const [type,x,y] of site.pieces){
  assert.ok(pointIn([x,y],site.outline),site.id+' '+type)
  assert.ok(!city.buildings.some(b=>owns([x,y],b)),site.id+' '+type)
 }
 assert.deepEqual(schoolGardens.find(x=>x.id==='stredni-zahrada').pieces,[])
})

test('school ground uses cold snow colours for every campus and court in day and night',()=>{
 for(const t of [0,.5,1]){
  const ground=new Map(),P=palette(t),a={s:2,t,P,point:(x,y)=>[x,y],visible:()=>true,line:()=>{},ellipse:()=>{},poly:(ring,c)=>ground.set(JSON.stringify(ring),c)}
  drawSchoolGround(a,city)
  const rings=[...schoolGardens.map(s=>s.outline),schoolPlaza.bed,...city.zones.filter(z=>[437497915,282549819].includes(z.id)).flatMap(z=>z.rings)]
  for(const ring of rings){
   const col=ground.get(JSON.stringify(ring))
   assert.ok(col,'school ground must be painted')
   const [r,g,b]=col.slice(1).match(/../g).map(h=>parseInt(h,16))
   assert.ok(b>=g&&b>=r-4,'cold snow tone: '+col)
  }
  assert.notEqual(ground.get(JSON.stringify(rings[5])),ground.get(JSON.stringify(rings.at(-1))),'the courts remain legible')
 }
})
