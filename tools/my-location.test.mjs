import test from 'node:test'
import assert from 'node:assert/strict'
import {wgs,camera} from '../src/geo.js'
import {locationFix,locationWatch,bindMyLocation,movementMode,positionHistory} from '../src/my-location.js'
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

test('choosing a destination pauses GPS centering until the user resumes',t=>{
 // This checks destination/follow state, not GPS tweening; wall time made
 // the marker move during the assertion under heavier CI load.
 t.mock.method(globalThis.performance,'now',()=>1000)
 let report
 const noop=()=>{}
 const button={dataset:{},setAttribute:noop},marker={dataset:{},hidden:true,style:{},setAttribute:noop}
 const fly=t.mock.fn()
 const map={z:6,w:200,h:100,screen:()=>[100,50],update:noop,onMove:noop,onDraw:noop,effect:noop,fly}
 for(const [key,value] of Object.entries({
  isSecureContext:true,addEventListener:noop,
  navigator:{geolocation:{watchPosition(fn){report=fn;return 0},clearWatch:noop}}
 })){
  const original=Object.getOwnPropertyDescriptor(globalThis,key)
  Object.defineProperty(globalThis,key,{configurable:true,value})
  t.after(()=>original?Object.defineProperty(globalThis,key,original):delete globalThis[key])
 }
 bindMyLocation(map,{button,marker,label:{},notify:noop,close:noop})
 button.onclick()
 report(position(10,10))
 assert.equal(fly.mock.callCount(),1)
 map.fly(1000,1000,7)
 assert.equal(button.dataset.follow,'paused')
 const project=t.mock.method(map,'screen')
 report(position(20,25))
 assert.equal(fly.mock.callCount(),2)
 map.effect(1,.02,false,1000)
 assert.equal(project.mock.callCount(),0)
 map.onDraw()
 assert.equal(project.mock.callCount(),1)
 assert.equal(marker.hidden,false)
 button.onclick()
 assert.equal(button.dataset.follow,'active')
 assert.equal(fly.mock.callCount(),3)
 button.onclick()
 assert.equal(marker.hidden,true)
})

test('devices without speed can classify a steady ride with sub-accuracy steps',()=>{
 const estimate=positionHistory()
 let mode='walk'
 for(let i=0;i<8;i++){
  mode=estimate(mode,{xy:[i*4,0],time:i*1000,accuracy:8,speed:null})
 }
 assert.equal(mode,'bike')
 assert.equal(estimate('walk',{xy:[500,0],time:60000,accuracy:8,speed:null}),'walk')
})
