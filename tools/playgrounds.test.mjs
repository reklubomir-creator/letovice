import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {makeSearch} from '../src/places.js'
import {playgrounds,playgroundAt} from '../src/playgrounds.js'
import {pointIn} from '../src/geo.js'
import {prepareCity} from '../src/topology.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
const search=makeSearch(city,read('search'))
const hasBuilding=(x,y)=>city.buildings.some(b=>x>=b.b[0]&&x<=b.b[2]&&y>=b.b[1]&&y<=b.b[3]&&pointIn([x,y],b.rings[0])&&!b.rings.slice(1).some(r=>pointIn([x,y],r)))
test('children’s playground cards have unique locations, sources and searchable names',()=>{
 assert.equal(playgrounds.length,16)
 assert.equal(new Set(playgrounds.map(p=>p.id)).size,16)
 for(const p of playgrounds){
  assert.ok(p.sources.every(url=>url.startsWith('https://')))
  assert.ok(search.catalog.byId.has(p.id))
  assert.equal(playgroundAt(p.x,p.y)?.id,p.id)
  assert.equal(search.lookup(0,p.x,p.y,12)?.id,p.id)
  assert.ok(!hasBuilding(p.x,p.y),p.label)
 }
 for(const [query,id] of [['dětské hřiště jiráskova','hriste-jiraskova'],['hřiště zboněk','hriste-zbonek'],['hřiště družstevní','hriste-druzstevni']])
  assert.equal(search.search(query)[0]?.id,id)
})
test('only documented footprints get terrain or equipment; separate seasonal pool and restaurant',()=>{
 const by=k=>playgrounds.find(p=>p.key===k)
 assert.ok(Math.hypot(by('koupaliste').x-by('u-koupaliste').x,by('koupaliste').y-by('u-koupaliste').y)>30)
 for(const p of playgrounds)for(const [type,x,y] of p.pieces){
  assert.ok(pointIn([x,y],p.ring),p.key+' '+type)
  assert.ok(!hasBuilding(x,y),p.key+' '+type)
 }
 for(const k of ['zamecke-nadvori','koupaliste','lhota'])assert.deepEqual(by(k).pieces,[])
 assert.ok(!by('j-haska')&&!by('u-reky'))
})
