import test from 'node:test'
import assert from 'node:assert/strict'
import {furnitureClearance,transportDetails,gateGeometry,gateOffset} from '../src/topology.js'
import {vehicleEndVisible} from '../src/vehicle-life.js'
import {distancePath,bounds} from '../src/geo.js'
const line=(id,k,w,pts)=>({id,k,w,b:bounds(pts),...distancePath(pts)})
test('Lamp and tree clearances respect road edges and nearby furniture',()=>{
 const lines=[line(1,'residential',6,[[-30,0],[30,0]])]
 const c=furnitureClearance(lines,[],[],[],[{p:[0,6]}])
 assert.equal(c.lamp([0,3.5]),false)
 assert.equal(c.lamp([0,5]),true)
 assert.equal(c.tree([0,4],2),false)
 assert.equal(c.tree([0,7],2),false)
 assert.equal(c.tree([10,8],2),true)
})
test('Gate offsets remain matched to the physical barrier on a curved approach',()=>{
 const lines=[line(1,'residential',6,[[-30,-5],[-5,-2],[0,0],[5,2],[30,5]]),line(2,'rail',3,[[0,-30],[0,30]])]
 const z=transportDetails(lines).crossings[0]
 assert.ok(z)
 for(const sign of [-1,1]){
  const g=gateGeometry(z,sign,1),co=Math.cos(z.angle),si=Math.sin(z.angle)
  assert.ok(Math.abs((g.base[0]-z.x)*co+(g.base[1]-z.y)*si-sign*gateOffset(z,sign))<1e-8)
  assert.ok(g.tip[2]===1.05)
 }
})
test('Head and tail lamps are exclusive to the camera-facing end',()=>{
 assert.equal(vehicleEndVisible(1,-5),true)
 assert.equal(vehicleEndVisible(-1,-5),false)
 assert.equal(vehicleEndVisible(1,5),false)
 assert.equal(vehicleEndVisible(-1,5),true)
 assert.equal(vehicleEndVisible(-1,0),false)
})
