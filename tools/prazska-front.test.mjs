import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails,furnitureClearance} from '../src/topology.js'
import {shellCanopy,shellPoint,shellTrees,shellForecourt,shellTotem,shellPrazskaPavement,shellMouthFlares,shellInteriorAxes,shellNorthUnmarked,shellNorthExitSigns} from '../src/prazska-front.js'
import {pointIn} from '../src/geo.js'
import {shellStalls} from '../src/shell-stalls.js'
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
 assert.equal(z.rings.length,1)
 const [apron]=z.rings
 const pavement=p=>pointIn(p,apron)||shellMouthFlares.some(ring=>pointIn(p,ring))
 for(const p of [[-159,-1804],[-126,-1798],[-104,-1740],[-116,-1735]])assert.ok(pavement(p),p.join(','))
 assert.ok(!pavement(shellTotem.position))
 assert.ok(!pavement([-148.5,-1790.5])) // grass and footway, not a second strip of asphalt
 assert.ok(!shellMouthFlares.some(ring=>pointIn(shellTotem.position,ring)))
 assert.ok(city.lines.filter(l=>shellInteriorAxes.has(l.id)).every(l=>l.detail?.[4]===1))
 const clear=furnitureClearance(city.lines,t.crossings,city.buildings,city.zones,t.lamps)
 assert.ok(clear.tree(shellTotem.position,.78))
})

test('Shell asphalt tapers through the Pražská join rather than stepping outward',()=>{
 const A=city.lines.find(l=>l.id===1282828219),B=city.lines.find(l=>l.id===1282828220)
 const r=shellPrazskaPavement(A),q=shellPrazskaPavement(B)
 assert.deepEqual(r[r.length/2-1],q[0])
 assert.deepEqual(r[r.length/2],q.at(-1))
 const inside=(p,r)=>pointIn(p,r)
 assert.ok([r,q].some(r=>inside([-162,-1804],r))&&inside([-162,-1804],shellMouthFlares[0]))
 assert.ok(inside([-120,-1732],q)&&inside([-120,-1732],shellMouthFlares[1]))
 assert.equal(shellPrazskaPavement(city.lines.find(l=>l.id===47198393)),undefined)
})

test('The north Shell exit is unmarked and south Havírna crossing remains visible',()=>{
 const old=t.zebras.find(shellNorthUnmarked)
 assert.ok(old)
 assert.ok(t.zebras.some(z=>Math.hypot(z.x+111.51,z.y+1732)<1&&!shellNorthUnmarked(z)))
 const exit=city.lines.find(l=>l.id===26376534)
 assert.equal(exit.detail[4],1)
 assert.equal(shellNorthExitSigns.length,2)
 for(const p of shellNorthExitSigns)assert.ok(!pointIn(p,shellMouthFlares[0]))
})
test('The surveyed stand roofs are north of the exit and clear of buildings, road and sidewalk',()=>{
 assert.equal(shellStalls.length,2)
 const clear=furnitureClearance(city.lines,t.crossings,city.buildings,city.zones,t.lamps)
 for(const st of shellStalls){
  for(const [i,p] of st.ring.entries()){
   const q=st.ring[(i+1)%st.ring.length]
   for(let j=0;j<=16;j++){
    const a=p.map((v,k)=>v+(q[k]-v)*j/16)
    assert.ok(a[1]<-1816&&clear.tree(a,.15),a.join(','))
    assert.ok(!shellMouthFlares.some(ring=>pointIn(a,ring)))
   }
  }
  assert.ok(st.height+st.ridge<4)
 }
 const [a,b]=shellStalls
 assert.ok(a.ring.every(p=>!pointIn(p,b.ring))&&b.ring.every(p=>!pointIn(p,a.ring)))
})
