import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {compileSurfaces} from './area-surfaces.mjs'

const read=file=>JSON.parse(readFileSync(file,'utf8'))
const area='masarykovo-namesti'
const known=new Set([area])
const square=read('data/square.json')
const layers=read('data/geometry/surface-layers.json')
const manual=layers.manual.find(x=>x.id==='namesti-pesi')

test('a surveyed footprint cannot replace the protected square ring',()=>{
 const candidate={...manual,legacyRing:null,coordinates:[[16,49],[16.1,49],[16,49.1]]}
 const result=compileSurfaces({surveyed:[candidate],manual:[manual]},square,known).features
 assert.equal(result.length,1)
 assert.equal(result[0].properties.origin,'manual')
 assert.deepEqual(result[0].geometry.coordinates[0],[...square.square,square.square[0]])
})

test('incomplete area imports fail before publication',()=>{
 for(const bad of [{...manual,area:'unknown'},{...manual,source:''},{...manual,legacyRing:'missing'}]){
  assert.throws(()=>compileSurfaces({surveyed:[bad],manual:[]},square,known))
 }
 assert.throws(()=>compileSurfaces({surveyed:[],manual:[manual,manual]},square,known))
})
