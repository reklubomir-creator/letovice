import test from 'node:test'
import assert from 'node:assert/strict'
import {wgs,bounds} from '../src/geo.js'
import {compactStreetObjects} from './osm-street-objects.mjs'
import {applyStreetObjects,spaceGeometry,parkingOrientation,protectedParking} from '../src/osm-street-objects.js'
import {parkedVehicles} from '../src/vehicle-life.js'
const ring=[[0,0],[24,0],[24,14],[0,14]]
const lot=(id=42)=>({id,k:'parking',rings:[ring],b:bounds(ring)})
const sourceRing=[[3,3],[9,3],[9,6],[3,6]].map(wgs)
const makeData=()=>({zones:[lot()],buildings:[],lines:[],props:[],trees:[],square:{},transport:{crossings:[],lamps:[]}})
test('parking attributes and furniture come from actual source objects',()=>{
 const nodes={1:{coord:wgs([1,1]),tags:{amenity:'waste_basket'}},2:{coord:wgs([2,2]),tags:{emergency:'fire_hydrant','fire_hydrant:type':'pillar'}},3:{coord:wgs([3,3]),tags:{amenity:'bicycle_parking'}},4:{coord:wgs([4,4]),tags:{amenity:'parking_space',direction:'90'}}}
 const x=compactStreetObjects({node:nodes,way:{42:{tags:{amenity:'parking','parking:orientation':'parallel'}}}})
 assert.equal(x.parking[42]['parking:orientation'],'parallel')
 assert.equal(x.spaces.length,1);assert.equal(x.furniture.length,3)
 assert.equal(parkingOrientation(x.parking[42]),'parallel')
})
test('real mapped individual spaces take precedence over generated rows',()=>{
 const data=makeData()
 const info=applyStreetObjects(data,{parking:{42:{orientation:'parallel'}},spaces:[{id:'way/7',ring:sourceRing}],furniture:[]})
 assert.equal(info.spaces,1)
 const cars=parkedVehicles(data).filter(x=>x.lot===42)
 assert.equal(cars.length,1);assert.equal(cars[0].mappedSpace,'way/7');assert.ok(cars[0].mappedRing)
 assert.equal(spaceGeometry({coord:wgs([6,5]),tags:{}},lot()),null)
 assert.ok(protectedParking(lot(985142071)));assert.ok(protectedParking(lot(-1)))
})
test('mapped props respect obstacles, road clearance and hydrant type',()=>{
 const data=makeData()
 const info=applyStreetObjects(data,{furniture:[
  {id:'node/1',k:'waste_basket',coord:wgs([30,5])},
  {id:'node/2',k:'waste_basket',coord:wgs([30,5])},
  {id:'node/3',k:'bicycle_parking',coord:wgs([10,5])},
  {id:'node/4',k:'fire_hydrant',coord:wgs([35,5]),tags:{'fire_hydrant:type':'underground'}},
  {id:'node/5',k:'fire_hydrant',coord:wgs([40,5]),tags:{'fire_hydrant:type':'pillar'}}
 ]})
 assert.equal(info.furniture,2);assert.equal(info.skippedFurniture,3)
 assert.deepEqual(data.props.map(x=>x[0]),['waste_basket','fire_hydrant'])
})
