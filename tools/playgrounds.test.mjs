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
  if(p.key==='u-kralovce'&&['seesaw','rocker','mini-goal'].includes(type)){
   assert.ok(Math.hypot(p.x-x,p.y-y)<11)
   assert.ok(![p.ring,...p.extraPads].some(r=>pointIn([x,y],r))) // Verified grass-mounted pieces.
  }else assert.ok([p.ring,...p.extraPads].some(r=>pointIn([x,y],r)),p.key+' '+type)
  assert.ok(!hasBuilding(x,y),p.key+' '+type)
 }
 for(const k of ['zamecke-nadvori','koupaliste','lhota'])assert.deepEqual(by(k).pieces,[])
 assert.ok(!by('j-haska')&&!by('u-reky'))
})

test('U Královce has a separate northern rope-climber pad and one public card',()=>{
 const p=playgrounds.find(q=>q.key==='u-kralovce')
 assert.equal(p.extraPads.length,2)
 const [,tx,ty]=p.pieces.find(([t])=>t==='pingpong')
 assert.ok(pointIn([tx,ty],p.extraPads[1]))
 assert.equal(playgroundAt(tx,ty)?.id,p.id)
 const road=city.lines.find(l=>l.id===113989568)
 assert.ok(road)
 for(const [kind,x,y] of p.pieces){
  const ds=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1]
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
    return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
  assert.ok(Math.min(...road.pts.slice(1).map((b,i)=>ds(road.pts[i],b)))>road.w/2+1.6,kind)
 }
 assert.deepEqual(p.pieces.filter(([t])=>['seesaw','rocker','mini-goal'].includes(t)).map(([t])=>t),['seesaw','rocker','mini-goal'])
 const [,x,y]=p.pieces.find(([t])=>t==='rope-red')
 assert.equal(playgroundAt(x,y)?.id,p.id)
 assert.ok(pointIn([x,y],p.extraPads[0]))
 assert.ok(!pointIn([x,y],p.ring))
 const [,sx,sy,rot]=p.pieces.find(([t])=>t==='green-slide')
 for(const [u,v] of [[-.57,-.32],[-.57,.32],[2.46,-.34],[2.46,.34]])assert.ok(pointIn([sx+u*Math.cos(rot)-v*Math.sin(rot),sy+u*Math.sin(rot)+v*Math.cos(rot)],p.ring))
})
