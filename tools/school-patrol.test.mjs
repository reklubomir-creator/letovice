import test from 'node:test'
import assert from 'node:assert/strict'
import {schoolPatrolActive,schoolPatrolLayout} from '../src/school-patrol.js'
const at=(d,t)=>Date.parse(d+'T'+t+':00+01:00')/60000
test('School patrol only operates during the specified half hour on known school days',()=>{
 assert.equal(schoolPatrolActive(at('2026-12-16','07:29')),false)
 assert.equal(schoolPatrolActive(at('2026-12-16','07:30')),true)
 assert.equal(schoolPatrolActive(at('2026-12-16','07:59')),true)
 assert.equal(schoolPatrolActive(at('2026-12-16','08:00')),false)
 for(const d of ['2026-12-19','2026-12-23','2026-12-25','2027-02-22','2027-03-26','2029-01-08'])assert.equal(schoolPatrolActive(at(d,'07:45')),false,d)
})
test('Officers stand beside a mapped crossing and reserve an existing car bay',()=>{
 const data={buildings:[{id:55935891,b:[-10,-30,10,-10]}],transport:{zebras:[{x:0,y:0,angle:0,w:6},{x:500,y:500,angle:0,w:6}]}}
 const car={x:20,y:12},parking=[{x:1,y:3},car,{x:10,y:15,heavy:true}]
 const clearance={inRoad:p=>Math.abs(p[1])<3,safe:p=>p[0]>0}
 const result=schoolPatrolLayout(data,parking,clearance)
 assert.equal(result.officers.length,2)
 assert.ok(result.officers.every(o=>!clearance.inRoad(o.p)&&clearance.safe(o.p)))
 assert.equal(result.car,car)
 assert.equal(schoolPatrolLayout(data,parking,{...clearance,safe:()=>false}).car,null)
})
