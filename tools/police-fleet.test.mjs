import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {policeFleetLayout,policeFleetFrame} from '../src/police-fleet.js'
const json=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
test('The illustrative fleet uses mapped parking and connected routes, with school-day walking phases',()=>{
 const data=prepareCity(json('city'),json('square'))
 data.transport=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const parking=parkedVehicles(data),layout=policeFleetLayout(data,parking,pedestrianClearance(data))
 assert.equal(layout.fleet.length,3)
 assert.ok(layout.fleet.every(v=>(v.kind==='state'?v.bay.stateForecourt:parking.includes(v.bay))&&v.outings.length))
 const state=layout.fleet.filter(v=>v.kind==='state')
 assert.equal(state.length,2)
 assert.ok(state.every(v=>v.bay.x>=-9.3&&v.bay.x<=11.2&&v.bay.y>=16&&v.bay.y<=21))
 assert.ok(layout.duty&&parking.includes(layout.duty.bay)&&layout.duty.officers.length)
 const at=(d,t)=>policeFleetFrame(layout,Date.parse(d+'T'+t+':00+01:00'))
 const school=at('2026-12-16','07:45')
 assert.equal(school.vehicles.length,3)
 assert.ok(school.officers.every(o=>!o.walking))
 assert.equal(school.vehicles.find(v=>v.kind==='municipal').bay,layout.duty.bay)
 assert.ok(at('2026-12-16','08:00').officers.every(o=>o.walking))
 assert.equal(at('2026-12-23','07:45').officers.length,0)
 const seen=new Set()
 for(let day=17;day<=19;day++)for(let m=9*60;m<19*60;m++){
  const dt=new Date(Date.UTC(2026,11,day,Math.floor(m/60)-1,m%60))
  for(const v of policeFleetFrame(layout,+dt).vehicles){
   if(v.beacon){
    assert.ok(v.moving&&v.kind==='state'&&v.tripId.endsWith(':out'))
    seen.add('active')
   }else if(v.moving&&v.kind==='state'&&v.tripId.endsWith(':out'))seen.add('quiet')
  }
 }
 assert.equal(seen.size,2)
})
