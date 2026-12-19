import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {camera,wgs} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {makeSearch} from '../src/places.js'
import {drawRybnikyNativity,paintRybnikyFigures,rybnikyFacesCamera,rybnikyFigures,rybnikyNativity,rybnikyPoint} from '../src/rybniky-nativity.js'

const data=name=>JSON.parse(read('data/'+name+'.json'))
test('Rybníky has a searchable independent nativity with clearance at the marked junction',()=>{
 const scene=prepareCity(data('city'),data('square'))
 const {crossings,lamps}=transportDetails(scene.lines,scene.props,scene.buildings,scene.zones)
 const clear=furnitureClearance(scene.lines,crossings,scene.buildings,scene.zones,lamps)
 assert.ok(clear.prop(rybnikyNativity.p,2))
 for(const u of [-1.8,1.8])for(const v of [-.8,.8])assert.ok(clear.prop(rybnikyPoint(u,v),.15))
 const [lng,lat]=wgs(rybnikyNativity.p)
 assert.ok(lng>16.5666&&lng<16.5668&&lat>49.5481&&lat<49.5484)
 const p=makeSearch(scene,data('search')).search('pohyblivý betlém')[0]
 assert.equal(p?.id,'betlem-rybniky')
 assert.deepEqual(p.ids,[rybnikyNativity.id])
 assert.ok(!scene.buildings.some(b=>b.id===p.ids[0]))
})
test('the miniature has selectable opaque surfaces at all four bearings',()=>{
 for(const q of [.85,1.85,2.85,3.85]){
  const cam=camera(()=>329,q),origin=cam.proj(...rybnikyNativity.p)
  const a={cam,s:5,P:{shadow:'#172635',snow:'#ebf4ff'},t:.4,hits:[],visible:()=>true,poly(){},line(){},spark(){},shadow(){},add:(y,draw)=>draw(),
   point:(...p)=>cam.proj(...p).map((u,i)=>(u-origin[i])*5+100)}
  drawRybnikyNativity(a)
  assert.ok(a.hits.length>=4)
  assert.ok(a.hits.every(([id,vertices])=>id===rybnikyNativity.id&&vertices.flat().every(Number.isFinite)))
  assert.equal(a.surfacePicks[0].id,rybnikyNativity.id)
 }
})
test('figures move only with animation enabled and stay inside the viewing side',()=>{
 assert.notDeepEqual(rybnikyFigures(0,true),rybnikyFigures(2,true))
 assert.deepEqual(rybnikyFigures(0,false),rybnikyFigures(2,false))
 assert.ok(rybnikyFacesCamera(camera(()=>329,.85)))
 assert.ok(!rybnikyFacesCamera(camera(()=>329,2.85)))
 const coordinates=[],cam=camera(()=>329,.85),focus=cam.proj(...rybnikyNativity.p)
 const M={w:400,h:400,z:9,cam,config:{motion:true,future:false},
  screen:(...p)=>cam.proj(...p).map((v,i)=>(v-focus[i])*9+200),
  c:{save(){},restore(){},clip(){},beginPath(){},closePath(){},moveTo(){},lineTo(){},arc:(...p)=>coordinates.push(p),fill(){}}}
 paintRybnikyFigures(M,2)
 assert.equal(coordinates.length,4)
 assert.ok(coordinates.flat().every(Number.isFinite))
 M.config.future=true
 paintRybnikyFigures(M,3)
 assert.equal(coordinates.length,4)
})
