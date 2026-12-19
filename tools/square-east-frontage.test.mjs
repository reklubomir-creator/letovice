import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {bakeryParking,lotexForecourtId} from '../src/square-east-parking.js'
import {parkingFootprint,parkedVehicles} from '../src/vehicle-life.js'
import {pointIn} from '../src/geo.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(read('city'),read('square'))
test('paved forecourt by the crossing has no bays; bakery cars follow the photographed diagonal and clear the path',()=>{
 const cars=parkedVehicles(m),front=m.zones.find(z=>z.id===lotexForecourtId)
 assert.equal(front.k,'paved')
 assert.ok(!cars.some(v=>v.lot===lotexForecourtId||pointIn([v.x,v.y],front.rings[0])))
 const row=cars.filter(v=>v.lot===bakeryParking.id)
 assert.ok(row.length>=6)
 for(const {x,y,angle} of row){
  assert.ok(Math.abs(Math.cos(angle))>.27&&Math.abs(Math.cos(angle))<.39,'angled, not parallel or perpendicular')
  for(const p of parkingFootprint(x,y,angle))assert.ok(pointIn(p,bakeryParking.ring)&&!pointIn(p,front.rings[0]))
 }
 const lamps=transportDetails(m.lines,m.props,m.buildings,m.zones).lamps.map(o=>o.p).filter(Boolean)
 for(const p of [...lamps,...m.props.filter(([k])=>k==='crossing').map(([,x,y])=>[x,y])])
  assert.ok(!pointIn(p,bakeryParking.ring),'street furniture not in bays')
})
test('restored garlands only decorate the main street edge and stay above the shop signs',()=>{
 const cases=[[113988461,6,3.2,15],[113988674,0,6.6,14],[113989449,3,5.55,13.7],[113988974,12,6.45,18.3]],s=4
 for(const [id,edge,height,length] of cases){
  const front=squareFrontSegments(id,edge,length*s,height*s,s)
  assert.ok(front.length)
  for(const [x,y,X,Y,bend] of front){
   assert.ok(x>0&&X<length*s&&y===Y&&y+bend+(.45*s)<-height*s*.62)
   if(id===113988461)assert.ok(x>length*s*.55)
  }
  for(const j of [0,1,2,3,4,5,6,7,8,9,10,11,12])if(j!==edge)assert.deepEqual(squareFrontSegments(id,j,length*s,height*s,s),[])
 }
})
