import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {pointIn,squareAccessGap,squareAccessWidth} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {marketLamps,pedestrianClearance} from '../src/pedestrian-space.js'
import {isSquareParkAnchor,isSquareRoadAnchor,squareRingLamp,squareRoadLamp,squareRenewalBins,paintSquarePlanters,isConeGrassPlot,squarePlanterLayout,paintSquareDryJets} from '../src/square-renewal.js'

const data=n=>JSON.parse(read('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)

test('new ring fixtures are limited to the public forecourt and leave Christmas anchors in place',()=>{
 const ring=m.square.square,fixtures=m.transport.lamps.filter(({p,source})=>isSquareParkAnchor(p,source,ring))
 assert.equal(fixtures.length,3)
 assert.ok(!isSquareParkAnchor([0,0],'estimated',ring))
 assert.ok(!isSquareParkAnchor([-46.7182,-30.31783],'decoration',ring))
 assert.ok(isSquareRoadAnchor([-46.7182,-30.31783],'decoration',69728072))
 assert.ok(!isSquareRoadAnchor([84.49212,-5.5257],'decoration',69728072))
 const safe=furnitureClearance(m.lines,m.transport.crossings,m.buildings,m.zones)
 const inPlaza=marketLamps.filter(safe.lamp)
 assert.equal(inPlaza.length,4)
 for(const p of inPlaza){
  assert.ok(pointIn(p,ring)&&safe.lamp(p))
  assert.ok(squareAccessGap(p)>squareAccessWidth/2+1.1)
 }
})
test('modern ring lamp stays hollow and the softer halo turns on only in darkness',()=>{
 const paths=[],glows=[],api={line:(...a)=>paths.push(a),glow:(...a)=>glows.push(a),t:0}
 squareRingLamp(api,10,200,30)
 assert.equal(paths.length,3);assert.equal(glows.length,0)
 const rim=paths.at(-1)[0]
 assert.equal(rim.length,21)
 assert.ok(Math.hypot(rim[0][0]-rim.at(-1)[0],rim[0][1]-rim.at(-1)[1])<1e-10)
 assert.ok(rim.some(([x])=>x<9)&&rim.some(([x])=>x>11))
 api.t=.7;squareRingLamp(api,10,200,30)
 assert.equal(glows.length,1)
})
test('low granite walls and inset seats stay within the mapped square beds',()=>{
 const color={park:'#879e9a',snow:'#ebf2ff',shade:'#788696'},figs=[]
 const a={s:4,point:(u,v,z)=>[u*4,(v-z)*4],poly:p=>figs.push(p),P:color,cam:{height:()=>329}}
 const beds=m.square.beds
 for(const ring of beds){
  const cfg=squarePlanterLayout(ring)
  assert.equal(cfg.outer,ring);assert.equal(cfg.seats.length,2)
  assert.ok(cfg.inner.every(p=>pointIn(p,ring)))
  for(const q of cfg.seats)assert.ok(pointIn(q.reduce(([x,y],[u,v])=>[x+u/4,y+v/4],[0,0]),ring))
 }
 paintSquarePlanters(a,beds)
 assert.equal(a.staticDepthFaces.length,beds.filter(r=>!isConeGrassPlot(r)).reduce((sum,r)=>sum+2*r.length,0))
 assert.ok(figs.length>=(beds.length-1)*8+1)
})

test('the approach lanes and crossings stay open alongside the new furniture',()=>{
 const walk=pedestrianClearance(m),{square,benches}=m.square
 for(const p of squareRenewalBins){
  assert.ok(pointIn(p,square)&&!walk.inRoad(p)&&!walk.safe(p,.42))
  assert.ok(squareAccessGap(p)>squareAccessWidth/2+.85)
  assert.ok(benches.every(([x,y])=>Math.hypot(p[0]-x-.9,p[1]-y-.1)>1.3))
 }
 const lines=[],t=.5
 squareRoadLamp({t,line:p=>lines.push(p),glow(){}},0,75,25)
 assert.equal(lines.length,3)
 assert.ok(lines[0].some(([x])=>x>3)&&lines[1].some(([x])=>x< -2))
})

test('the winter fountain is a walkable dry deck, with nozzles at pavement level',()=>{
 const ring=m.square.water,center=ring.reduce(([x,y],[u,v])=>[x+u/4,y+v/4],[0,0])
 assert.ok(pedestrianClearance(m).safe(center,.35))
 const nozzles=[]
 const a={s:4,polygon(){},point:(u,v,z=0)=>{assert.equal(z,0);return [u,v]},poly(){},line(){},ellipse:(x,y)=>nozzles.push([x,y]),
  P:{park:'#879e9a',pave:'#d8e0ee',snow:'#ebf2ff',shade:'#788696'}}
 paintSquareDryJets(a,ring)
 assert.equal(nozzles.length,12)
 assert.ok(nozzles.every(p=>pointIn(p,ring)))
})
