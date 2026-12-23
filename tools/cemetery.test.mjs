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
test('Reviewed burial bands leave the large eastern lawn free and do not invent grave records',()=>{
 const {plots,trees}=cemeteryLayout(data,zone)
 const uv=([x,y])=>[.9154*(x-116.1)-.4026*(y+331),.4026*(x-116.1)+.9154*(y+331)]
 assert.ok(plots.length>450&&plots.length<1100)
 assert.ok(plots.every(p=>{const [u,v]=uv(p.p);return !(u>126&&v<42)}))
 assert.ok(plots.every(p=>!('name'in p)&&!('id'in p)))
 assert.ok(trees.length>20&&trees.some(t=>t[3]===true))
})
test('Cemetery keeps the three wall runs and open gates, widens only surveyed walks',()=>{
 const link=data.lines.find(l=>l.id===-177001)
 assert.equal(link.k,'footway')
 assert.equal(link.w,2.5)
 assert.deepEqual(link.pts[0],[210.2,-248.9])
 assert.deepEqual(link.pts.at(-1),[248.8,-268])
 assert.ok(data.lines.find(l=>l.id===513092442).w>=3)
 assert.equal(data.lines.find(l=>l.id===513092447).k,'steps')
 assert.equal(data.lines.filter(l=>l.id<=-471983730&&l.id>=-471983732).length,3)
})
