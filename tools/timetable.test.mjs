import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {createHash} from 'node:crypto'
import {delayReport,serviceTime,passengerStops,timetableRows} from '../src/timetable.js'
import {departures} from '../src/square-stops.js'
import {matchKordis} from '../src/traffic.js'
import {distancePath} from '../src/geo.js'

const now=Date.parse('2026-12-16T04:43:20+01:00')
const data=JSON.parse(read('data/traffic.json'))
const timetables=JSON.parse(read('data/timetables.json'))
test('Each full timetable contains its exact local stops with the original times',()=>{
 assert.equal(timetables.sha256,createHash('sha256').update(read('data/traffic.json')).digest('hex'))
 assert.equal(data.services.length,timetables.trips.length)
 for(const [id,trip] of data.services.entries()){
  const full=passengerStops({...data,timetables},id)
  const offset=timetables.trips[id][2]
  assert.deepEqual(full.slice(offset,offset+trip[7].length),trip[7].map(m=>m.slice(0,3)))
  for(const [key,a,d] of full){
   assert.ok(timetables.names[key])
   assert.ok(d>=a)
  }
  assert.equal(!!trip[8],offset===0)
  assert.equal(!!trip[9],offset+trip[7].length===full.length)
 }
})
test('Punctuality requires a fresh measurement of the actual service',()=>{
 const report=delay=>delayReport({gpsFix:{stamp:now,delay}},now)
 assert.equal(report(0).label,'včas')
 assert.equal(report(3).label,'+3 min')
 assert.equal(report(-2).label,'−2 min')
 assert.equal(report(.5).seconds,30)
 assert.equal(report(null).seconds,null)
 assert.equal(delayReport({delay:500},now).seconds,null)
 assert.equal(delayReport({gpsFix:{stamp:now-90001,delay:0}},now).seconds,null)
})
test('Apply current delay only to remaining events, including layovers and midnight',()=>{
 const stops=[['a',85000,85200],['b',85800,86340],['c',86700,87800]]
 const rows=timetableRows(stops,180,86100)
 assert.deepEqual(rows.map(r=>r.estimates),[[null],[null,86520],[86880]])
 assert.deepEqual(rows.map(r=>r.next),[false,true,false])
 assert.equal(serviceTime(rows[1].estimates[1]),'00:02 +1')
 assert.equal(serviceTime(-60),'23:59 −1')
 assert.equal(serviceTime(null),'—')
 assert.deepEqual(timetableRows(stops,null,85000).map(r=>r.estimates),[[null],[null,null],[null]])
 assert.deepEqual(timetableRows(stops,0,85000)[0].estimates,[85200])
})
test('Next event switches between arrival, departure and stops within one minute',()=>{
 const stops=[['a',3600,3600],['b',3660,3680],['c',3690,3690]]
 const event=(delay,t)=>{
  const row=timetableRows(stops,delay,t).find(r=>r.next)
  return row?[row.id,row.nextIndex]:null
 }
 assert.deepEqual(event(0,3660),['b',0])
 assert.deepEqual(event(0,3662),['b',1])
 assert.deepEqual(event(0,3682),['c',0])
 assert.equal(event(0,3692),null)
 assert.deepEqual(event(null,3662),['b',1])
 assert.deepEqual(event(10,3672),['b',1])
})
test('A delayed departure stays on the correct board until its estimate passes',()=>{
 const day=Date.parse('2026-12-16')/86400000
 const trip=['272','3','Letovice, náměstí','1',0,0,0,[['U12736Z14',3590,3600,0],['U12707Z1',3720,3720,50]],1,1]
 const d={services:[trip],start:'2026-12-16',end:'2026-12-17',days:{1:'10'}}
 const late=(value,date)=>value===trip&&date===day?180:null
 assert.equal(departures(d,111,day,3510,late).length,0)
 const rows=departures(d,112,day,3650,late)
 assert.equal(rows[0].trip,trip)
 assert.equal(rows[0].serviceDay,day)
 assert.equal(rows[0].wait,130)
 assert.equal(departures(d,112,day,3781,late).length,0)
 assert.equal(departures(d,110,day,3500,late).length,0)
})
test('A late last stop remains matchable after the scheduled terminal time',()=>{
 const trip=['272','3','Letovice, náměstí','1',0,0,0,[['U12736Z14',3590,3600,0],['U12707Z1',3720,3720,100]],1,1]
 const path=distancePath([[0,0],[100,0]])
 const run={trip,line:'272',train:false,enter:3500,start:3600,end:3720,exit:3800,t:3860,empty:true}
 const f={stamp:now,line:'272',train:false,delay:3,xy:[67,0]}
 assert.equal(matchKordis([run],[f],()=>({trip,path}),now).size,1)
 assert.equal(matchKordis([run],[{...f,delay:0}],()=>({trip,path}),now).size,0)
})
