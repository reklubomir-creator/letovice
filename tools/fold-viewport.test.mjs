import test from 'node:test'
import assert from 'node:assert/strict'
import {foldDirection} from '../src/fold-viewport.js'

const narrow={w:390,h:844},wide={w:744,h:844}
test('a substantial touch viewport change preserves its unfolding/closing direction',()=>{
 assert.equal(foldDirection(narrow,wide,true,true),'open')
 assert.equal(foldDirection(wide,narrow,true,true),'close')
 assert.equal(foldDirection({w:420,h:890},{w:690,h:795},true,true),'open')
})
test('browser bars, desktop resize, ordinary rotation and reduced motion skip the effect',()=>{
 for(const next of [{w:390,h:748},{w:450,h:844},{w:844,h:390},{w:480,h:480}])
  assert.equal(foldDirection(narrow,next,true,true),null)
 assert.equal(foldDirection(narrow,wide,false,true),null)
 assert.equal(foldDirection(narrow,wide,true,false),null)
 assert.equal(foldDirection({w:0,h:0},wide,true,true),null)
})
