import test from 'node:test'
import assert from 'node:assert/strict'
import {wgs,camera} from '../src/geo.js'
import {locationFix,locationWatch,bindMyLocation,movementMode} from '../src/my-location.js'
const position=(x,y,accuracy=6.2)=>{
 const [longitude,latitude]=wgs([x,y])
 return {coords:{longitude,latitude,accuracy}}
}
test('Real GPS coordinates use the same local metres as the isometric map',()=>{
 const f=locationFix(position(100,200))
 assert.ok(Math.hypot(f.xy[0]-100,f.xy[1]-200)<.001)
 assert.equal(f.accuracy,7)
 assert.equal(f.inside,true)
 assert.equal(locationFix(position(6000,0)).inside,false)
 assert.equal(locationFix({coords:{longitude:NaN,latitude:49}}),null)
 for(let q=0;q<4;q++){
  const cam=camera(()=>329,q)
  assert.ok(Math.hypot(...cam.proj(...f.xy).map((v,i)=>v-cam.proj(100,200)[i]))<.001)
 }
})
test('Geolocation is opt-in, high accuracy and stoppable; late callbacks are ignored',()=>{
 let success,fail,cleared=[],states=[],fixes=[],calls=0
 const gps={watchPosition(s,f,options){calls++;success=s;fail=f;assert.deepEqual(options,{enableHighAccuracy:true,maximumAge:0,timeout:15000});return 0},clearWatch(id){cleared.push(id)}}
 const w=locationWatch(gps,f=>fixes.push(f),s=>states.push(s))
 assert.equal(calls,0)
 w.start();w.start();assert.equal(calls,1)
 success(position(1,2));success(position(8000,2));fail({code:2})
 assert.deepEqual(states,['pending','active','outside','unavailable'])
 w.stop();success(position(1,2))
 assert.deepEqual(cleared,[0]);assert.equal(fixes.length,2)
 w.start();fail({code:1});assert.equal(w.active,false);assert.equal(states.at(-1),'denied')
 assert.deepEqual(cleared,[0,0])
})
test('Unsupported geolocation does not create an active watch',()=>{
 const states=[];const w=locationWatch(undefined,()=>{},s=>states.push(s))
 w.start();assert.equal(w.active,false);assert.deepEqual(states,['unsupported'])
})

test('GPS movement estimate preserves vehicle at stops and ignores poor fixes',()=>{
 const f={accuracy:5,speed:9,xy:[0,0],time:1000}
 assert.equal(movementMode('walk',f,null),'vehicle')
 assert.equal(movementMode('vehicle',{...f,speed:0},null),'vehicle')
 assert.equal(movementMode('walk',{...f,speed:4},null),'bike')
 assert.equal(movementMode('vehicle',{...f,speed:1},null),'walk')
 assert.equal(movementMode('walk',{...f,accuracy:80},null),'walk')
})
