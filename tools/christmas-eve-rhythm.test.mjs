import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {activityTime,isChristmasEve,christmasEveFamilyTime,christmasEveAtHome,simulatedRoadRate,lateThroughTrafficMinimum,pedestrianActivity,playActivity} from '../src/day-rhythm.js'
import {parkingKind,parkingOccupancy,parkedVehicles} from '../src/vehicle-life.js'
import {eventAt} from '../src/square-december-events.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {christmasFamilyRoutes,christmasFamilyFrame} from '../src/square-family.js'
const at=t=>activityTime(Date.parse(t)/60000),day=h=>at('2026-12-24T'+h+':00+01:00')
const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
test('Christmas Eve shop parking follows actual Prague time, Penny is nearly empty all day',()=>{
 const cars=parkedVehicles(m),penny=cars.filter(c=>c.lot===299638889),retail=cars.filter(c=>parkingKind(c)==='retail'&&c.lot!==299638889)
 assert.equal(penny.length,26)
 const occupied=(c,a,e=null)=>parkingOccupancy(c,a.hour,a.holiday||a.weekend,e,a)
 for(const h of ['00:00','08:00','12:00','13:59','14:00','16:00','23:59'])assert.equal(penny.filter(c=>occupied(c,day(h))).length,2)
 const soup=eventAt(Date.parse('2026-12-24T13:59:00+01:00')/60000)
 assert.ok(retail.length>0&&retail.every(c=>occupied(c,day('13:59'),soup)))
 assert.ok(retail.every(c=>!occupied(c,day('14:00'))&&!occupied(c,day('16:00'))))
 assert.ok(cars.filter(c=>[437497917,437497918].includes(c.lot)).every(c=>!occupied(c,day('14:00'))))
 for(const c of cars.filter(c=>parkingKind(c)==='residential'&&![437497917,437497918].includes(c.lot)))assert.equal(occupied(c,day('16:00')),parkingOccupancy(c,16,true))
 assert.ok(penny.filter(c=>occupied(c,at('2026-12-25T13:00:00+01:00'))).length>2)
 assert.equal(isChristmasEve(at('2027-12-24T16:00:00+01:00')),false)
})
test('actual time controls quiet simulated traffic and family strolls without changing real transit',()=>{
 assert.equal(christmasEveFamilyTime(day('15:59')),false)
 assert.equal(christmasEveFamilyTime(day('16:00')),true)
 assert.equal(christmasEveFamilyTime(day('19:44')),true)
 assert.equal(christmasEveFamilyTime(day('19:45')),false)
 assert.equal(christmasEveFamilyTime(day('20:59')),false)
 assert.equal(christmasEveAtHome(day('19:44')),false)
 assert.equal(christmasEveAtHome(day('19:45')),true)
 assert.equal(christmasEveAtHome(day('23:59')),true)
 assert.equal(christmasEveAtHome(at('2026-12-25T00:00:00+01:00')),false)
 assert.equal(pedestrianActivity(day('19:45')).rate,0)
 assert.equal(pedestrianActivity(day('23:59'),'primary').rate,0)
 assert.ok(pedestrianActivity(at('2026-12-25T00:00:00+01:00')).rate>0)
 assert.equal(christmasEveFamilyTime(day('21:00')),false)
 assert.equal(simulatedRoadRate(day('13:00'),13,1),.55)
 assert.equal(simulatedRoadRate(day('14:00'),14,1),.25)
 assert.equal(simulatedRoadRate(day('16:00'),16,1),.07)
 assert.equal(simulatedRoadRate(day('16:00'),16,2),.12)
 assert.equal(lateThroughTrafficMinimum(day('23:00'),23),8)
 assert.equal(lateThroughTrafficMinimum(at('2026-12-25T23:00:00+01:00'),23),60)
 assert.ok(pedestrianActivity(day('16:00')).rate<.2)
 assert.equal(playActivity(day('16:00')),0)
})
test('several separate family groups follow checked square routes and mapped public footways throughout the evening',()=>{
 const clear=pedestrianClearance(m),routes=christmasFamilyRoutes(m,clear)
 assert.equal(routes.filter(r=>!r.narrow).length,4)
 assert.ok(routes.filter(r=>r.narrow).length>=6)
 for(let t=0;t<120;t+=.25){
  const scene=routes.flatMap((route,i)=>christmasFamilyFrame(route,t+i%3*3,i))
  assert.equal(scene.length,routes.length*4)
  for(const [i,o] of scene.entries()){
   assert.ok(clear.safe(o.p,o.r)&&!clear.inRoad(o.p)&&!clear.inRail(o.p))
   assert.ok(scene.slice(i+1).every(q=>Math.hypot(o.p[0]-q.p[0],o.p[1]-q.p[1])>=o.r+q.r+.02))
  }
 }
})

test('Christmas evening displays at most one family and skips simulated walkers at home',()=>{
 const src=read('src/life.js','utf8')
 assert.match(src,/christmasFamilyRoutes\(data,clearance\)\.slice\(0,1\)/)
 assert.match(src,/const atHome=christmasEveAtHome\(actual\)/)
 assert.match(src,/traffic\(parkedDraws,previous,!atHome&&s>=1\.38\?walk:null,movingPolice\)/)
 assert.match(src,/if\(atHome\)\{agents\.clear\(\);eveGroups=\[\];family=\[\]/)
})
