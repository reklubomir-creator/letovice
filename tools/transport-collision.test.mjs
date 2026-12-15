import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath} from '../src/geo.js'
import {roadPose,roadOverlap,collisionLimitedRoad} from '../src/road-collision.js'
import {chooseTrack,advanceTrain,trainLength,forecastConflict} from '../src/rail-dispatch.js'
test('Cars and buses on different routes cannot drive through each other',()=>{
 const a=distancePath([[0,0],[100,0]]),b=distancePath([[-10,0],[100,0]])
 const car={l:a,half:2.13,width:.99,from:20,next:40,nextSpeed:10},bus={l:b,half:5.2,width:1.21,from:43,next:43,nextSpeed:0}
 collisionLimitedRoad([car,bus])
 assert.ok(car.next<26)
 assert.ok(!roadOverlap(roadPose(a,car.next,car.half,car.width),roadPose(b,bus.next,bus.half,bus.width)))
})
test('Opposing road lanes can pass without overlap',()=>{
 const a=distancePath([[0,0],[100,0]]),b=distancePath([[100,0],[0,0]])
 assert.equal(roadOverlap(roadPose(a,50,5.2,1.21),roadPose(b,50,5.2,1.21)),false)
})
test('Crossing routes cannot tunnel through a stopped vehicle',()=>{
 const a=distancePath([[-50,0],[50,0]]),b=distancePath([[0,-50],[0,50]])
 const car={l:a,half:2.13,from:35,next:65,nextSpeed:10},bus={l:b,half:5.2,from:50,next:50,nextSpeed:0}
 collisionLimitedRoad([car,bus]);assert.ok(car.next<50)
})
test('Train reserves alternate track if preferred one is occupied',()=>{
 const parked={track:1,reverse:false,at:500,count:4}
 assert.deepEqual(chooseTrack([parked],1,false,500,4,[1000,1000]),{track:0,at:500})
 const opposite={track:0,reverse:true,at:500,count:4}
 const pick=chooseTrack([parked,opposite],1,false,500,4,[1000,1000])
 assert.equal(pick.track,1);assert.ok(pick.at<=500-trainLength(4)-4)
})
test('Following train cannot pass through a stationary train',()=>{
 const lead={track:1,reverse:false,at:500,count:4},follower={track:1,reverse:false,at:400,count:4,time:0}
 for(let i=0;i<100;i++)advanceTrain(follower,[lead],t=>400+20*t,.2,1000)
 assert.ok(follower.at<=500-trainLength(4)-4+.001)
 assert.ok(follower.at>400)
})

test('Train reserves the parallel track before a forecast catch-up',()=>{
 const parked={track:1,reverse:false,at:500,count:4}
 assert.equal(forecastConflict(t=>100+10*t,4,()=>500,4),true)
 assert.equal(chooseTrack([parked],1,false,100,4,[1000,1000],true).track,0)
})
