import test from 'node:test'
import assert from 'node:assert/strict'
import {datasetUrl} from '../src/map.js'
test('published datasets cannot share cache keys between releases',()=>{
 assert.equal(datasetUrl('city.json.gz','1.7.3'),'./data/1.7.3/city.json.gz')
 assert.equal(datasetUrl('city.json','1.7.3'),'./data/1.7.3/city.json')
 assert.notEqual(datasetUrl('city.json.gz','1.7.2'),datasetUrl('city.json.gz','1.7.3'))
 assert.equal(datasetUrl('traffic.json',null),'./data/traffic.json')
})
