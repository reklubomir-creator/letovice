import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {furnitureClearance,prepareCity,transportDetails} from '../src/topology.js'
import {coords} from '../src/geo.js'
import {podlesiBankTrees} from '../src/podlesi-front.js'
import {westOfRailRoofs} from '../src/west-of-rail.js'

const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
const base=read('city'),city=prepareCity(base,read('square'))
const details=transportDetails(city.lines,city.props,city.buildings,city.zones)
const clearance=furnitureClearance(city.lines,details.crossings,city.buildings,city.zones,details.lamps)

test('verified Podlesí crowns stay on the green strip clear of roads, river and rail',()=>{
 assert.equal(podlesiBankTrees.length,4)
 const road=city.lines.find(l=>l.id===147025592)
 assert.deepEqual(road.pts,coords(base.lines.find(l=>l[0]===road.id)[4]))
 for(const [x,y,h,pine] of podlesiBankTrees){
  const i=road.pts.findIndex(p=>p[1]>y),a=road.pts[i-1],b=road.pts[i]
  const axis=a[0]+(b[0]-a[0])*((y-a[1])/(b[1]-a[1]))
  assert.ok(x>axis+6&&y>480&&y<620)
  assert.ok(!pine&&clearance.tree([x,y],h*.38),`${x},${y} clearance`)
 }
})
test('Podlesí roof tint applies only to the verified northern footprint of the adjoining pair',()=>{
 const dark=city.buildings.find(b=>b.id===113989935), warm=city.buildings.find(b=>b.id===113988489)
 assert.ok(dark.b[1]<warm.b[1]&&dark.b[3]>=warm.b[1])
 assert.equal(westOfRailRoofs.get(dark.id),'#59616a')
 assert.equal(westOfRailRoofs.get(warm.id),'#8f5d4f')
})
