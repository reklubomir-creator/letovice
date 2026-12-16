import test from 'node:test'
import assert from 'node:assert/strict'
import {schoolDay,schoolNodeKind,easterSunday} from '../src/school-calendar.js'
import {activityTime,pedestrianActivity,schoolRush,playActivity} from '../src/day-rhythm.js'
test('Blansko school holidays and movable public holidays',()=>{
 for(const d of ['2026-12-23','2027-01-29','2027-02-22','2027-02-28','2027-03-25','2027-03-26','2027-03-29','2027-07-01','2027-10-28','2028-03-06','2028-04-13','2028-09-01'])assert.equal(schoolDay(d).schoolOpen,false,d)
 for(const d of ['2026-12-16','2027-01-04','2027-02-15','2027-03-01','2028-03-13','2028-09-04'])assert.equal(schoolDay(d).schoolOpen,true,d)
 assert.equal(easterSunday(2027).toISOString().slice(0,10),'2027-03-28')
 assert.equal(schoolDay('2027-02-22').preschoolOpen,true)
 assert.equal(schoolDay('2027-05-01').preschoolOpen,false)
 assert.equal(schoolDay('2029-02-01').known,false)
})
test('Rush peaks at actual school times, not during breaks or night',()=>{
 const work=schoolDay('2026-12-16'),vac=schoolDay('2026-12-23')
 assert.ok(schoolRush({...work,hour:7.75})>.9)
 assert.ok(schoolRush({...work,hour:13})>.9)
 assert.equal(schoolRush({...vac,hour:7.75}),0)
 assert.equal(schoolRush({...work,hour:2}),0)
 assert.ok(schoolRush({...vac,hour:7.5},'preschool')<schoolRush({...work,hour:7.5},'preschool'))
 assert.ok(pedestrianActivity({...work,hour:7.75},'school').extra>0)
 assert.equal(pedestrianActivity({...vac,hour:7.75},'school').extra,0)
 assert.equal(schoolNodeKind({entrance:{id:'door:55935891:0:0.5'}}),'school')
})
test('No outdoor children games at night or school mornings',()=>{
 const work=schoolDay('2026-12-16'),vac=schoolDay('2026-12-23')
 for(const h of [0,2,5,7,18,23])assert.equal(playActivity({...vac,hour:h}),0)
 assert.equal(playActivity({...work,hour:10}),0)
 assert.ok(playActivity({...work,hour:15})>.9)
 assert.ok(playActivity({...vac,hour:10})>.8)
 const a=activityTime(Date.parse('2026-12-23T06:30:00Z')/60000)
 assert.equal(a.hour,7.5);assert.equal(a.schoolOpen,false)
})
