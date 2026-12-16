import test from 'node:test'
import assert from 'node:assert/strict'
import {pitchFrame,pitchMarkings} from '../src/pitch-markings.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
const rotate=(p,t)=>[p[0]*Math.cos(t)-p[1]*Math.sin(t),p[0]*Math.sin(t)+p[1]*Math.cos(t)]
test('all court types split across the short axis in world metres',()=>{
 for(const t of [0,.3,1.2,Math.PI/2,2.1])for(const kind of ['pitch','football','tennis']){
  const ring=[[-30,-12],[30,-12],[30,12],[-30,12]].map(p=>rotate(p,t))
  const f=pitchMarkings(kind,ring),ends=f.halfway.map(p=>rotate(p,-t))
  near(f.length,60);near(f.width,24)
  for(const p of ends){near(p[0],0);near(Math.abs(p[1]),12)}
  if(kind==='football')for(const p of f.circle)near(Math.hypot(...p),4.56)
  else assert.equal(f.circle,null)
 }
})
test('closed, reversed and subdivided rings preserve the halfway line',()=>{
 const ring=[[0,0],[20,0],[60,0],[60,24],[0,24],[0,0]]
 for(const r of [ring,ring.slice().reverse(),ring.slice(2).concat(ring.slice(0,2))]){
  const f=pitchMarkings('football',r)
  for(const [x,y] of f.halfway){near(x,30);near(Math.abs(y-12),12)}
 }
})
test('athletics tracks have no artificial halfway line',()=>{
 assert.equal(pitchMarkings('track',[[0,0],[100,0],[100,50],[0,50]]),null)
 assert.equal(pitchFrame([[0,0],[1,1]]),null)
})
