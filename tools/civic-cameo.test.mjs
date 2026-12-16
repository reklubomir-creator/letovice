import test from 'node:test'
import assert from 'node:assert/strict'
import {civicLayout,civicProfiles} from '../src/civic-cameo.js'
import {routeSpeed} from '../src/osm-traffic.js'
import {pedestrianClearance,roomFor} from '../src/pedestrian-space.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {readFileSync} from 'node:fs'
test('route speed falls back if route is absent',()=>assert.equal(routeSpeed(undefined,0,18),18))
test('civic layout is clear of static obstacles and roads in the city',()=>{
 const data=prepareCity(JSON.parse(readFileSync('data/city.json')),JSON.parse(readFileSync('data/square.json')))
 data.transport=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const clear=pedestrianClearance(data),group=civicLayout(clear)
 assert.equal(group.length,3)
 for(const o of group){assert.ok(clear.safe(o.p,o.r));assert.ok(!clear.inRoad(o.p));assert.ok(roomFor(o.p,o.r,group.filter(p=>p!==o)))}
 assert.equal(civicProfiles.filter(p=>p.glasses).length,1)
 assert.deepEqual(civicLayout({safe:()=>false,inRoad:()=>false}),[])
})
