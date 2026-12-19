import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {squareHomeFrame,refitSquareHome} from '../src/square-home.js'
import {terrain,camera,tree} from '../src/geo.js'

const home={x:tree[0],y:tree[1],up:7}
const dims=[[540,720],[672,604],[720,540],[768,740],[884,720],[1024,768],[1114,680]]
const f=(w,h)=>squareHomeFrame(w,h,home)
test('open displays show the square and reserve room around the storefronts',()=>{
 const height=terrain(...['relief.bin','valley.bin'].map(name=>{const b=readFileSync('data/'+name);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}))
 for(const [w,h] of dims){
  const next=f(w,h);assert.ok(next.wide&&next.z<5.2)
  const cam=camera(height,next.q),[u,v]=cam.proj(next.x,next.y,next.up)
  for(const name of [[120,-34,3],[75,11,2],[-25,24,3],[-149,-9,4],[...tree,10],[69,-28,3],[-50,-10,0]]){
   const [X,Y]=cam.proj(...name),x=w/2+(X-u)*next.z,y=h/2+(Y-v)*next.z
   assert.ok(x>23&&x<w-24&&y>95&&y<h-67,[w,h,...name,x,y].join(', '))
  }
 }
})
test('narrow phones, short landscape and large desktop retain the familiar pose',()=>{
 for(const [w,h] of [[360,740],[390,844],[430,932],[844,390],[1280,800],[1440,900]]){
  const n=f(w,h)
  assert.deepEqual(n,{wide:false,q:0,x:home.x,y:home.y,up:7,z:Math.max(5.2,Math.min(10.5,w/(w<650?76:168)))})
 }
})
test('refit on fold and unfold, not small address-bar height changes',()=>{
 const folded=f(390,790),wide=f(768,740)
 assert.ok(refitSquareHome(folded,wide)&&refitSquareHome(wide,folded))
 assert.ok(!refitSquareHome(folded,f(390,746))&&!refitSquareHome(wide,f(768,700)))
 assert.ok(refitSquareHome(wide,f(884,740)))
})
