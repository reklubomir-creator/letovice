import test from 'node:test'
import assert from 'node:assert/strict'
import {riverVisit,terrace,terracePoint,visitLift} from '../src/river-terrace.js'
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
