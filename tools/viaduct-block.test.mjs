import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {artsSchoolVolumes,artsCourtyardInfill,viaductSolarRoof,solarPanelQuads,viaductSolarId,viaductBlockTrees,viaductYardSurfaces,havelBrickLinks} from '../src/viaduct-block.js'

const data=name=>JSON.parse(read('data/'+name+'.json'))
const city=prepareCity(data('city'),data('square'))
test('school retains its exact public frontage and two tall red arms, but not a tall wing on Tyršova',()=>{
 const b=city.buildings.find(o=>o.id===113988539),r=b.rings[0],v=artsSchoolVolumes(r,b.roof)
 const edge=v.edges.indexOf(8)
 assert.deepEqual(v.main.slice(edge,edge+2),r.slice(8,10))
 assert.ok(pointIn([-163,12],v.main))
 assert.ok(pointIn([-143,17],v.lower))
 assert.ok(!pointIn([-143,17],v.main))
 assert.ok(!pointIn([-154,22],artsCourtyardInfill(r)))
 const xyz=v.roof[0]
 assert.ok(xyz.some((v,i)=>i%3===0&&v===-1614&&xyz[i+1]===129&&xyz[i+2]===54))
 assert.ok(!xyz.some((v,i)=>i%3===0&&v===-1443&&xyz[i+1]===223))
 assert.ok(v.roof[1].every(f=>f.length>=3&&f.every(i=>i>=0&&i<xyz.length/3)))
})
test('roof-mounted panel cells occupy a strip instead of the full long roof',()=>{
 const b=city.buildings.find(o=>o.id===viaductSolarId),[xyz,faces]=viaductSolarRoof(b.rings[0])
 const roof=faces[0].map(i=>xyz.slice(3*i,3*i+3))
 const q=solarPanelQuads(roof)
 assert.equal(q.length,24)
 assert.ok(q.flat(2).every(Number.isFinite))
 assert.ok(q.flat().every(p=>p[2]>0&&p[2]<12.5))
 assert.deepEqual(solarPanelQuads(roof.slice(0,3)),[])
})
test('yard trees have clearance from traffic and colors only tint existing foot and service paths',()=>{
 const t=transportDetails(city.lines,city.props,city.buildings,city.zones)
 const clear=furnitureClearance(city.lines,t.crossings,city.buildings,city.zones,t.lamps)
 for(const [x,y,h] of viaductBlockTrees){
  assert.ok(clear.tree([x,y],h*.38))
  assert.ok(viaductYardSurfaces.some(z=>z.k==='garden'&&pointIn([x,y],z.ring)))
 }
 for(const id of havelBrickLinks)assert.ok(['footway','service'].includes(city.lines.find(l=>l.id===id)?.k))
 assert.ok(viaductYardSurfaces.every(z=>['paved','garden'].includes(z.k)))
})
