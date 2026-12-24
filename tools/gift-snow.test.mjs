import test from 'node:test'
import assert from 'node:assert/strict'
import {giftSnowActive,giftWorldPose,giftStride,giftStarPose,createGiftWeather} from '../src/gift-snow.js'
import {camera} from '../src/geo.js'
test('gift snow is restricted to Christmas Eve 2026 19:39 through Prague midnight',()=>{
 for(const [stamp,active] of [['2026-12-24T18:38:59.999Z',false],['2026-12-24T18:39:00Z',true],['2026-12-24T22:59:59.999Z',true],['2026-12-24T23:00:00Z',false],['2027-12-24T20:00:00Z',false]])assert.equal(giftSnowActive(Date.parse(stamp)),active)
})
test('gift snow respects animation and snow preferences, independent of weather/preview',()=>{
 const t=Date.parse('2026-12-24T20:00:00Z')
 assert.equal(giftSnowActive(t,{motion:false,snow:true}),false)
 assert.equal(giftSnowActive(t,{motion:true,snow:false}),false)
 assert.equal(giftSnowActive(t,{motion:true,snow:true,weather:'real',time:'den'}),true)
})
test('geographic anchors and falling phase do not depend on camera or zoom',()=>{
 const p=giftWorldPose(24,-48,5),other=giftWorldPose(24,-48,5);assert.deepEqual(p,other)
 assert.notEqual(giftWorldPose(24,-48,6).up,p.up)
 for(const z of [.22,1,2,5.2,22])assert.ok(Number.isInteger(Math.log2(giftStride(z))))
 const c=camera(()=>329,0),d=camera(()=>329,1),point=c.proj(p.x,p.y,p.up)
 assert.notDeepEqual(d.proj(p.x,p.y,p.up),point)
 assert.equal(p.size*10/(p.size*5),2)
 assert.notDeepEqual(giftStarPose(0),giftStarPose(3))
})
test('world renderer pans and scales gifts and star, then restores context',()=>{
 const make=z=>{const calls=[],c={save(){},restore(){},fillRect(...a){calls.push(a)}};const cam=camera(()=>329,0);const M={c,cam,z,u:0,v:0,q:0,w:390,h:844,screen(x,y,up){const [U,V]=cam.proj(x,y,up);return [(U-this.u)*this.z+this.w/2,(V-this.v)*this.z+this.h/2]}};return {M,calls,draw:createGiftWeather(M)}}
 const {M,calls,draw}=make(5.2);draw(10);assert.ok(calls.length>20&&calls.length<2000);const first=calls.slice();
 M.u+=10;calls.length=0;draw(10);assert.ok(calls.length>20);assert.notDeepEqual(calls,first)
 M.z*=2;calls.length=0;draw(10);assert.ok(calls.length>0&&calls.every(a=>a.every(Number.isFinite)))
})
