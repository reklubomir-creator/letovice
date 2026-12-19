import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {makeSearch} from '../src/places.js'
import {pointIn} from '../src/geo.js'
import {ceskaFronts,drawCeskaFront,ceskaFenceSettings,ceskaFrontPoint} from '../src/ceska-front.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'

const data=name=>JSON.parse(read('data/'+name+'.json')),m=prepareCity(data('city'),data('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
const search=makeSearch(m,data('search'))
test('Česká anchors storefronts and further addresses without confusing the fishing shop and the club',()=>{
 for(const [term,id,building] of [['rybářské potřeby','rybarske-potreby-ceska',113989081],['ikebana','ikebana-ceska',113989661],['rybářský domeček','rybarsky-domecek-ceska',412609138],['straka barber','straka-barber-ceska',113989391],['ferrokont','ferrokont-ceska',113989251],['autoservis foler','foler-ceska',113988503],['technické služby letovice','technicke-sluzby-ceska',113989330]]){
  const found=search.search(term).find(p=>p.id===id)
  assert.ok(found?.ids.includes(building),term)
  assert.ok(found.sources.length)
  assert.ok(pointIn([found.x,found.y],m.buildings.find(b=>b.id===building).rings[0]),id)
 }
})
test('observed lettering stays on street-facing edges and fences leave the entries open',()=>{
 const clear=pedestrianClearance(m),f=furnitureClearance(m.lines,m.transport.crossings,m.buildings,m.zones,m.transport.lamps)
 const titles=[],a={s:5,c:{fillText:t=>titles.push(t)},P:{shadow:'#172635'},box(){},line(){},poly(){}}
 for(const [id,p] of ceskaFronts){
  const b=m.buildings.find(b=>b.id===id),r=b.rings[0]
  assert.ok(drawCeskaFront(a,b,{j:p.front},{L:75,h:p.H*4.45,shade:.1}))
  assert.equal(drawCeskaFront(a,b,{j:(p.front+1)%r.length},{L:60,h:35,shade:.1}),false)
  for(const entry of buildingEntrances([b],[-400,-180,-220,-70],.36)){
   assert.ok(!clear.inRoad(entry.p)&&clear.safe(entry.p,.36))
  }
  const fence=ceskaFenceSettings.get(id)
  if(fence)for(const [lo,hi] of fence.runs){
   assert.ok(p.doors.every(t=>t<lo||t>hi))
   for(let j=0;j<=8;j++)assert.ok(f.prop(ceskaFrontPoint(r,p.front,lo+(hi-lo)*j/8,fence.offset),.18))
  }
 }
 assert.deepEqual(titles,['RYBÁŘSKÉ POTŘEBY','KVĚTINY ARANŽE'])
})
