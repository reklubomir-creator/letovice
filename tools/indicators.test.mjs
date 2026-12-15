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
