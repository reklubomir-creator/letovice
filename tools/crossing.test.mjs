import test from 'node:test'
import assert from 'node:assert/strict'
import {crossingState,crossingLights,crossingTrackRange,crossingTrainWindow} from '../src/crossing.js'
import {gateGeometry,transportDetails} from '../src/topology.js'
import {geo,cityData} from '../src/geo.js'
import {readFileSync} from 'node:fs'
const w=[[100,120]]
test('Czech crossing animation: blackout, warning, lowering, passage, lifting, warning, blackout, white',()=>{
 const state=t=>crossingState(w,t)
 assert.deepEqual(state(83),{mode:'white',arm:0,blocked:false})
 assert.deepEqual(state(84),{mode:'dark',arm:0,blocked:false})
 assert.deepEqual(state(86),{mode:'red',arm:0,blocked:true})
 assert.equal(state(93).arm,.5)
 assert.equal(state(95).arm,1)
 assert.equal(state(120).arm,1)
 assert.equal(state(124).arm,.5)
 assert.deepEqual(state(126),{mode:'red',arm:0,blocked:true})
 assert.deepEqual(state(128),{mode:'dark',arm:0,blocked:false})
 assert.deepEqual(state(130),{mode:'white',arm:0,blocked:false})
})
test('Red lamps alternate, white is exclusive and dark stays dark',()=>{
 assert.deepEqual(crossingLights('red',0),{redLeft:true,redRight:false,white:false})
 assert.deepEqual(crossingLights('red',500),{redLeft:false,redRight:true,white:false})
 assert.equal(crossingLights('white',0).white,true)
 assert.equal(crossingLights('white',1000).white,false)
 assert.deepEqual(crossingLights('dark',0),{redLeft:false,redRight:false,white:false})
})
test('Closely spaced trains keep arms lowered',()=>{
 assert.equal(crossingState([[100,120],[132,145]],125).arm,1)
 assert.equal(crossingState([[100,120],[132,145]],145).blocked,true)
})
test('Track matching and full consist clearance, in both directions',()=>{
 const z={x:0,y:0,angle:0,w:6,points:[[0,0]]}
 const track={pts:[[0,-10],[0,0],[0,10]],d:[0,10,20]}
 assert.deepEqual(crossingTrackRange(z,track),[5,15])
 assert.deepEqual(crossingTrackRange(z,{pts:[[0,10],[0,0],[0,-10]],d:[0,10,20]}),[5,15])
 assert.equal(crossingTrackRange(z,{pts:[[30,0],[40,0]],d:[0,10]}),null)
 const range=[95,105],pos=t=>10*t
 const [a,b]=crossingTrainWindow(range,5,pos,0,50)
 assert.ok(Math.abs(a-8.63)<.001)
 assert.ok(Math.abs(b-18.57)<.001)
 const open=gateGeometry(z,1,0),mid=gateGeometry(z,1,.5),closed=gateGeometry(z,1,1)
 assert.ok(open.tip[2]>mid.tip[2]&&mid.tip[2]>closed.tip[2])
})

test('Only the mapped Tyršova crossing P6815 has active barrier LEDs',()=>{
 const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
 const data=cityData(read('city'),read('square'))
 const {crossings}=transportDetails(data.lines,data.props)
 const led=crossings.filter(z=>z.armLights)
 assert.equal(led.length,1)
 assert.equal(led[0].number,'P6815')
 const [x,y]=geo([16.5702744,49.5426961])
 assert.ok(Math.hypot(led[0].x-x,led[0].y-y)<20)
})
