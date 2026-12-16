import test from 'node:test'
import assert from 'node:assert/strict'
import {wgs,distancePath} from '../src/geo.js'
import {directionAllowed,roadAccess,routeRules,routeSpeed,sharedSwitches,switchLimit,switchSpawnClear,networkMatcher,railSpeedProfile} from '../src/osm-traffic.js'
import {compactTransport} from './osm-transport-data.mjs'
const way=(pts,tags)=>({coords:pts.map(wgs),tags})
test('unambiguous restrictions affect only simulated matching routes',()=>{
 const roads={1:way([[-20,0],[0,0]],{oneway:'yes',maxspeed:'30'}),2:way([[0,0],[0,20]],{}),3:way([[0,0],[20,0]],{})}
 const apply=routeRules(roads,[{id:7,from:1,to:2,coord:wgs([0,0]),kind:'no_right_turn'}])
 const banned=apply(distancePath([[-20,0],[0,0],[0,20]]))
 assert.ok(banned.osmRules.reasons.includes('restriction:7'))
 assert.ok(!apply(distancePath([[-20,0],[0,0],[20,0]])).osmRules.reasons.length)
 assert.ok(apply(distancePath([[0,0],[-20,0]])).osmRules.reasons.includes('oneway'))
 assert.equal(routeSpeed(banned,4,18),30/3.6)
 assert.equal(directionAllowed({oneway:'-1'},1),false)
 assert.equal(roadAccess({access:'private',motorcar:'yes'}),true)
})
test('rail speeds and switches use connected mapped geometry',()=>{
 const t=distancePath([[-50,0],[50,0]]),other=distancePath([[0,-50],[0,50]])
 railSpeedProfile(t,networkMatcher({1:way([[-50,0],[50,0]],{maxspeed:'36'})}))
 assert.equal(routeSpeed(t,20,45),10)
 const sw=sharedSwitches([t,other],[{id:1,coord:wgs([0,0])}])
 assert.equal(sw.length,1)
 assert.equal(switchLimit({key:'a',track:0,at:0,reverse:false,count:2},[{key:'b',track:1,at:50,reverse:false,count:2}],sw,[100,100]),36)
 assert.equal(switchSpawnClear({track:0,at:50,reverse:false,count:2},[{track:1,at:50,reverse:false,count:2}],sw,[100,100]),false)
 assert.equal(sharedSwitches([t,distancePath([[-50,4],[50,4]])],[{id:1,coord:wgs([0,0])}]).length,0)
})
test('export retains simple turn restrictions and real switch incidence',()=>{
 const node={1:{coord:wgs([-20,0])},2:{coord:wgs([0,0]),tags:{railway:'switch'}},3:{coord:wgs([0,20])},4:{coord:wgs([20,0])}}
 const way={10:{nodes:[1,2],tags:{highway:'residential'}},11:{nodes:[2,3],tags:{highway:'residential'}},20:{nodes:[1,2,4],tags:{railway:'rail'}},21:{nodes:[2,3],tags:{railway:'rail',service:'siding'}}}
 const members=[['way',10,'from'],['node',2,'via'],['way',11,'to']]
 const relation={1:{tags:{type:'restriction',restriction:'no_right_turn'},members},2:{tags:{type:'restriction',restriction:'no_right_turn','restriction:conditional':'no_right_turn @ (Mo-Fr)'},members}}
 const x=compactTransport({node,way,relation})
 assert.equal(x.restrictions.length,1);assert.equal(x.switches.length,1);assert.equal(x.switches[0].branches,3)
})
