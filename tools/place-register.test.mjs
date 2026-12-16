import test from 'node:test'
import assert from 'node:assert/strict'
import {register} from '../src/place-register.js'
import {prepareOsmPlaces,safeWebsite} from '../src/osm-places.js'
import {wgs} from '../src/geo.js'
import {places} from '../src/places.js'
const empty={buildings:[]}
test('register survives an absent import and links historical place ids',()=>{
 const c=prepareOsmPlaces(empty,[],places,register)
 assert.equal(c.byId.get('osm-node-4318707189').id,'pivoteka')
 assert.equal(c.byId.get('pivoteka').sub,'Pražská 419/58')
 assert.equal(c.byId.get('letokruh').name.startsWith('Spektrum'),true)
 assert.ok(c.byBuilding.get(113989454).length>=3)
 assert.equal(new Set(register.map(p=>p.id)).size,register.length)
 for(const r of register){
  assert.ok(r.name&&r.address&&r.xy.every(Number.isFinite)&&r.history.length&&safeWebsite(r.sources.name))
  assert.ok(r.status==='confirmed'||!r.schedule)
 }
})
test('new extract cannot resurrect a closed branch or replace a reviewed name',()=>{
 const r=register.find(r=>r.id==='pivoteka'),a={id:r.osmId,coord:wgs([500,40]),tags:{name:'Legacy'}}
 const b={id:'osm-node-100',coord:wgs(r.xy),tags:{name:r.name}}
 for(const status of ['moved','closed']){
  const c=prepareOsmPlaces(empty,[a,b],places,[{...r,status}])
  assert.equal(c.byId.has(r.id),false)
  assert.equal(c.osm.length,0)
  assert.equal(c.businesses.removed,1)
 }
 assert.equal(prepareOsmPlaces(empty,[a,b],places,[r]).byId.get(a.id).name,r.name)
})
