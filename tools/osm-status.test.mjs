import test from 'node:test'
import assert from 'node:assert/strict'
import {osmStatus} from '../src/osm-status.js'
test('OSM status distinguishes unavailable, cached, partial and available data',()=>{
 assert.equal(osmStatus({source:'unavailable'},{source:'unavailable'}).state,'no')
 assert.equal(osmStatus({source:'unavailable'},{source:'cache'}).state,'partial')
 assert.equal(osmStatus({source:'overpass'},{source:'loading'}).state,'partial')
 assert.equal(osmStatus({source:'local'},{source:'osm'}).state,'yes')
 assert.equal(osmStatus({source:'overpass'},{source:'osm'}).state,'yes')
})

test('published extract is supported and old source is partial',()=>{
 assert.equal(osmStatus({source:'local'},{source:'local'}).state,'yes')
 assert.equal(osmStatus({source:'local',datasetTime:'2000-01-01T00:00:00Z'},{source:'local'}).state,'partial')
})
