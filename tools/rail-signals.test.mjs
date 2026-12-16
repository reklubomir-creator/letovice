import test from 'node:test'
import assert from 'node:assert/strict'
import {signalAspect,parseSignals} from '../src/rail-signals.js'
import {distancePath,geo} from '../src/geo.js'
test('simulated signals respond to approaching and occupying trains',()=>{
 const s={lane:0,at:500,len:2000,reverse:false,yellow:true}
 const t={track:0,at:200,count:2,reverse:false}
 assert.equal(signalAspect(s,[]),'red')
 assert.equal(signalAspect(s,[t]),'green')
 assert.equal(signalAspect(s,[t,{...t,at:650}]),'red')
 assert.equal(signalAspect(s,[t,{...t,at:950}]),'yellow')
 assert.equal(signalAspect(s,[{...t,reverse:true}]),'red')
 assert.equal(signalAspect({...s,lane:null},[t]),'off')
})
test('OSM signal uses mapped direction and side, ignores fixed signs',()=>{
 const a={lon:16.574317,lat:49.546},b={lon:16.574317,lat:49.547},n={lon:16.574317,lat:49.5465}
 const track=distancePath([geo([a.lon,a.lat]),geo([b.lon,b.lat])])
 const tags={'railway:signal:main':'CZ-D1:hlavni_navestidlo','railway:signal:main:form':'light','railway:signal:direction':'forward','railway:signal:position':'right'}
 const node={type:'node',id:2,...n,tags},way={type:'way',nodes:[1,2,3],geometry:[a,n,b]}
 const s=parseSignals([node,way],[track])[0]
 assert.equal(s.lane,0);assert.equal(s.reverse,false);assert.ok(s.x>0);assert.ok(s.ny>0)
 assert.deepEqual(parseSignals([{...node,tags:{...tags,'railway:signal:main:form':'sign'}},way],[track]),[])
})
