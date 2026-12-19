import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pointIn} from '../src/geo.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {familyFrame,familyProfiles,squareFamilyRoutes,familyPeriod,familyDaylight} from '../src/square-family.js'

const get=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(get('city'),get('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
const clear=pedestrianClearance(m),routes=squareFamilyRoutes(m.square,clear)

test('public-square family has two adults and two anonymous children in winter clothes',()=>{
 assert.equal(familyProfiles.length,4)
 assert.deepEqual(familyProfiles.map(p=>p.type),['adult','child','child','adult'])
 assert.deepEqual(familyProfiles.filter(p=>p.winterCoat).map(p=>p.coat),['#22242a','#85888b'])
 for(const profile of familyProfiles)for(const key of ['name','role','photo','address','school'])assert.ok(!(key in profile))
 for(const h of [0,5,8.9,18,21])assert.equal(familyDaylight(h),false)
 for(const h of [9,12,17.9])assert.equal(familyDaylight(h),true)
})
test('continuous walking and return are inside the public square, off the roadway and clear of obstacles',()=>{
 assert.ok(routes.length>=3)
 let visible=0
 for(let t=0;t<routes.length*familyPeriod;t+=.15){
  const scene=familyFrame(routes,t)
  if(!scene.length)continue
  visible++
  assert.equal(scene.length,4)
  for(const [i,actor] of scene.entries()){
   assert.ok(pointIn(actor.p,m.square.square))
   assert.ok(clear.safe(actor.p,actor.r)&&!clear.inRoad(actor.p))
   for(const other of scene.slice(i+1))assert.ok(Math.hypot(actor.p[0]-other.p[0],actor.p[1]-other.p[1])>=actor.r+other.r+.09)
  }
 }
 assert.ok(visible>150)
 assert.deepEqual(familyFrame(routes,80),[])
 assert.deepEqual(squareFamilyRoutes(m.square,{safe:()=>false,inRoad:()=>false}),[])
})
test('the walkers form two loose pairs, not a single-file queue',()=>{
 const cast=familyFrame(routes,5),[a,b,c,d]=cast
 assert.ok(a&&b&&c&&d)
 const dy=p=>a.heading[0]*(p[1]-a.p[1])-a.heading[1]*(p[0]-a.p[0])
 const dx=p=>a.heading[0]*(p[0]-a.p[0])+a.heading[1]*(p[1]-a.p[1])
 assert.ok(Math.abs(dy(b.p))>1.1&&Math.abs(dx(b.p))<.45,'first pair side by side')
 assert.ok(Math.abs(dy(d.p)-dy(c.p))>1.1&&Math.abs(dx(d.p)-dx(c.p))<.45,'second pair side by side')
 assert.ok(Math.abs(dx(c.p))>1.15,'pairs leave space between them')
})
