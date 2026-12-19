import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {albinaShelters,schoolShelter,surveyedShelters,albinaShelterFrame,isSquareStand,isFieldSign,isSurveyedShelterBuilding} from '../src/bus-stop-design.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
const clearance=pedestrianClearance(city)
const hasBuilding=([x,y])=>city.buildings.some(b=>x>=b.b[0]&&x<=b.b[2]&&y>=b.b[1]&&y<=b.b[3]&&pointIn([x,y],b.rings[0])&&!isSurveyedShelterBuilding(b.id))
test('surveyed bus shelters are off the road and poles are not duplicated by routes',()=>{
 assert.equal(surveyedShelters.length,3)
 for(const q of surveyedShelters){
  const {at,walls}=albinaShelterFrame(q)
  assert.ok(!hasBuilding(q.p)&&!hasBuilding(q.sign))
  for(const p of walls.flat()){
   assert.ok(!hasBuilding(p)&&!clearance.inRoad(p),q.stop+' '+p)
  }
  assert.ok(clearance.safe(at(0,.51),.12),'open boarding side')
 }
 for(const item of surveyedShelters)assert.equal(city.props.filter(([k,x,y])=>k==='bus_stop'&&Math.hypot(x-item.sign[0],y-item.sign[1])<4).length,1)
 assert.equal(albinaShelters[0].front[0],-albinaShelters[1].front[0])
 assert.equal(schoolShelter.stop,'U12732Z1/Z2')
 for(const a of albinaShelters){
  const old=city.buildings.find(b=>b.id===a.buildingId)
  assert.ok(isSurveyedShelterBuilding(old.id)&&pointIn(a.p,old.rings[0]))
 }
})
test('new sign style is limited to photographed locations, not terminal or far-side stand',()=>{
 assert.equal(isSquareStand(1),true);assert.equal(isSquareStand(4),true)
 assert.equal(isSquareStand(5),false);assert.equal(isSquareStand(101),false)
 assert.ok(isFieldSign(-209.51,346.61))
 const cityDetails=transportDetails(city.lines,city.props,city.buildings,city.zones)
 assert.ok(cityDetails.propHeadings.has('bus_stop:'+schoolShelter.sign.join(':')))
})

test('only the field-side shelter has a north passage to the crossing',()=>{
 const [west,east]=albinaShelters
 assert.equal(albinaShelterFrame(west).walls.length,3)
 const {at,walls}=albinaShelterFrame(east)
 assert.equal(walls.length,2)
 assert.ok(at(-2,.4)[1]<east.p[1])
 assert.ok(!walls.some(q=>q.every(([x,y])=>y<east.p[1])))
})
