import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn,intersects} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
import {cemeteryLayout} from '../src/cemetery.js'
const data=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),{})
const zone=data.zones.find(z=>z.id===47198373)
test('Cemetery plots stay in the boundary and outside mapped buildings',()=>{
 const {plots}=cemeteryLayout(data,zone)
 const buildings=data.buildings.filter(b=>intersects(b.b,zone.b))
 assert.ok(plots.length)
 for(const plot of plots)for(const p of plot.corners){
  assert.ok(pointIn(p,zone.rings[0]))
  assert.ok(!buildings.some(b=>pointIn(p,b.rings[0])))
 }
})
test('Cemetery search and map selection agree and preserve the water tower',()=>{
 const {search,lookup}=makeSearch(data,{addresses:[],villages:[]})
 assert.equal(search('hrbitov')[0].id,'hrbitov')
 assert.equal(lookup(null,218,-310,5).id,'hrbitov')
 assert.equal(lookup(640382215,116,-349,5).id,'vez')
})
