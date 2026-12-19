import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {parkedVehicles} from '../src/vehicle-life.js'
import {tyrsovaAxis,tyrsovaParking,tyrsovaWalks,tyrsovaHedges} from '../src/tyrsova-centre.js'
import {tyrsovaBellLamp} from '../src/tyrsova-centre-paint.js'
import {drawMasarykStatue,masarykStatue} from '../src/masaryk-statue.js'
import {drawIceWindowSign} from '../src/ice-window.js'
import {places} from '../src/places.js'

const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=prepareCity(data('city'),data('square'))
const tr=city.transport=transportDetails(city.lines,city.props,city.buildings,city.zones)
const insideBuilding=p=>city.buildings.some(b=>p[0]>=b.b[0]&&p[0]<=b.b[2]&&p[1]>=b.b[1]&&p[1]<=b.b[3]&&b.rings.some(r=>pointIn(p,r)))
test('reviewed north Tyršova has freestanding bells on both sides, clear of the street, hedges and stání',()=>{
 const lamps=tr.lamps.filter(l=>l.source==='tyrsova-bell')
 const clearance=furnitureClearance(city.lines,tr.crossings,city.buildings,city.zones)
 for(const side of [-1,1])assert.ok(lamps.filter(l=>l.side===side).length>=5)
 for(const l of lamps){
  const [x,y]=l.p
  assert.ok(clearance.lamp(l.p))
  assert.ok((x-tyrsovaAxis(y)[0])*l.side>5.5)
  assert.ok(!pointIn(l.p,tyrsovaParking.ring))
  for(const z of tyrsovaHedges)if(z.side===l.side&&y>=z.a&&y<=z.b)
   assert.ok(Math.abs(tyrsovaAxis(y,z.offset*z.side)[0]-x)>.40)
 }
 const bikes=city.lines.filter(l=>tyrsovaWalks.some(w=>w.id===l.id))
 assert.equal(bikes.length,2)
 assert.ok(bikes.every(l=>l.pts.every(p=>!insideBuilding(p))))
 const bays=parkedVehicles(city).filter(v=>v.lot===tyrsovaParking.id)
 assert.equal(bays.length,tyrsovaParking.bays.length)
 for(const bay of bays){
  assert.ok(bay.x<tyrsovaAxis(bay.y)[0]-12)
  assert.ok(Math.abs(Math.cos(bay.angle))>.9)
 }
})
test('warm road lamps and cool bell outlines render from four headings and glow only at low light',()=>{
 for(let angle=0;angle<7;angle+=Math.PI/2)for(const t of [0,.9]){
  const ink=[],glows=[]
  tyrsovaBellLamp({cam:{C:Math.cos(angle),S:Math.sin(angle)},s:5,t,P:{ink:'#253049',dark:'#293047',stone:'#878c7d'},line:(p,c)=>ink.push([p,c]),ellipse:()=>{},glow:(...a)=>glows.push(a)},50,75,25,-1)
  assert.ok(ink.some(([p,c])=>p.length>20&&(t===0?c==='#33496f':c==='#233b78')))
  assert.equal(glows.length,t===0?0:2)
 }
})
test('Masaryk statue stands in the school garden, clears the street and exposes its map-card hit id',()=>{
 const {position:p,id}=masarykStatue
 assert.ok(pointIn(p,city.zones.find(z=>z.id===1454405227).rings[0]))
 assert.ok(!insideBuilding(p)&&tyrsovaAxis(p[1])[0]-p[0]>8)
 assert.ok(places.some(a=>a.id==='masaryk-socha'&&a.ids.includes(id)))
 const faces=[]
 const draws=[],ink=[]
 drawMasarykStatue({s:9,cam:{height:()=>329},point:(x,y,z)=>[x*9,y*9-z*8],visible:()=>true,zbuf:{face:(id,pts)=>{faces.push({id,pts});return 1}},P:{shadow:'#413f56',ink:'#282333'},t:.5,add:(_,f)=>draws.push(f),paint:(_,f)=>f(),poly:(_,fill,outline)=>ink.push([fill,outline])})
 assert.ok(faces.length>70&&faces.every(x=>x.id===id));draws.forEach(f=>f())
 assert.ok(ink.every(([fill,outline])=>/^#[0-9a-f]{6}$/.test(fill)&&/^#[0-9a-f]{8}$/.test(outline)))
})
test('the ice-cream frontage has two brand lines and three individually lit menu borders',()=>{
 const labels=[],chains=[],glows=[],noop=()=>{}
 const c={save:noop,restore:noop,beginPath:noop,rect:noop,clip:noop,fillRect:noop,strokeText:noop,fillText:name=>labels.push(name)}
 drawIceWindowSign({c,s:3,t:1,line:pts=>chains.push(pts),glow:(...args)=>glows.push(args)},{X:8,R:noop,G:noop,tone:x=>x})
 assert.deepEqual(labels,['ZMRZLINA','LETOVICE'])
 assert.equal(chains.filter(p=>p.length===5&&p[0][0]===p[4][0]&&p[0][1]===p[4][1]).length,3)
 assert.ok(glows.length>20)
})
