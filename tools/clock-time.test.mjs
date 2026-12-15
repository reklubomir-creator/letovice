import test from 'node:test'
import assert from 'node:assert/strict'
import {clockHands} from '../src/clock-time.js'
const at=s=>clockHands(Date.parse(s)/60000)
test('Prague winter and summer time are independent of host timezone',()=>{
 assert.equal(at('2026-12-15T17:30:00Z').hour,18)
 assert.equal(at('2027-07-15T17:30:00Z').hour,19)
 assert.equal(at('2026-12-15T23:00:00Z').hour,0)
})
test('minute and hour hands show actual positions',()=>{
 const a=at('2026-12-15T02:30:00Z')
 assert.equal(a.minute,30)
 assert.ok(Math.abs(a.long[0])<1e-8&&a.long[1]<0)
 assert.ok(a.short[0]>0&&a.short[1]<0)
 const b=at('2026-12-15T11:00:00Z')
 assert.ok(Math.abs(b.short[0])<1e-8&&b.short[1]>0)
})
