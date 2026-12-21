import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {shellCanopy,shellPoint,shellTrees,shellForecourt,shellTotem,shellPrazskaEdge,shellInteriorAxes} from '../src/prazska-front.js'
import {pointIn} from '../src/geo.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
const city=prepareCity(read('city'),read('square'))
const t=transportDetails(city.lines,city.props,city.buildings,city.zones)
test('Shell has an orthophoto-aligned canopy beside the shop and outside Pražská',()=>{
 const shop=city.buildings.find(b=>b.id===260571535)
 const roads=city.lines.filter(l=>l.name==='Pražská'&&l.b[1]<-1760&&l.b[3]>-1795)
 assert.ok(roads.length)
 const {halfWidth:w,halfDepth:d}=shellCanopy
 assert.ok(shellPoint(w,0)[1]<shellPoint(-w,0)[1]-10)
 for(let u=-w;u<=w;u+=.25)for(let v=-d;v<=d;v+=.25){
  const p=shellPoint(u,v)
  assert.ok(!pointIn(p,shop.rings[0]))
  assert.ok(!roads.some(l=>l.pavement?.some(r=>pointIn(p,r[0]))))
 }
})
test('selected crowns stay off the roads and Shell apron',()=>{
 const clear=furnitureClearance(city.lines,t.crossings,city.buildings,city.zones,t.lamps)
 for(const [x,y,h] of shellTrees)assert.ok(clear.tree([x,y],h*.38))
})
test('Shell has one paved forecourt with both mouths and a grass island outside traffic',()=>{
 const z=city.zones.find(q=>q.id===shellForecourt.id)
 assert.equal(z.noAutoParking,true)
 assert.equal(z.rings.length,2)
 const [apron,island]=z.rings
 const pavement=p=>pointIn(p,apron)&&!pointIn(p,island)
 for(const p of [[-159,-1804],[-126,-1798],[-104,-1740],[-116,-1735]])assert.ok(pavement(p),p.join(','))
 assert.ok(pointIn(shellTotem.position,island))
 assert.ok(!pointIn(shellTotem.position,shellPrazskaEdge))
 assert.ok(city.lines.filter(l=>shellInteriorAxes.has(l.id)).every(l=>l.detail?.[4]===1))
 const clear=furnitureClearance(city.lines,t.crossings,city.buildings,city.zones,t.lamps)
 assert.ok(clear.tree(shellTotem.position,.78))
})
