import test from 'node:test'
import assert from 'node:assert/strict'
import {advanceTrain,trainLimit,chooseTrack,trainLength} from '../src/rail-dispatch.js'

test('dispatch delay is recovered progressively on a moving segment',()=>{
 const s={track:0,reverse:false,count:2,at:100,time:10}
 advanceTrain(s,[],t=>10*t,1,1000,30)
 assert.equal(s.at,115)
 assert.equal(s.time,11.5)
})
test('scheduled station dwell remains intact',()=>{
 const s={track:0,reverse:false,count:2,at:100,time:10}
 advanceTrain(s,[],t=>t<=20?100:100+(t-20)*10,1,1000,30)
 assert.equal(s.at,100)
 assert.equal(s.time,11)
})
test('catch-up cannot violate the preceding train clearance',()=>{
 const s={track:0,reverse:false,count:2,at:100,time:10}
 const other={track:0,reverse:false,count:2,at:145,time:10}
 advanceTrain(s,[other],t=>10*t,1,1000,30)
 assert.ok(s.at<=145-trainLength(2)-4)
})
test('a train fully beyond the track releases its reservation',()=>{
 const other={track:0,reverse:true,count:2,at:1030}
 assert.equal(trainLimit([other],0,false,100,2,1000),Infinity)
 assert.equal(chooseTrack([other],0,false,100,2,[1000,1000]).track,0)
})
test('opposing trains still reserve the same track exclusively',()=>{
 const other={track:0,reverse:true,count:2,at:500}
 assert.equal(trainLimit([other],0,false,100,2,1000),-Infinity)
 assert.equal(chooseTrack([other],0,false,100,2,[1000,1000]).track,1)
})
