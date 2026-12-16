import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {civicLayout,civicWalkClear} from '../src/civic-cameo.js'
import {distancePath,bounds} from '../src/geo.js'
import {walkingGraph} from '../src/pedestrian-trips.js'
import {vehiclePalette,vehicleCabProfile} from '../src/vehicle-style.js'
test('civic group leaves a passing corridor and enters pedestrian graph clearance',()=>{
 const data=prepareCity(JSON.parse(readFileSync('data/city.json')),JSON.parse(readFileSync('data/square.json')))
 data.transport=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const clear=pedestrianClearance(data)
 const paths=[
 [[-49,1],[-38,3],[-25,3],[-17,4]],[[-29,-13],[-20,-12],[-4,-9],[16,-6]],[[-23,-9],[-23,13]],
 [[-6,-6],[-5,4],[22,9],[31,8]],[[-54,-1],[-50,-3],[-40,-2],[-39,4]],[[-9,15],[-23,12],[-40,9],[-61,6]],
 [[-27,-4],[-20,-1],[-20,6]],[[5,4],[16,5],[27,7]]
 ].map((pts,i)=>({id:-70000-i,k:'pedestrian',w:3,b:bounds(pts),...distancePath(pts)}))
 const network=[...data.lines.filter(l=>l.len>1&&['footway','pedestrian','cycleway','steps','path'].includes(l.k)),...paths]
 const group=civicLayout(clear,network)
 assert.equal(group.length,3)
 for(const o of group){assert.ok(!civicWalkClear(o.p,.4,group));assert.ok(clear.safe(o.p,o.r))}
 const safe=(p,r)=>clear.safe(p,r)&&civicWalkClear(p,r,group)
 const graph=walkingGraph(network,[-65,-25,40,30],.4,safe)
 assert.ok(graph.nodes.length>20)
 assert.ok(graph.nodes.every(n=>civicWalkClear(n.p,.4,group)))
 const baseline=walkingGraph(network,[-65,-25,40,30],.4,clear.safe)
 assert.equal(graph.nodes.length,baseline.nodes.length)
})
test('original vehicle shading and cab geometry retain dimensions',()=>{
 const p=vehiclePalette('#808080')
 assert.notEqual(p.faces[0],p.faces[1]);assert.equal(vehiclePalette('#808080'),p)
 for(const train of [true,false]){
  const rows=vehicleCabProfile(8.7,1.54,3.7,train)
  assert.ok(rows.every((r,i)=>Math.abs(r[0])<=8.7&&r[1]<=1.54&&r[3]<=3.7&&(!i||r[0]>rows[i-1][0])))
 }
})
