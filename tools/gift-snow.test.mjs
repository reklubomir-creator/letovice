import test from 'node:test'
import assert from 'node:assert/strict'
import {giftSnowActive,giftCount,drawGiftSnow,drawGiftStar} from '../src/gift-snow.js'
import {random} from '../src/geo.js'
test('gift snow is restricted to Christmas Eve 2026 19:39 through Prague midnight',()=>{
 for(const [stamp,active] of [['2026-12-24T18:38:59.999Z',false],['2026-12-24T18:39:00Z',true],['2026-12-24T22:59:59.999Z',true],['2026-12-24T23:00:00Z',false],['2027-12-24T20:00:00Z',false]])assert.equal(giftSnowActive(Date.parse(stamp)),active)
})
test('gift snow respects animation and snow preferences, independent of weather/preview',()=>{
 const t=Date.parse('2026-12-24T20:00:00Z')
 assert.equal(giftSnowActive(t,{motion:false,snow:true}),false)
 assert.equal(giftSnowActive(t,{motion:true,snow:false}),false)
 assert.equal(giftSnowActive(t,{motion:true,snow:true,weather:'real',time:'den'}),true)
})
test('gift particles cover mobile and desktop, bounded for large TVs',()=>{
 assert.equal(giftCount(390,844),33);assert.equal(giftCount(3840,2160),96);assert.equal(giftCount(0,0),0)
 const calls=[];const c={save(){calls.push('save')},restore(){calls.push('restore')},fillRect(...a){calls.push(a)}}
 const r=random(1111),f=Array.from({length:360},()=>[r(),r(),r(),r()*200])
 drawGiftSnow(c,f,390,844,10)
 assert.equal(calls[0],'save');assert.equal(calls.at(-1),'restore')
 assert.equal(calls.length,2+33*8)
 const rects=calls.slice(1,-1);assert.ok(rects.every(r=>r.every(Number.isFinite)))
 assert.ok(rects.some(r=>r[0]<100)&&rects.some(r=>r[0]>290)&&rects.some(r=>r[1]<200)&&rects.some(r=>r[1]>640))
})

test('one star moves across the viewport without unbounded drawing',()=>{
 const calls=[];const c={save(){},restore(){},fillRect(...a){calls.push(a)}}
 drawGiftStar(c,390,844,0);const first=calls[0][0];const n=calls.length;assert.ok(n>10&&n<60)
 calls.length=0;drawGiftStar(c,390,844,3);assert.equal(calls.length,n);assert.notEqual(calls[0][0],first)
})
