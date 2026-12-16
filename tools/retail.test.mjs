import {readFileSync as read} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {cityData} from '../src/geo.js'
import {shopFronts,retailRoof} from '../src/retail.js'
const j=f=>JSON.parse(read('data/'+f+'.json'))
test('shop fronts use valid fixed edges and the two roof ridges meet',()=>{
 const city=cityData(j('city'),j('square')),roofs=[]
 for(const [id,edges] of shopFronts){
  const b=city.buildings.find(o=>o.id===id)
  assert.ok(edges.every(j=>j>=0&&j<b.rings[0].length))
  if([570907968,640382219].includes(id)){
   const [points,faces]=retailRoof(b)
   assert.ok(faces.length>=4&&faces.flat().every(i=>i>=0&&i*3<points.length))
   roofs.push(points)
  }
 }
 assert.deepEqual(roofs[0].slice(45,48),roofs[1].slice(12,15))
})
