import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {turnIndicator} from '../src/indicators.js'
test('right and left turns signal before and during the maneuver; straight roads do not',()=>{
 const right=distancePath([[0,0],[50,0],[50,50]])
 const left=distancePath([[0,0],[50,0],[50,-50]])
 assert.equal(turnIndicator(right,25,0),1)
 assert.equal(turnIndicator(left,25,0),-1)
 assert.equal(turnIndicator(right,25,400),0)
 assert.equal(turnIndicator(right,65,0),0)
 assert.equal(turnIndicator(distancePath([[0,0],[50,0],[100,0]]),40,0),0)
})

test('mapped roundabout signals right only near the exit',()=>{
 const arc=distancePath([[193.7,-22.8],[199,-29.8],[200.2,-35.3],[199.2,-40.7],[194.8,-47.5],[185.9,-51.3]])
 const route=distancePath([[194.4,-3.1],...arc.pts,[181.5,-58.3],[178.9,-64],[170,-80]])
 route.roundaboutArcs=[arc]
 const exit=route.d[arc.pts.length]
 assert.equal(turnIndicator(route,exit-5,0),1)
 assert.equal(turnIndicator(route,route.d[1]+5,0),0)
 assert.equal(turnIndicator(route,exit+10,0),0)
})
