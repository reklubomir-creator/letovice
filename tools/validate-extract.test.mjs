import test from 'node:test'
import assert from 'node:assert/strict'
import {validateExtract} from './validate-extract.mjs'
test('refuse incomplete, old and truncated regional extracts',()=>{
 const records=Object.fromEntries(Array.from({length:7500},(_,i)=>[i,{}]))
 const good={schema:1,timestamp:'2026-12-15T00:00:00Z',counts:{buildings:7253,roads:2933,places:584,rail:244,water:420},objects:{node:records,way:records}}
 validateExtract(good)
 for(const patch of [{counts:{...good.counts,places:380}},{objects:{node:records,way:{}}},{timestamp:null},{timestamp:'2026-10-01'}])assert.throws(()=>validateExtract({...good,...patch},good))
})
