import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {photoSquareStar,elektroComets,elektro} from '../src/photo-holiday-lights.js'
import {byId} from '../src/places.js'
test('only three photographed west-side poles on Cesko­bratrska get comets and cafe and elektro keep separate cards',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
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
