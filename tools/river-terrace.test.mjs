import test from 'node:test'
import assert from 'node:assert/strict'
import {riverVisit,terrace,terracePoint,visitLift,terraceFaces,terraceContains} from '../src/river-terrace.js'
test('daylight visit stays on the east bank and returns to the square',()=>{
 for(let t=0;t<76;t+=.25){
  const v=riverVisit(t,12,true)
  if(!v)continue
  assert.ok(v.u>=-3&&v.u<=terrace.width)
  assert.ok(v.y>=terrace.north&&v.y<=terrace.south)
  assert.ok(v.water[0]<v.p[0])
  assert.ok(Number.isFinite(visitLift(()=>329,v)))
 }
 assert.equal(riverVisit(30,2),null)
 assert.equal(riverVisit(30,19),null)
 assert.equal(riverVisit(70,12),null)
 assert.ok(riverVisit(23,12).throwing)
 assert.ok(riverVisit(23,12).attract>0)
 assert.equal(riverVisit(23,12,false).throwing,false)
 assert.equal(riverVisit(23,12,false).attract,0)
})
test('terrace slopes toward the river',()=>assert.ok(terracePoint(terrace.width,-8)[0]<terracePoint(0,-8)[0]))

test('pobytové treads have distinct real risers, a narrow stair strip and a tapered shoreline',()=>{
 const h=()=>329
 const fs=terraceFaces(h)
 const wide=fs.filter(f=>f.kind==='riser'&&f.vertices[0][1]===-10&&f.vertices[1][1]===-5)
 const narrow=fs.filter(f=>f.kind==='riser'&&f.vertices[0][1]===terrace.stairStart&&f.vertices[1][1]===terrace.stairEnd)
 assert.equal(wide.length,4)
 assert.equal(narrow.length,12)
 for(const {vertices:[a,b,c,d]} of [...wide,...narrow]){
  assert.equal(a[0],d[0]);assert.equal(b[0],c[0])
  assert.ok(a[2]-d[2]>.14)
 }
 assert.ok(terracePoint(0,terrace.north)[0]-terracePoint(terrace.width,terrace.north)[0]>5)
 assert.ok(terracePoint(0,terrace.south)[0]-terracePoint(terrace.width,terrace.south)[0]<2)
 for(const y of [-17,-15,-11,-7,0,1.5]){
  const p=terracePoint(2.4,y)
  assert.ok(terraceContains(p)&&!terraceContains(terracePoint(-.26,y))&&!terraceContains(terracePoint(terrace.width+.18,y)))
  const model=visitLift(h,{u:2.4,y,p})*.89/.68+h()
  assert.ok(fs.some(f=>f.kind==='tread'&&f.vertices.every(v=>Math.abs(v[2]-model)<1e-10)))
 }
})
