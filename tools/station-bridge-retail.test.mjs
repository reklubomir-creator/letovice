import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,camera,along} from '../src/geo.js'
import {stationBridge,stationDeckElevation,railElevation} from '../src/bridge.js'
import {alignment,fitRails,railPoint} from '../src/rail.js'
import {retailWall,shopFronts} from '../src/retail.js'
const j=f=>JSON.parse(read('data/'+f+'.json'))
test('four mapped station bridge spans have one deck level and fixed gauge',()=>{
 const data=cityData(j('city'),j('square')),g=stationBridge
 const height=(x,y)=>329+.1*(x-g.x)+.05*(y-g.y)+Math.sin(y)*.4
 const target=stationDeckElevation(height)
 fitRails(data.lines,data.tracks.map(t=>alignment(t,height)))
 for(const id of g.ids){
  const l=data.lines.find(l=>l.id===id)
  assert.ok(l)
  const d=l.len/2,A=railPoint(l,d,-.72,height),B=railPoint(l,d,.72,height)
  assert.ok(Math.abs(A[2]-target)<.03, 'deck elevation '+id)
  assert.equal(A[2],B[2])
  assert.ok(Math.abs(Math.hypot(A[0]-B[0],A[1]-B[1])-1.44)<.001)
  for(let q=0;q<4;q+=.25){
   const cam=camera(height,q),a=cam.proj(...A,329),b=cam.proj(...B,329)
   assert.ok(a.every(Number.isFinite)&&b.every(Number.isFinite))
  }
 }
 for(const v of [-g.b,0,g.b])for(const u of [-g.w,0,g.w]){
  const x=g.x+u*g.C-v*g.S,y=g.y+u*g.S+v*g.C
  assert.ok(Math.abs(railElevation(x,y,height)-target)<.00001)
 }
})
test('Valmont shares the long facade with Teta, not the gable',()=>{
 const calls=[],a={s:2,t:0,activity:{hour:10},box(){},c:{fillText:(name,x)=>calls.push([name,x])}}
 const b={id:640382219,kind:'retail-east'}
 retailWall(a,b,1,40,10,20)
 assert.equal(calls.length,0)
 retailWall(a,b,2,40,10,20)
 assert.deepEqual(calls.map(x=>x[0]),['TABÁK Valmont','teta'])
 assert.ok(calls[0][1]<calls[1][1])
 assert.ok(shopFronts.get(570907968).includes(3))
})
