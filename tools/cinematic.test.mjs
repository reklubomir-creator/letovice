import test from 'node:test'
import assert from 'node:assert/strict'
import {cityTour,tourPose,cameraBetween,shortestBearing} from '../src/cinematic.js'
test('film route is cyclic and avoids discontinuities at segment boundaries',()=>{
 const origin={x:83,y:21,z:8,q:3.98}
 assert.deepEqual(tourPose(0,origin),origin)
 const end=18+cityTour.length*38
 for(let t=18;t<=end;t+=38){
  const a=tourPose(t-.005,origin),b=tourPose(t+.005,origin)
  assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.01)
  assert.ok(Math.abs(a.z-b.z)<.001)
  assert.ok(Math.abs(shortestBearing(a.q,b.q))<.001)
 }
 assert.deepEqual(tourPose(end,origin),cityTour[0])
})
test('bearing uses shortest path, avoids wraparound spin and preserves endpoints',()=>{
 assert.ok(Math.abs(shortestBearing(3.9,.1)-.2)<1e-8)
 assert.ok(Math.abs(cameraBetween({x:0,y:0,z:1,q:3.9},{x:1,y:2,z:5,q:.1},.5).q-4)<1e-8)
})

import {readFileSync} from 'node:fs'
test('cinematic tour is dormant until explicit user approval',()=>{
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8')
 const map=readFileSync(new URL('../src/map.js',import.meta.url),'utf8')
 const html=readFileSync(new URL('../src/index.html',import.meta.url),'utf8')
 assert.doesNotMatch(html,/id="liveTour"/)
 assert.doesNotMatch(app,/tourPose|startMovie|cinematicPose|liveTour/)
 assert.doesNotMatch(map,/cinematicPose/)
})
