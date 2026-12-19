import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {eventAt,decemberEvents} from '../src/square-december-events.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {pointIn} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
test('2026 Christmas events are restricted to Prague local dates and the intended windows',()=>{
 const at=t=>eventAt(Date.parse(t)/60000)?.key
 assert.equal(at('2026-12-20T10:59:00Z'),undefined)
 assert.equal(at('2026-12-20T11:00:00Z'),'zlata-nedele')
 assert.equal(at('2026-12-20T13:59:00Z'),'zlata-nedele')
 assert.equal(at('2026-12-20T14:00:00Z'),undefined)
 assert.equal(at('2026-12-24T11:00:00Z'),'stedrodenni-polevka')
 assert.equal(at('2026-12-24T12:00:00Z'),undefined)
 assert.equal(at('2027-12-24T11:30:00Z'),undefined)
})
test('holiday scenes place their animated furniture on paved public space and open distinct cards',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
 m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const clear=pedestrianClearance(m),search=makeSearch(m,d('search'))
 for(const e of decemberEvents){
  assert.equal(search.lookup(e.id,...e.focus,14)?.id,e.key)
  for(const {p:[x,y],w,d} of e.props)for(const u of [-w/2,0,w/2])for(const v of [-d/2,0,d/2]){
   const p=[x+u,y+.09*u+v]
   assert.ok(pointIn(p,m.square.square)&&!clear.inRoad(p)&&clear.safe(p,.38),JSON.stringify(p))
  }
 }
})
