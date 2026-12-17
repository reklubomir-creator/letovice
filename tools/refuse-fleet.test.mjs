import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {refuseBays,refuseFleetLayout,refuseFleetFrame,refuseBeacon} from '../src/refuse-fleet.js'
import {yardFence,yardItems} from '../src/yard.js'
import {pointIn} from '../src/geo.js'
const at=(t,date='2026-12-17')=>Date.parse(date+'T'+t+':00+01:00')
test('seven separate parking bays inside yard, clear of equipment',()=>{
 assert.equal(refuseBays.length,7)
 for(const [u,v] of refuseBays)for(const x of [u-1.21,u+1.21])for(const y of [v-4.05,v+4.05]){
  assert.ok(pointIn([x,y],yardFence))
  assert.ok(yardItems.every(([a,b,w,h])=>Math.abs(x-a)>w/2||Math.abs(y-b)>h/2))
 }
 assert.ok(refuseBays.every(([u],i)=>!i||u-refuseBays[i-1][0]>2.42))
})
test('seven routed simulated trucks, exact shift, temporary parked beacon',()=>{
 const json=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')), fleet=refuseFleetLayout(prepareCity(json('city'),json('square')))
 assert.equal(fleet.length,7)
 assert.ok(fleet.every(v=>v.path?.len>1000&&v.path.pts.every(p=>p.every(Number.isFinite))))
 const frame=(t,date)=>refuseFleetFrame(fleet,at(t,date))
 assert.ok(frame('04:00').every(v=>!v.moving))
 assert.equal(frame('04:00').filter(v=>v.active).length,1)
 assert.equal(frame('04:00','2026-12-18').filter(v=>v.active).length,0)
 assert.ok(frame('05:29').every(v=>!v.moving))
 assert.ok(frame('05:30')[0].moving)
 assert.ok(frame('05:40').every(v=>v.moving&&v.active))
 assert.ok(frame('14:30').every(v=>!v.moving&&!v.active))
 assert.ok(frame('12:00','2026-12-19').every(v=>!v.moving&&!v.active))
 assert.ok(refuseBeacon(true,0)&&!refuseBeacon(true,480)&&!refuseBeacon(false,0))
 const seen=new Set()
 for(let ms=at('05:30');ms<at('14:30');ms+=60000){
  const vs=refuseFleetFrame(fleet,ms)
  assert.equal(vs.length,7)
  for(const v of vs)if(v.moving){seen.add(v.id);assert.ok(v.active&&v.at>=0&&v.at<=v.path.len)}
 }
 assert.equal(seen.size,7)
})
