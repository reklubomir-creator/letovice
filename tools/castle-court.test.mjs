import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {pointIn} from '../src/geo.js'
import {makeSearch,byId} from '../src/places.js'
import {castleCourtSpecs,farmHip,valea,valeaParking,castleCourtGate} from '../src/castle-court.js'
const city=JSON.parse(read('data/city.json'))
const ring=id=>{const r=city.buildings.find(b=>b[0]===id)[3][0];return Array.from({length:r.length/2},(_,i)=>[r[i*2]/10,r[i*2+1]/10])}
test('Valea is searchable on its own building and not on the castle or a competing location',()=>{
 assert.ok(pointIn(valea.position,ring(valea.id)))
 assert.equal(byId['valea-caffe'].ids[0],valea.id)
 assert.ok(!byId.zamek.ids.includes(valea.id))
 assert.equal(makeSearch({lines:[],buildings:[]},{villages:[],addresses:[]}).search('valea')[0].id,'valea-caffe')
 assert.equal(byId['valea-caffe'].sources.length,4)
 assert.notEqual(valea.id,69728060)
 assert.notEqual(valea.entranceEdge,valea.terraceEdge)
})
test('new hip roof preserves the actual L footprint and does not fill the courtyard',()=>{
 const r=ring(69728067), [v,faces]=farmHip(r)
 const points=Array.from({length:v.length/3},(_,i)=>[v[3*i]/10,v[3*i+1]/10])
 const area=ring=>Math.abs(ring.reduce((s,p,i)=>{const q=ring[(i+1)%ring.length];return s+p[0]*q[1]-p[1]*q[0]},0))/2
 assert.ok(Math.abs(area(r)-faces.reduce((n,f)=>n+area(f.map(i=>points[i])),0))<.001)
 assert.ok(faces.every(f=>!pointIn([267,415],f.map(i=>points[i]))))
 assert.ok(!castleCourtSpecs.has(byId.zamek.ids[0]))
})

test('Valéa gravel parking is independent of the public lot, leaves the portal gap free and uses only viable slots',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(city,d('square'))
 assert.ok(m.zones.some(x=>x.id===1498236879))
 assert.ok(m.zones.some(x=>x.id===valeaParking.id&&x.unmarked))
 const bays=parkedVehicles(m).filter(x=>x.lot===valeaParking.id)
 assert.ok(bays.length>=3,JSON.stringify(bays))
 assert.ok(bays.every(p=>p.y<397||p.y>411))
 assert.ok(m.lines.some(l=>l.id===castleCourtGate.through))
 assert.ok(!m.buildings.some(b=>pointIn(castleCourtGate.position,b.rings[0])))
})
