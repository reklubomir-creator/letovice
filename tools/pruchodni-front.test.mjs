import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {pruchodni} from '../src/pruchodni-front.js'
import {druzstevniGarage,druzstevni2} from '../src/druzstevni-2.js'
import {pointIn} from '../src/geo.js'
const data=n=>JSON.parse(read('data/'+n+'.json'))
test('Pruchodni parking keeps the longitudinal row and clears the photographed refuse shelter',()=>{
 const m=prepareCity(data('city'),data('square')),park=m.zones.find(z=>z.id===pruchodni.parking)
 const count=[-170206,-170207,-170208].map(id=>parkedVehicles(m).filter(p=>p.lot===id).filter(p=>pointIn([p.x,p.y],park.rings[0])).length)
 // The photographed enclosure occupies the end of the former automatic rows.
 assert.deepEqual(count,[5,4,5])
})
test('garage attaches at one edge, and the short footway detour retains endpoints without entering the garage',()=>{
 const city=data('city'),m=prepareCity(city,data('square')),foot=m.lines.find(l=>l.id===druzstevniGarage.path),building=m.buildings.find(b=>b.id===druzstevni2.id)
 assert.ok(m.buildings.some(b=>b.id===druzstevniGarage.id))
 assert.ok(Math.hypot(druzstevniGarage.ring[1][0]-building.rings[0][3][0],druzstevniGarage.ring[1][1]-building.rings[0][3][1])<.03)
 assert.deepEqual(foot.pts[0],[754.6,182.2]);assert.deepEqual(foot.pts.at(-1),[652.3,198.5])
 for(let i=1;i<foot.pts.length;i++)for(let j=0;j<=12;j++){
  const p=foot.pts[i-1].map((x,k)=>x+(foot.pts[i][k]-x)*j/12)
  assert.ok(!pointIn(p,druzstevniGarage.ring),String(p))
 }
})
