import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {mergeNationalRail} from './national-rail.mjs'
import {scheduled,position,clockAt} from '../src/traffic.js'
import {isRailTrip,trainComposition} from '../src/rail-service.js'
import {passengerStops} from '../src/timetable.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
test('explicit rail mode covers express trains without S/R prefixes or false bus matches',()=>{
 assert.ok(isRailTrip(['EC','1','','',0,0,1,[],0,0,'',{mode:'rail'}]))
 assert.equal(isRailTrip(['R1','1','','',0,0,1,[],0,0,'',{mode:'bus'}]),false)
 assert.ok(isRailTrip(['S2']))
 assert.notEqual(trainComposition({category:'rj'}),trainComposition({category:'RJ'}))
})
test('national supplement has verified service dates, directions, no IDS duplicate and real passenger marks',()=>{
 const base=read('traffic');const tt=read('timetables');base.timetables={patterns:tt.patterns,trips:tt.trips}
 const data=mergeNationalRail(base,read('national-rail'))
 assert.equal(data.end,'2027-12-11')
 const index=(Date.parse('2026-12-17')-Date.parse(data.start))/86400000
 const current=data.services.filter(t=>data.days[t[3]][index]==='1'&&isRailTrip(t))
 const national=current.filter(t=>t[11]?.source==='CZPTT')
 assert.equal(national.length,22)
 assert.equal(national.filter(t=>t[7].length===2).length,20)
 assert.equal(new Set(current.map(t=>t[1])).size,current.length)
 for(const trip of national){
  const marks=trip[7],entry=trip[5],exit=trip[6],length=marks.at(-1)[3]
  assert.ok(exit>entry&&length>12000)
  const day=Date.parse('2026-12-17')/86400000,mid=(entry+exit)/2
  // Runs crossing midnight can be found with the extended service time.
  const run=scheduled(data,day,mid).find(r=>r.trip===trip)
  assert.ok(run?.train)
  assert.ok(position(run,length)>=0&&position(run,length)<=length)
  assert.ok(passengerStops(data,data.services.indexOf(trip)).length>=2)
  assert.ok(passengerStops(data,data.services.indexOf(trip)).every(s=>!s[0].startsWith('national:')))
 }
 assert.ok(national.some(t=>data.paths[t[4]][1]<0))
 assert.ok(national.some(t=>data.paths[t[4]][1]>0))
})
