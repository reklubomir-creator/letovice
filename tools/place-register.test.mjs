import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../src/place-register.js'
import {prepareOsmPlaces,safeWebsite} from '../src/osm-places.js'
import {camera,cityData,pointIn,wgs} from '../src/geo.js'
import {havelBust,havelParkTree,havelParkBenches,havelQuoteSlabs} from '../src/havel-bust.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {makeSearch,places} from '../src/places.js'
const empty={buildings:[]}
test('register survives an absent import and links historical place ids',()=>{
 const c=prepareOsmPlaces(empty,[],places,register)
 assert.equal(c.byId.get('osm-node-4318707189').id,'pivoteka')
 assert.equal(c.byId.get('pivoteka').sub,'Pražská 419/58')
 assert.equal(c.byId.get('letokruh').name.startsWith('Spektrum'),true)
 assert.ok(c.byBuilding.get(113989454).length>=3)
 assert.equal(new Set(register.map(p=>p.id)).size,register.length)
 for(const r of register){
  assert.ok(r.name&&r.address&&r.xy.every(Number.isFinite)&&r.history.length&&safeWebsite(r.sources.name))
  assert.ok(r.status==='confirmed'||!r.schedule)
 }
})
test('Havel bust is searchable, clickable and clear of buildings and traffic',()=>{
 const read=name=>JSON.parse(readFileSync('data/'+name+'.json','utf8'))
 const data=cityData(read('city'),read('square'))
 const {position:p,id}=havelBust
 const park=data.zones.find(z=>z.id===484615894)
 assert.equal(park.k,'park')
 assert.ok(pointIn(p,park.rings[0]))
 assert.ok(!data.buildings.some(b=>pointIn(p,b.rings[0])))
 data.forestPoints=[[-160,34],[-153,36]]
 const clearance=pedestrianClearance(data)
 assert.ok(!clearance.inRoad(p))
 assert.ok(!clearance.safe(p))
 assert.ok(data.forestPoints.every(p=>clearance.safe(p,.4)))
 const {position:tree}=havelParkTree
 assert.ok(pointIn(tree,park.rings[0]))
 assert.ok(!clearance.inRoad(tree))
 assert.ok(!clearance.safe(tree))
 for(const q of [1,1.5,2]){
  const cam=camera(()=>329,q)
  assert.ok(cam.proj(...tree)[1]<cam.proj(...p)[1],'Tree stands behind the plinth from the front')
 }
 for(const q of [0,1,2,3]){
  const cam=camera(()=>329,q)
  assert.ok(Math.abs(cam.proj(...tree)[0]-cam.proj(...p)[0])>havelParkTree.height*.38,
   'Crown clears the bust at the four map bearings')
 }
 assert.equal(havelQuoteSlabs.length,5)
 assert.ok(havelQuoteSlabs.every((q,i,a)=>!i||q[1]-q[3]/2>a[i-1][1]+a[i-1][3]/2))
 for(const b of havelParkBenches){
  assert.ok(pointIn(b.position,park.rings[0]))
  assert.ok(!clearance.inRoad(b.position)&&!clearance.safe(b.position),'benches block walkers in the park, never in the road')
 }
 const index=makeSearch(data,read('search'))
 const place=index.lookup(id,...p,12)
 assert.equal(index.search('václav havel')[0].id,place.id)
 assert.equal(place.name,'Busta Václava Havla')
 assert.equal(place.sources.length,2)
 assert.ok(place.sources.every(safeWebsite))
})
test('new extract cannot resurrect a closed branch or replace a reviewed name',()=>{
 const r=register.find(r=>r.id==='pivoteka'),a={id:r.osmId,coord:wgs([500,40]),tags:{name:'Legacy'}}
 const b={id:'osm-node-100',coord:wgs(r.xy),tags:{name:r.name}}
 for(const status of ['moved','closed']){
  const c=prepareOsmPlaces(empty,[a,b],places,[{...r,status}])
  assert.equal(c.byId.has(r.id),false)
  assert.equal(c.osm.length,0)
  assert.equal(c.businesses.removed,1)
 }
 assert.equal(prepareOsmPlaces(empty,[a,b],places,[r]).byId.get(a.id).name,r.name)
})
