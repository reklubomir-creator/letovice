import {hasJirGarageIds} from '../src/haska-jiraskova-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData} from '../src/geo.js'
import {buildingProfile,garageDoorEdges,estateLevels,inferredGarages,roofGeometry,prepareBuildingTypes} from '../src/building-types.js'
const city=cityData(JSON.parse(readFileSync('data/city.json')),JSON.parse(readFileSync('data/square.json')))
test('identified apartment blocks retain mapped storeys and flat roofs',()=>{
 for(const [id,l] of [[849119749,5],[55936007,5]]){
  const b=city.buildings.find(b=>b.id===id),p=buildingProfile(b)
  assert.equal(p.kind,'apartments');assert.equal(p.levels,l);assert.equal(p.flat,true)
 }
})
test('garage facade is assigned to the side facing the road',()=>{
 const b={id:1,k:'garage',l:0,roof:[],rings:[[[0,0],[3,0],[3,6],[0,6]]],b:[0,0,3,6]}
 const road={k:'service',pts:[[-5,-2],[10,-2]],b:[-5,-2,10,-2]}
 const p=buildingProfile(b)
 assert.equal(p.kind,'garage');assert.equal(p.levels,1);assert.ok(p.H<3.1)
 assert.deepEqual([...garageDoorEdges(b,[road])],[0])
})
test('small chapel is not assigned monumental church model; house stays generic',()=>{
 const b={id:1,k:'chapel',l:0,roof:[],rings:[[[0,0],[3,0],[3,3],[0,3]]]}
 assert.equal(buildingProfile(b).kind,'small-sacred')
 assert.ok(buildingProfile(b).H<5)
 assert.equal(buildingProfile({...b,k:'house'}),null)
})

test('compact and elongated apartment blocks remain distinct at all bearings',()=>{
 const make=(w,h)=>({id:42,k:'apartments',l:5,roof:[],rings:[[[0,0],[w,0],[w,h],[0,h]]]})
 assert.equal(buildingProfile(make(15,15)).subtype,'tower')
 assert.equal(buildingProfile(make(45,12)).subtype,'slab')
 const b=make(45,12);b.rings=b.rings.map(r=>r.map(([x,y])=>[(x-y)*Math.SQRT1_2,(x+y)*Math.SQRT1_2]))
 assert.equal(buildingProfile(b).subtype,'slab')
 assert.equal(buildingProfile({...make(15,15),k:'residential'}).levels,5)
})

test('specific formerly unclassified estate footprints have four storeys and no pitched roof geometry',()=>{
 assert.equal(estateLevels.size,11)
 for(const [id,levels] of estateLevels){
  const b=city.buildings.find(b=>b.id===id)
  assert.ok(b,'missing footprint '+id)
  assert.ok(b.roof.length,'test must cover formerly pitched roofs '+id)
  const p=buildingProfile(b)
  assert.equal(p.kind,'apartments',String(id));assert.equal(p.levels,levels);assert.equal(p.flat,true)
  assert.deepEqual(roofGeometry(b,p),[])
 }
})
test('unlabelled garage bays in identified rows use flat geometry and access doors',()=>{
 assert.equal(inferredGarages.size,10)
 for(const id of inferredGarages){
  const b=city.buildings.find(b=>b.id===id)
  assert.ok(b,'missing footprint '+id)
  const p=buildingProfile(b)
  assert.equal(p.kind,'garage');assert.equal(p.levels,1);assert.deepEqual(roofGeometry(b,p),[])
  assert.ok(garageDoorEdges(b,city.lines).size>0)
 }
 const prepared=prepareBuildingTypes(city)
 for(const b of prepared.buildings.filter(b=>b.profile?.kind==='garage')){
  assert.equal(b.profile.flat,!hasJirGarageIds.has(b.id));assert.ok(b.doorEdges.size>0)
 }
})
test('ordinary small house is not recategorized solely by footprint size',()=>{
 const b={id:1,k:'house',l:1,roof:[[0,0,10],[]],rings:[[[0,0],[3,0],[3,6],[0,6]]]}
 assert.equal(buildingProfile(b),null);assert.equal(roofGeometry(b),b.roof)
})
