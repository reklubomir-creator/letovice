import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {squareRoadBridge,squareFootBridge,squareSouthBridgeWalk,squareBridgePoint,squareBankRailFootprint,squareWestBankRail} from '../src/square-bridge-layout.js'
import {drawSquareBridges} from '../src/square-bridges.js'
import {riverTerraceId,terracePlace,terraceContains,terracePoint} from '../src/river-terrace.js'
import {makeSearch} from '../src/places.js'
import {camera,along} from '../src/geo.js'
import {pedestrianClearance,marketPines} from '../src/pedestrian-space.js'

const data=n=>JSON.parse(read('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)

test('road span and southern footbridge stay on their original OSM axes; the added sidewalk is clear of the lane',()=>{
 for(const g of [squareRoadBridge,squareFootBridge]){
  const l=m.lines.find(l=>l.id===g.id)
  assert.deepEqual(l.pts,[g.p,g.q])
  assert.equal(l.bridge,1)
  for(const u of [0,.5,1])for(const v of [-g.half,0,g.half])assert.ok(!terraceContains(squareBridgePoint(g,u,v)))
 }
 const path=m.lines.find(l=>l.id===squareSouthBridgeWalk.id)
 assert.equal(path.k,'footway')
 assert.equal(path.bridge,1)
 const clearance=pedestrianClearance(m)
 for(let d=0;d<path.len;d+=.3){
  const [x,y,a,b]=along(path,d)
  for(const v of [-path.w/2,0,path.w/2])assert.ok(!clearance.inRoad([x-b*v,y+a*v])&&!terraceContains([x-b*v,y+a*v]))
 }
})
test('engineering distinction: wide road bridge with pale posts, narrow footbridge with open rails',()=>{
 const cam=camera(()=>329,.33)
 const a={s:4,cam,point:(x,y,z=0)=>cam.proj(x,y,z),visible:()=>true,P:{pave:'#d9d4c8',shade:'#7b8795',snow:'#eef6ff',shadow:'#40556a'},hits:[],poly(){},line(){}}
 drawSquareBridges(a,m.lines,false)
 drawSquareBridges(a,m.lines,true)
 assert.ok(a.staticDepthFaces.length>=12&&a.staticDepthFaces.length<35)
 const road=a.staticDepthFaces.slice(0,12),foot=a.staticDepthFaces.slice(12)
 assert.equal(road.length,12)
 assert.equal(foot.length,4)
 assert.ok(squareRoadBridge.half>4*squareFootBridge.half)
})
test('the work and both crossings have separate searchable cards with sourced information',()=>{
 const index=makeSearch(m,data('search'))
 const terrace=index.lookup(riverTerraceId,...terracePlace,15)
 assert.equal(terrace.id,'dotknout-se-vody')
 assert.match(terrace.text,/posezení.*hladině.*protipovodňovou/)
 assert.equal(index.lookup(0,...terracePoint(3,-9),12).id,terrace.id)
 assert.equal(index.search('dotknout se vody')[0].id,terrace.id)
 assert.equal(index.lookup(squareFootBridge.id,-73,4,12).id,'lavka-svitava')
 assert.equal(index.lookup(squareRoadBridge.id,-69,-27,12).id,'most-namesti')
})

test('the west bank guard follows the shore but leaves both bridge approaches open',()=>{
 const clearance=pedestrianClearance(m),[first,...tail]=squareWestBankRail,last=tail.at(-1),rings=squareBankRailFootprint()
 assert.ok(marketPines.every(p=>!terraceContains(p)))
 assert.equal(rings.length,3)
 for(const p of squareWestBankRail)assert.ok(!clearance.safe(p,.2)&&!clearance.inRoad(p))
 for(const d of [0,.08,.92,1]) for(const side of [-.79,0,.79]){
  const p=squareBridgePoint(squareFootBridge,d,side)
  assert.ok(clearance.safe(p,.32))
 }
 assert.ok(first[1]>squareBridgePoint(squareRoadBridge,0,6.25)[1])
 assert.ok(last[1]<squareBridgePoint(squareFootBridge,0,-1.37)[1])
})


test('road bridge lights are lifted above plaza paint and icicles are fastened along both sides',async()=>{
 const {squareBridgeCurtain,squareRoadBridgeLamps}=await import('../src/square-bridge-layout.js')
 const {drawSquareBridgeLights}=await import('../src/square-bridges.js')
 assert.match(read('src/render.js','utf8'),/ground\(a,data,ctx.trees\);drawSquareBridgeLights\(a,data.lines\);buildings/)
 let strokes=0,bulbs=0
 const a={s:4,t:.9,visible:()=>true,P:{shadow:'#283237'},cam:{height:()=>329},point:(x,y,h)=>[x,y-h],line:()=>strokes++,ellipse:()=>bulbs++,glow(){}}
 drawSquareBridgeLights(a,[{id:squareRoadBridge.id}])
 assert.equal(strokes,4*3+2*(1+33))
 assert.ok(bulbs>120)
 for(const side of [-1,1]){
  const points=squareBridgeCurtain(side),poles=squareRoadBridgeLamps.filter(l=>l.side===side)
  assert.deepEqual([points[0].u,points.at(-1).u],poles.map(p=>p.u))
  assert.ok(points.every(p=>p.v===side*6.16&&Math.abs(p.v)>squareRoadBridge.road&&p.h-p.drop>3.5))
 }
})

test('continuous walking surfaces share exact deck edges at all six joints',async()=>{
 const {squareApproaches,bridgeWalkSeam,squareUnifiedWalkSurfaces}=await import('../src/square-bridge-layout.js')
 assert.equal(squareApproaches.length,6)
 for(const {bridge,side,end,line} of squareApproaches){
  const g=bridge===squareRoadBridge.id?squareRoadBridge:squareFootBridge
  const w=m.lines.find(l=>l.id===line)
  assert.ok(w&&squareUnifiedWalkSurfaces.has(line))
  const seam=bridgeWalkSeam(g,side,end)
  const target=side===0?[-g.half,g.half]:side>0?[g.road,g.half]:[-g.half,-g.road]
  for(const [i,p] of seam.entries())assert.ok(Math.hypot(...p.map((x,j)=>x-squareBridgePoint(g,end,target[i])[j]))<1e-8)
 }
})
