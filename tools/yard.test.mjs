import test from 'node:test'
import assert from 'node:assert/strict'
import {yardOpen,yardPath,yardItems,yardLocal,yardTrip,visitKinds,yardFence} from '../src/yard.js'
import {along,pointIn} from '../src/geo.js'
test('TSMH winter and summer, lunch, Saturday, Sunday and holiday downtime',()=>{
 const check=(date,hour,holiday=false)=>yardOpen({date,hour,holiday})
 assert.ok(check('2026-07-01',16))
 assert.ok(!check('2026-07-02',16)&&!check('2026-12-16',15))
 assert.ok(check('2026-12-16',11.99)&&!check('2026-12-16',12.5))
 assert.ok(check('2026-12-19',9)&&!check('2026-12-20',9)&&!check('2026-12-25',10,true))
})
test('sweep truck, car and following trailer through both gate passes, between fixed obstacles',()=>{
 const obs=[...yardItems,[-.9,-12.1,5.2,13.4]]
 for(let d=0;d<yardPath.len;d+=.22){
  const [x,y,dx,dy]=along(yardPath,d)
  for(const u of [-4.1,-2,0,2,4.1])for(const v of [-1.25,0,1.25]){
   const [a,b]=yardLocal(x+dx*u-dy*v,y+dy*u+dx*v)
   if(a<3)assert.ok(pointIn([a,b],yardFence),'fence '+[a,b,d])
   if(Math.abs(a-3)<.4)assert.ok(b> -5.8&&b<2.8)
   for(const [X,Y,w,h] of obs)assert.ok(Math.abs(a-X)>w/2+.13||Math.abs(b-Y)>h/2+.13,'item '+[a,b,X,Y,d])
  }
 }
 const stopped=new Set()
 for(let t=0;t<560;t+=.25){
  const v=yardTrip(t)
  if(v?.unload>.5){stopped.add(v.kind);assert.ok(Math.abs(yardTrip(t+.1).d-v.d)<1e-8)}
 }
 assert.equal(stopped.size,visitKinds.length)
})
