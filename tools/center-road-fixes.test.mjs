import assert from 'node:assert/strict'
import {test} from 'node:test'
import {centerUnderpass,centerUnderpassInterior,pozaruTurningRing,pleseJunctionRing,pleseGore} from '../src/center-road-fixes.js'
import {pointIn,bounds,distancePath} from '../src/geo.js'
import {walkingGraph} from '../src/pedestrian-trips.js'
test('underpass has connected endpoints and grade-separated centre',()=>{
 const A=centerUnderpass.pts[0],B=centerUnderpass.pts[1]
 assert.equal(centerUnderpassInterior(A),false);assert.equal(centerUnderpassInterior(B),false)
 assert.equal(centerUnderpassInterior([(A[0]+B[0])/2,(A[1]+B[1])/2]),true)
 assert.equal(centerUnderpassInterior([190,-5]),false)
 const l={...centerUnderpass,tunnel:true,w:3,...distancePath(centerUnderpass.pts)}
 const west={k:'cycleway',w:3,...distancePath([[170,-9.4],A])},east={k:'cycleway',w:3,...distancePath([B,[210,-11.8]])}
 const graph=walkingGraph([west,l,east],[160,-20,220,10],.4,()=>true)
 const start=graph.sources.get(west)[0],goal=graph.sources.get(east).at(-1),seen=new Set([start]),queue=[start]
 while(queue.length){const v=queue.shift();for(const n of graph.nodes[v].edges.keys())if(!seen.has(n)){seen.add(n);queue.push(n)}}
 assert(seen.has(goal))
})
test('turning head and widened junction cover actual ground shapes',()=>{
 assert(pointIn([-202,-201],pozaruTurningRing))
 assert(!pointIn([-189,-201],pozaruTurningRing))
 assert(pointIn([-108,391],pleseJunctionRing))
 assert(pointIn([-105,391],pleseGore))
})
test('underpass inclines converge to estimated lower floor, not road grade',async()=>{
 const {centerUnderpassRamps,centerUnderpassRampHeight}=await import('../src/center-road-fixes.js')
 const H=()=>330.5
 for(const r of centerUnderpassRamps){
  assert.equal(centerUnderpassRampHeight(r.axis[0],H),330.5)
  assert.ok(centerUnderpassRampHeight(r.axis.at(-1),H)<328)
  const mid=r.axis[1]
  assert.ok(centerUnderpassRampHeight(mid,H)>327.2&&centerUnderpassRampHeight(mid,H)<330.5)
 }
 assert.equal(centerUnderpassRampHeight([190,-10.6],H),null)
})
test('underpass is painted before the real road and its curb, never on final markings layer',async()=>{
 const fs=await import('node:fs/promises')
 const source=await fs.readFile(new URL('../src/ground.js',import.meta.url),'utf8')
 const excavation=source.indexOf('paintCenterRoadFixes(a,"underpass",list.filter(mainRoad))')
 const road=source.indexOf('for(const l of list.filter(mainRoad).sort((a,b)=>a.w-b.w))road(l,1)')
 const curb=source.indexOf('[784325667,1370663845,1582479119,1582479120].includes(l.id)')
 assert(excavation>=0&&curb>excavation&&road>curb)
 const {paintCenterRoadFixes}=await import('../src/center-road-fixes.js')
 const draw=[]
 const a={point:(x,y)=>[x,y],s:6,P:{road:'#aaaabb',snow:'#ffffff',pave:'#dddddd',park:'#aabbcc',leaf:'#527972'},poly:()=>draw.push('poly'),line:()=>draw.push('line'),bounds:[155,-34,216,-4],cam:{S:1,C:0,height:()=>330.5}}
 paintCenterRoadFixes(a,'underpass');assert.ok(draw.length>30)
 draw.length=0;paintCenterRoadFixes(a,'markings');assert.equal(draw.length,0)
})
test('the concrete headwall supports the whole transverse railing and aligned mouth',async()=>{
 const {centerUnderpassRamps,centerUnderpassHeadwall}=await import('../src/center-road-fixes.js')
 for(const r of centerUnderpassRamps){
  const g=centerUnderpassHeadwall(r)
  assert(g.mid>0&&g.mid<1)
  assert(g.mid-g.jamb/g.L>0&&g.mid+g.jamb/g.L<1)
  assert(g.jamb>g.opening&&g.front>0&&g.back<0)
  assert.deepEqual(g.at(0),r.rail[0])
  assert(Math.hypot(g.at(1)[0]-r.rail[1][0],g.at(1)[1]-r.rail[1][1])<1e-8)
  const p=g.at(g.mid),q=r.axis.at(-1)
  assert(Math.hypot(p[0]-q[0],p[1]-q[1])<.7)
 }
})
test('curved roadside barriers and shoulder are part of the graded roadway, not standalone screens',async()=>{
 const fs=await import('node:fs/promises')
 const {centerUnderpassRamps,centerUnderpassShoulder,centerUnderpassRailPath}=await import('../src/center-road-fixes.js')
 const {cityData}=await import('../src/geo.js')
 const raw=JSON.parse(await fs.readFile(new URL('../data/city.json',import.meta.url),'utf8'))
 const sq=JSON.parse(await fs.readFile(new URL('../data/square.json',import.meta.url),'utf8'))
 const roads=cityData(raw,sq).lines.filter(l=>['primary','secondary','trunk','residential'].includes(l.k))
 for(const r of centerUnderpassRamps){
  assert(r.railPath.length>5)
  const shoulder=centerUnderpassShoulder(r,roads)
  assert.equal(shoulder.length,centerUnderpassRailPath(r).length)
  for(const {outer,inner} of shoulder)assert(Math.hypot(outer[0]-inner[0],outer[1]-inner[1])<12)
  // Parapet enters the real ramp mouth with both headwall endpoints on the curve.
  assert(r.railPath.some(p=>p===r.rail[0]||Math.hypot(p[0]-r.rail[0][0],p[1]-r.rail[0][1])<.001))
  assert(r.railPath.some(p=>Math.hypot(p[0]-r.rail[1][0],p[1]-r.rail[1][1])<.001))
 }
})
