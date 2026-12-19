import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {special} from '../src/buildings.js'
import {makeSearch} from '../src/places.js'
import {pointIn} from '../src/geo.js'
import {square150,drawSquare150Facade} from '../src/square-150.js'
import {palette} from '../src/palette.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
test('150/12 is the one-storey corner house with two fronts, not the neighbouring bakery',()=>{
 const b=city.buildings.find(b=>b.id===square150.id),ring=b.rings[0]
 for(const address of ['150/12','150/2']){
  const r=read('search').addresses.find(r=>r[1]===address&&['Masarykovo náměstí','Českobratrská'].includes(r[0]))
  assert.ok(pointIn(r.slice(3).map(n=>n/10),ring))
 }
 assert.ok(ring[square150.south][1]>b.y&&ring[(square150.south+1)%ring.length][1]>b.y)
 assert.ok(ring[square150.west][0]<b.x&&ring[(square150.west+1)%ring.length][0]<b.x)
 assert.equal(special.get(b.id)[2],1)
 assert.equal(special.get(square150.neighbour)[4],'bread')
 const index=makeSearch(city,read('search'))
 assert.equal(index.search('kebab house')[0].id,'kebab-150')
 assert.equal(index.lookup(b.id,69,-28.9,17)?.id,'kebab-150')
})
test('salmon shop fascia and its sign are limited to the west half of the south edge',()=>{
 const boxes=[],words=[],a={s:4,P:palette(0),box:(...x)=>boxes.push(x),line:()=>{},c:{fillText:(x,u)=>words.push([x,u])}}
 drawSquare150Facade(a,{j:square150.south,L:88,h:14,shade:0})
 assert.ok(boxes.some(([x,y,w,h,c])=>x===0&&w===44&&c==='#c78c7d'))
 assert.deepEqual(words.map(([word])=>word),['KEBAB','HOUSE'])
 assert.ok(words.every(([,x])=>x<44))
})
