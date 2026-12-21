import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {poolRestaurant,poolRestaurantRoof,poolDormerFootprint,poolSolarQuads,poolSolarLayout} from '../src/koupaliste-restaurant.js'
const read=n=>JSON.parse(fs.readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const raw=read('city'), map=cityData(raw,read('square')),m=poolRestaurant
const b=map.buildings.find(o=>o.id===m.id)
test('The restaurant and adjoining pool wing have one wall level and retain their footprints',()=>{
 for(const id of [m.id,m.annex]){
  const item=map.buildings.find(o=>o.id===id),data=raw.buildings.find(o=>o[0]===id)
  assert.deepEqual(item.rings[0].flat(),data[3][0].map(x=>x/10))
  assert.equal(special.get(id)[2],1)
 }
 assert.ok(m.annexEaves<m.eaves&&m.eaves<4.2)
 const pool=map.zones.find(q=>q.id===50997662)
 assert.deepEqual(pool.rings[0].flat(),raw.zones.find(q=>q[0]===pool.id)[2][0].map(v=>v/10))
})
test('The western and eastern gables meet their own end walls without changing the ridge lengthwise direction',()=>{
 const [xyz,faces]=poolRestaurantRoof(b.roof)
 for(const [tip,left,right] of [[10,6,7],[13,0,1]]){
  for(const k of [0,1])assert.equal(xyz[tip*3+k],(xyz[left*3+k]+xyz[right*3+k])/2)
  assert.ok(faces.some(f=>f.length===3&&f.includes(tip)&&f.includes(left)&&f.includes(right)))
  assert.equal(xyz[tip*3+2],b.roof[0][tip*3+2])
 }
})
test('Continuous north dormer and both south solar rows remain within the restaurant roof',()=>{
 assert.ok(poolDormerFootprint().every(p=>pointIn(p,b.rings[0])))
 const panels=poolSolarQuads()
 assert.equal(panels.length,poolSolarLayout.columns*2)
 assert.ok(panels.flat().every(({p,rise})=>rise>0&&rise<3.2&&pointIn(p,b.rings[0])))
 assert.ok(Math.max(...poolDormerFootprint().map(p=>p[1]))<Math.min(...panels.flat().map(q=>q.p[1])))
})
