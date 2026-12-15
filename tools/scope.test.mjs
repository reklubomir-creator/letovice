import test from 'node:test'
import assert from 'node:assert/strict'
import {inScope,scopePoint} from '../src/geo.js'
test('scope supports outer boundaries and holes',()=>{
 const scope=[[[[0,0],[10,0],[10,10],[0,10]],[[4,4],[6,4],[6,6],[4,6]]]]
 assert.equal(inScope(scope,[1,1]),true)
 assert.equal(inScope(scope,[5,5]),false)
 assert.equal(inScope(scope,[15,5]),false)
 assert.deepEqual(scopePoint(scope,[15,5]),[10,5])
 assert.deepEqual(scopePoint(scope,[1,1]),[1,1])
 assert.equal(inScope(null,[15,5]),true)
})
