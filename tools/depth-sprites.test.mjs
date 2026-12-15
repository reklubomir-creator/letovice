import test from 'node:test'
import assert from 'node:assert/strict'
import {makeDepth} from '../src/depth.js'
test('opaque sprite pixels retain foot depth and transparent pixels do not occlude',()=>{
 const d=makeDepth(8,8),rgba=new Uint8ClampedArray(16)
 rgba[3]=255;rgba[15]=255
 d.sprite({left:2,top:2,w:2,h:2,y:6,rgba})
 assert.equal(d.levels[2*8+2],3.5)
 assert.equal(d.levels[2*8+3],-Infinity)
 assert.equal(d.levels[3*8+3],2.5)
 d.sprite({left:2,top:2,w:2,h:2,y:4,rgba})
 assert.equal(d.levels[2*8+2],3.5)
})
