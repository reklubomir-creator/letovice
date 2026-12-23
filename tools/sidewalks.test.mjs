import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {alignSidewalks,bounds,cityData,coords,distancePath,intersects,pointIn} from '../src/geo.js'
const city=JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url)))
test('Parallel pavement moves towards the curb but never across a cycle track',()=>{
 const path=(k,y,w)=>{const pts=[[0,y],[40,y]];return {k,w,b:bounds(pts),...distancePath(pts)}}
 const road=path('residential',0,6),walk=path('footway',5,2)
 alignSidewalks([road,walk])
 assert.ok(walk.pts.some(p=>Math.abs(p[1]-4.18)<.001))
 const protectedWalk=path('footway',6,2)
 alignSidewalks([road,protectedWalk,path('cycleway',4,1.8)])
 assert.deepEqual(protectedWalk.pts,[[0,6],[40,6]])
})
test('Changed sidewalks retain connections and stay outside buildings',()=>{
 const data=cityData(city,{})
 let checked=0
 city.lines.forEach((row,i)=>{
  // Existing east station approach is deliberately joined to the reviewed curb in nadrazni-middle.test.
  if(row[1]!=='footway'||[1287059506,1132297003,437501996].includes(row[0]))return
  const l=data.lines[i],old=coords(row[4])
  if(JSON.stringify(old)===JSON.stringify(l.pts))return
  checked++
  assert.deepEqual(l.pts[0],old[0])
  assert.deepEqual(l.pts.at(-1),old.at(-1))
  const bs=data.buildings.filter(b=>intersects(b.b,l.b))
  for(let d=0;d<l.len;d+=.3){
   const p=along(l,d)
   assert.ok(!bs.some(b=>pointIn(p,b.rings[0])),String(l.id))
  }
 })
 assert.ok(checked>0)
})
import {along} from '../src/geo.js'
