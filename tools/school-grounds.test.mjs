import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pointIn,wgs} from '../src/geo.js'
import {schoolBears,schoolGardens,schoolPlaza} from '../src/school-grounds.js'
import {prepareCity} from '../src/topology.js'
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
