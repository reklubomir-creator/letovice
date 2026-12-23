import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {eventAt,decemberEvents,decemberVisitors} from '../src/square-december-events.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {pointIn,squareAccessGap,squareAccessWidth} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
import {parkedVehicles,parkingOccupancy,christmasSoupParking} from '../src/vehicle-life.js'
test('2026 Christmas events are restricted to Prague local dates and the intended windows',()=>{
 const at=t=>eventAt(Date.parse(t)/60000)?.key
 assert.equal(at('2026-12-20T10:59:00Z'),undefined)
 assert.equal(at('2026-12-20T11:00:00Z'),'zlata-nedele')
 assert.equal(at('2026-12-20T13:59:00Z'),'zlata-nedele')
 assert.equal(at('2026-12-20T14:00:00Z'),undefined)
 assert.equal(at('2026-12-24T10:59:59Z'),undefined)
 assert.equal(at('2026-12-24T11:00:00Z'),'stedrodenni-polevka')
 assert.equal(at('2026-12-24T12:00:00Z'),'stedrodenni-polevka')
 assert.equal(at('2026-12-24T12:59:59Z'),'stedrodenni-polevka')
 assert.equal(at('2026-12-24T13:00:00Z'),undefined)
 assert.equal(at('2027-12-24T11:30:00Z'),undefined)
})
test('holiday scenes place their animated furniture on paved public space and open distinct cards',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
 m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const clear=pedestrianClearance(m),search=makeSearch(m,d('search'))
 for(const e of decemberEvents){
  assert.equal(search.lookup(e.id,...e.focus,14)?.id,e.key)
  for(const {p:[x,y],w,d,frontage} of e.props)for(const u of [-w/2,0,w/2])for(const v of [-d/2,0,d/2]){
   const p=[x+u,y+.09*u+v]
   assert.ok((pointIn(p,m.square.square)||frontage&&p[0]>=-40&&p[0]<=-9&&p[1]>12&&p[1]<20)&&!clear.inRoad(p)&&clear.safe(p,.38),JSON.stringify(p))
   assert.ok(!frontage||squareAccessGap(p)>squareAccessWidth/2+.38)
  }
 }
})

test('the 2025-inspired Christmas soup gathering is lively, deterministic and leaves the road and furnishings free',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
 m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const clear=pedestrianClearance(m),e=decemberEvents[1],people=decemberVisitors(e,clear)
 assert.equal(people.length,220)
 assert.equal(people,decemberVisitors(e,clear))
 for(const [i,p] of people.entries()){
  assert.ok(clear.safe(p,.52)&&!clear.inRoad(p)&&squareAccessGap(p)>=squareAccessWidth/2+.60)
  assert.ok(people.slice(0,i).every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=1.10))
  assert.ok(e.props.every(o=>Math.abs(p[0]-o.p[0])>=o.w/2+.63||Math.abs(p[1]-o.p[1]-.09*(p[0]-o.p[0]))>=o.d/2+.63))
 }
})

test('Christmas soup fills existing central public and retail parking only during the approved period',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square')),cars=parkedVehicles(m)
 const event=eventAt(Date.parse('2026-12-24T11:30:00Z')/60000),outside=eventAt(Date.parse('2026-12-24T13:00:00Z')/60000)
 const central=cars.filter(c=>christmasSoupParking(c,event))
 assert.ok(central.length>100)
 assert.ok(central.every(c=>parkingOccupancy(c,12,true,event)))
 assert.ok(central.some(c=>!parkingOccupancy(c,12,true,outside)))
 for(const c of cars.filter(c=>!christmasSoupParking(c,event)))assert.equal(parkingOccupancy(c,12,true,event),parkingOccupancy(c,12,true,outside))
})
