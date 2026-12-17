import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pharmacyFrontEdge,facadeGarlandPlacement} from '../src/buildings.js'
import {geo} from '../src/geo.js'

test('pharmacy of the Brothers faces the Masaryk square in the ground plan',()=>{
 const city=JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url)))
 const square=JSON.parse(readFileSync(new URL('../data/square.json',import.meta.url))).square.map(geo)
 const raw=city.buildings.find(b=>b[0]===113988508)[3][0]
 const ring=Array.from({length:raw.length/2},(_,i)=>[raw[i*2]/10,raw[i*2+1]/10])
 const j=pharmacyFrontEdge(113988508),a=ring[j],b=ring[(j+1)%ring.length]
 const midpoint=[(a[0]+b[0])/2,(a[1]+b[1])/2]
 const squareCentroid=square.reduce((p,q)=>[p[0]+q[0]/square.length,p[1]+q[1]/square.length],[0,0])
 assert.equal(j,5)
 // Ring is clockwise in the local east/south axes; outward normal is (dy,-dx).
 assert.ok((b[1]-a[1])*(squareCentroid[0]-midpoint[0])-(b[0]-a[0])*(squareCentroid[1]-midpoint[1])>0)
 assert.equal(pharmacyFrontEdge(113988631),0)
 assert.equal(pharmacyFrontEdge(0),null)
})
test('garlands on both pharmacy buildings clear signs and remain inside facade',()=>{
 for(const s of [.85,1.55,3,8])for(const [id,h,levels] of [[113988508,6*s,2],[113988631,10*s,4]]){
  const hw=h/levels,{y,bend}=facadeGarlandPlacement(id,h,hw,s)
  assert.ok(y-.29*s>=-h)
  const lowest=y+bend+.35*s
  // Highest relevant ground-floor signage lies near the top of the ground floor.
  assert.ok(lowest<-(id===113988508?.55*h:1.10*hw))
 }
 const baseline=facadeGarlandPlacement(42,12,4,2)
 assert.deepEqual(baseline,{y:-4*.94,bend:Math.min(2*.84,4*.18)})
})
