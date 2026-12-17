import test from 'node:test'
import assert from 'node:assert/strict'
import {gpsPrediction,blendPrediction,updateGpsMotion,playbackLag} from '../src/gps-motion.js'
const schedule=t=>Math.max(0,t*10)
const fix=(t,at,id='bus')=>({at,f:{id,stamp:t*1000}})
const update=(old,t,f,s=schedule)=>updateGpsMotion(old,{t},f,t*1000,s,18)
test('Buffered playback follows actual movement even during a timetable stop',()=>{
 const target=gpsPrediction(()=>100,[{t:10,at:100},{t:20,at:180}])
 assert.equal(playbackLag,20)
 assert.equal(target(32),116)
 assert.equal(target(40),180)
 assert.equal(target(45),220)
})
test('Stationary reports hold the vehicle, not an invented constant speed',()=>{
 const target=gpsPrediction(schedule,[{t:10,at:180},{t:20,at:180}])
 assert.equal(target(35),180);assert.equal(target(45),180)
})
test('Twenty-second playback remains between irregular fixes when eight seconds would extrapolate',()=>{
 const previous={id:'bus',t:14,at:100},sample={id:'bus',t:31,at:270}
 const target=gpsPrediction(schedule,[previous,sample])
 // The last fix is 13 seconds old at display time 44.
 assert.equal(target(44),200)
 assert.equal(target(45)-target(44),10)
 assert.equal(target(51),sample.at)
})
test('A stream of irregular fixes preserves a previous stop until the delayed display reaches departure',()=>{
 let model
 for(const t of [100,107,113,119,124,132,137,142,146,153]){
  const at=t<=124?1500:1500+(t-124)*8
  model=update(model,t,fix(t,at))
  if(t>=124){
   const expected=1500+8*Math.max(0,t-playbackLag-124)
   assert.ok(Math.abs(model.target(t)-expected)<1e-8)
  }
 }
})
test('Noisy fixes cannot introduce a backward jump or an instant catch-up at a sample boundary',()=>{
 let model=update(null,100,fix(100,1500))
 model=update(model,106,fix(106,1490))
 model=update(model,113,fix(113,2000))
 model=update(model,120,fix(120,1690))
 assert.deepEqual(model.history.map(p=>p.at),[1500,1500,1626,1690])
 for(const boundary of [126,133,140])
  assert.ok(Math.abs(model.target(boundary+.001)-model.target(boundary-.001))<.05)
})
test('Playback history is bounded and starts over when the matched vehicle changes',()=>{
 let model
 for(let t=0;t<=360;t++)model=update(model,t,fix(t,t*10))
 assert.equal(model.history.length,112)
 assert.equal(model.target(360),3400)
 model=update(model,361,fix(361,3650,'other'))
 assert.equal(model.history.length,1)
 assert.equal(model.sample.id,'other')
})
test('New fixes and loss of GPS do not discontinuously change the target',()=>{
 let m=update(null,20,fix(20,200))
 const old=m.target(30)
 m=update(m,30,fix(30,320))
 assert.equal(m.target(30),old)
 assert.ok(m.target(31)>old)
 assert.equal(update(m,31,fix(30,320)),m)
 const before=m.target(120)
 m=update(m,120,null)
 assert.equal(m.target(120),before)
 assert.equal(m.target(300),schedule(300))
})
test('Large corrections use a longer blend and never force a reset',()=>{
 const t=blendPrediction(x=>x*10+150,x=>x*10,20,18)
 assert.equal(t(20),350)
 assert.ok(t(21)>350&&t(21)<360)
 assert.equal(t(100),1000)
})
