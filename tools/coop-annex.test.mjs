import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {refuseShelters,refuseShelterRing} from '../src/estate-refuse-shelters.js'
import {coopAnnexRoof} from '../src/buildings.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=prepareCity(j('city'),j('square'));city.transport=transportDetails(city.lines,city.props,city.buildings,city.zones)
test('COOP refuse shelter is the real masonry arched building, not a fictional pedestrian destination',()=>{
 const o=refuseShelters.find(o=>o.id===-173457)
 assert.ok(o&&o.kind==='masonry-arch'&&o.open===-1&&o.length>12&&o.width>4)
 assert.ok(o.source.includes('G3wnjFZI5oj8iax9w-C3Qg'))
 const b=city.buildings.find(b=>b.id===o.id)
 assert.deepEqual(b.rings[0],refuseShelterRing(o))
 assert.equal(buildingEntrances([b],[490,190,565,255],.4).length,0)
})
test('the small shop has a continuous overhanging roof and only the documented entrance',()=>{
 const b=city.buildings.find(b=>b.id===273805440)
 assert.equal(coopAnnexRoof.length,4)
 assert.ok(b.rings[0].every(p=>pointIn(p,coopAnnexRoof)))
 const doors=buildingEntrances([b],[490,190,565,255],.4)
 assert.equal(doors.length,1)
 assert.ok(doors[0].id.startsWith('door:273805440:2:'))
})
