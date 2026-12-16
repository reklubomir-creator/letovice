import test from 'node:test'
import assert from 'node:assert/strict'
import {depthTiles,clearDepthTiles} from '../src/depth.js'
test('tile fast path is conservative, including partial tiles and bottom edge',()=>{
 const w=19,h=21,d=new Float32Array(w*h).fill(-Infinity)
 d[20*w+18]=4
 const t=depthTiles(d,w,h)
 assert.equal(clearDepthTiles(t,0,0,16,16,0),true)
 assert.equal(clearDepthTiles(t,18,20,19,21,24),false)
 assert.equal(clearDepthTiles(t,18,20,19,21,25),true)
 assert.equal(clearDepthTiles(t,18,20,19,21,24.5),false)
 assert.equal(clearDepthTiles(t,19,20,19,21,25),false)
})
