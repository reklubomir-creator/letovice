import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {geo} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {documentedLighting} from '../src/public-lighting.js'

const get=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=get('city'),square=get('square')
const fixtures=prepareCity(city,square)
const roadById=new Map(fixtures.lines.map(l=>[l.id,l]))
function streets(data){return transportDetails(data.lines,data.props,data.buildings,data.zones)}

test('documented spans are bounded and the map no longer guesses on unrelated roads',()=>{
 const t=streets(fixtures),lamps=t.lamps
 const estimates=lamps.filter(l=>l.source==='estimated')
 assert.ok(estimates.length>140&&estimates.length<220)
 for(const name of ['Pražská','Purkyňova','Rekreační'])assert.ok(estimates.some(l=>l.name===name))
 for(const [id,spans] of documentedLighting){
  const road=roadById.get(id)
  assert.ok(road)
  for(const [a,b] of spans)assert.ok(a>=0&&b>a&&b<=road.len+.1,[id,a,b,road.len])
 }
 const clear=furnitureClearance(fixtures.lines,t.crossings,fixtures.buildings,fixtures.zones)
 for(let i=0;i<lamps.length;i++){
  const l=lamps[i]
  assert.ok(clear.lamp(l.p),JSON.stringify(l))
  for(let j=0;j<i;j++)assert.ok(Math.hypot(l.p[0]-lamps[j].p[0],l.p[1]-lamps[j].p[1])>=9.99)
  if(l.source==='estimated')assert.ok(documentedLighting.get(l.id)?.some(([a,b])=>l.dist>=a&&l.dist<=b))
 }
 const known=geo([16.5768515,49.5469945])
 assert.ok(lamps.some(l=>l.source==='osm'&&Math.hypot(l.p[0]-known[0],l.p[1]-known[1])<.02))
 assert.equal(lamps.filter(l=>l.source==='decoration').length,12)
 assert.equal(t.garlands.length,1) // Photographed blue stars replace the former eastern spans.
})

test('an explicit unlit road stays unlit even if it is in the tender map',()=>{
 const id=26438564
 const data=prepareCity(city,square,{[id]:{lit:'no'}})
 const lamp=streets(data).lamps
 assert.ok(!lamp.some(l=>l.source==='estimated'&&l.id===id))
 assert.ok(lamp.some(l=>l.source==='estimated'&&l.name==='Pražská'))
})
