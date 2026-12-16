import test from 'node:test'
import assert from 'node:assert/strict'
import {metres,storeys,gabledRoof,buildingAttributes,mappedEntrances} from '../src/osm-buildings.js'
import {wgs} from '../src/geo.js'
import {compactBuildings,compactRailSignals} from './osm-building-data.mjs'
import {manualBuildingProfile} from '../src/building-types.js'
const ring=[[0,0],[12,0],[12,6],[0,6]],b={rings:[ring],roof:[]}
test('mapped roof and total height do not double count',()=>{
 const data=buildingAttributes(b,{attributes:{height:'9 m','building:levels':'2','roof:shape':'gabled','roof:height':'3'},entrances:[{coord:wgs([4,0])}]})
 assert.equal(data.wall,6);assert.equal(data.levels,2);assert.equal(data.flat,false)
 assert.equal(data.mesh[1].length,4);assert.ok(Math.abs(data.entrances[0][0]-2/3)<1e-6)
 assert.equal(buildingAttributes(b,{attributes:{height:'8','roof:shape':'flat'} }).wall,8)
 assert.equal(buildingAttributes(b,{attributes:{height:'9'}},true),null)
 assert.ok(manualBuildingProfile(849119749));assert.equal(metres('3;4'),null);assert.equal(storeys('2.5'),null)
})
test('unverified doors and unsupported roofs retain prior geometry',()=>{
 assert.equal(mappedEntrances(ring,[{coord:wgs([5,3])}]),null)
 assert.equal(gabledRoof([[[0,0],[12,0],[10,6],[0,6]]]),null)
 assert.equal(buildingAttributes(b,{attributes:{'roof:shape':'gambrel'}}).mesh,null)
})
test('compact sidecar uses linked source nodes only',()=>{
 const c=compactBuildings({node:{2:{coord:[16.57,49.54],tags:{entrance:'main'}},3:{coord:[16.58,49.54],tags:{entrance:'yes'}}},way:{1:{tags:{building:'yes',height:'9'},nodes:[2]}},relation:{}},'local')
 assert.equal(c.buildings[1].entrances.length,1);assert.equal(c.buildings[1].attributes.height,'9')
})

test('regional extract retains linked signal node and rail geometry',()=>{
 const objects={node:{1:{coord:[16.57,49.54],tags:{railway:'signal','railway:signal:main':'CZ-D1:hlavni_navestidlo'}},2:{coord:[16.57,49.55],tags:{}}},way:{5:{nodes:[1,2],tags:{railway:'rail'}},6:{nodes:[1,3],tags:{railway:'rail'}}}}
 const result=compactRailSignals(objects)
 assert.equal(result.length,2);assert.equal(result[1].id,5);assert.deepEqual(result[1].geometry,[{lon:16.57,lat:49.54},{lon:16.57,lat:49.55}])
})
