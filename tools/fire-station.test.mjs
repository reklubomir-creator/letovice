import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {pointIn} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {fireGardenTrees,florian} from '../src/fire-station.js'
import {byId,makeSearch} from '../src/places.js'

const data=name=>JSON.parse(read('data/'+name+'.json'))
test('Florian has a searchable independent sculpture on the forecourt lawn',()=>{
 const m=prepareCity(data('city'),data('square'))
 const search=makeSearch(m,data('search'))
 assert.equal(search.search('socha sv. florian')[0].id,'svaty-florian')
 assert.equal(search.lookup(florian.id,...florian.position,13).id,'svaty-florian')
 assert.notEqual(florian.id,byId.hasici.ids[0])
 assert.ok(pointIn(florian.position,[[127.6,127.2],[138.6,130.4],[141.4,130.6],[140.2,134.8],[123,138],[121.1,136.6],[124,126.2]]))
})
test('actual station greenery keeps sidewalk and driveway clear',()=>{
 const m=prepareCity(data('city'),data('square')),t=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const clear=furnitureClearance(m.lines,t.crossings,m.buildings,m.zones,t.lamps)
 for(const [x,y,h,pine] of fireGardenTrees)assert.ok(clear.tree([x,y],h*(pine?.26:.38)),x+','+y)
})
