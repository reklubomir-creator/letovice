import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {camera,wgs} from '../src/geo.js'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {halasovaRoad,halasovaFoot,halasovaPoint,halasovaBankTrees,drawHalasovaBridges} from '../src/halasova-bridges.js'

const data=name=>JSON.parse(read('data/'+name+'.json')),m=prepareCity(data('city'),data('square'))
test('Halasova decks stay on independent crossings and stop west of the existing rail gates',()=>{
 const road=m.lines.find(l=>l.id===halasovaRoad.id),foot=m.lines.find(l=>l.id===halasovaFoot.id)
 const details=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const rail=details.crossings.find(c=>c.number==='P6815')
 assert.ok(rail&&rail.intersectingRoadId===road.id)
 assert.equal(road.bridge,0,'whole road must not be excluded from at-grade gate detection')
 assert.equal(foot.bridge,1)
 assert.deepEqual(foot.pts,[halasovaFoot.q,halasovaFoot.p])
 assert.ok(halasovaRoad.q[0]<rail.x-9)
 for(const p of [halasovaRoad.p,halasovaRoad.q]){
  const [a,b]=road.pts
  const dx=b[0]-a[0],dy=b[1]-a[1]
  assert.ok(Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/Math.hypot(dx,dy)<.10)
 }
 const clear=furnitureClearance(m.lines,details.crossings,m.buildings,m.zones,details.lamps)
 for(const [x,y,h] of halasovaBankTrees)assert.ok(clear.tree([x,y],h*.38),String([x,y]))
 assert.ok(wgs(halasovaPoint(halasovaRoad,.5))[1]<wgs(halasovaPoint(halasovaFoot,.5))[1])
})
test('concrete deck sides and two distinct railing styles register opaque geometry at four bearings',()=>{
 const focus=halasovaPoint(halasovaRoad,.5)
 for(let q=0;q<4;q++){
  const cam=camera(()=>334,q),lines=[],origin=cam.proj(...focus)
  const a={s:4,cam,P:{shadow:'#232d3e',dark:'#161b28',snow:'#e9eff7',road:'#778598',edge:'#536174'},t:.4,hits:[],visible:()=>true,poly(){},line:(v,col)=>lines.push([v,col]),point:(...p)=>cam.proj(...p).map((v,i)=>(v-origin[i])*4+120)}
  drawHalasovaBridges(a,m.lines)
  assert.deepEqual(a.surfacePicks.map(p=>p.id),[halasovaRoad.id,halasovaFoot.id])
  assert.ok(a.staticDepthFaces.length>120)
  assert.equal(new Set(lines.map(q=>q[1])).size>=2,true)
  assert.ok(a.staticDepthFaces.flat(2).every(Number.isFinite))
 }
})
