import test from 'node:test'
import assert from 'node:assert/strict'
import {datasetUrl} from '../src/map.js'
test('restored map uses distinct dataset paths',()=>{
 assert.equal(datasetUrl('city.json.gz','1.7.5'),'./data/1.7.5/city.json.gz')
 assert.notEqual(datasetUrl('city.json.gz','1.7.3'),datasetUrl('city.json.gz','1.7.5'))
 assert.equal(datasetUrl('traffic.json',null),'./data/traffic.json')
})
