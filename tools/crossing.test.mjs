import test from 'node:test'
import assert from 'node:assert/strict'
import {crossingState,crossingStates,crossingLights,crossingTrackRange,crossingTrainWindow} from '../src/crossing.js'
import {crossingGateSigns,gateGeometry,prepareCity,segmentCross,transportDetails} from '../src/topology.js'
import {camera,clamp,geo,cityData,distancePath,pointIn,along} from '../src/geo.js'
import {alignment,coach} from '../src/rail.js'
import {routeGates,advanceRoad} from '../src/road-traffic.js'
import {drawGates} from '../src/traffic.js'
import {readFileSync} from 'node:fs'
function gateContext(){
  const noop=()=>{}
  return Object.fromEntries(['beginPath','moveTo','lineTo','stroke','fill','closePath','save','transform','restore','fillRect','arc','fillText'].map(key=>[key,noop]))
}
const w=[[100,120]]
const distanceToSegment=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1]
 const t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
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

test('P6814–P6816 use configured gate layouts and one stop line per direction',()=>{
 const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
 const data=prepareCity(read('city'),read('square'))
 const {crossings}=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const tracks=data.tracks.map(raw=>alignment(raw,()=>329))
 for(const [number,signs] of [['P6814',[-1,1]],['P6815',[-1,-2,1]],['P6816',[-1,1]]]){
  const index=crossings.findIndex(z=>z.number===number),z=crossings[index]
  assert.deepEqual(crossingGateSigns(z),signs)
  const arms=signs.map(sign=>{
   const g=gateGeometry(z,sign,1),p=g.base,q=g.tip
   assert.deepEqual(g.signalBase,g.base)
   assert.ok(gateGeometry(z,sign,0).tip[2]>q[2])
   for(const track of tracks)for(let k=1;k<track.pts.length;k++){
    const a=track.pts[k-1],b=track.pts[k]
    if(distanceToSegment(p,a,b)>18)continue
    assert.ok(!segmentCross(p,q,a,b))
    assert.ok(Math.min(distanceToSegment(p,a,b),distanceToSegment(q,a,b),
      distanceToSegment(a,p,q),distanceToSegment(b,p,q))>=1.9)
   }
   return g
  })
  const localV=([x,y])=>-(x-z.x)*Math.sin(z.angle)+(y-z.y)*Math.cos(z.angle)
  for(const sign of [-1,1]){
   const {roadWidth,roadCenter}=z.approaches[sign]
   const sideArms=arms.filter((_,i)=>Math.sign(signs[i])===sign)
   const offsets=sideArms.flatMap(g=>[localV(g.base),localV(g.tip)])
   assert.ok(Math.min(...offsets)<=roadCenter-roadWidth/2+1e-8)
   assert.ok(Math.max(...offsets)>=roadCenter+roadWidth/2-1e-8)
  }
  if(number!=='P6815'){
   assert.ok(!z.armLights)
   const lengths=arms.map(g=>Math.hypot(g.tip[0]-g.hinge[0],g.tip[1]-g.hinge[1]))
   assert.deepEqual(lengths.map(n=>Math.round(n*10)/10),number==='P6814'?[6,5.5]:[6,6.5])
  }else{
   const [right,left]=arms
   assert.ok(localV(right.tip)<=localV(left.tip),'West arms meet across the road')
   assert.ok(!segmentCross(right.base,right.tip,left.base,left.tip))
  }
  const road=data.lines.find(l=>l.id===z.intersectingRoadId)
  const pts=number==='P6815'?[...road.pts,...data.lines.find(l=>l.id===338711208).pts.slice(1)]:road.pts
  for(const path of [pts,pts.slice().reverse()]){
   const l=distancePath(path),gates=routeGates(l,crossings).filter(g=>g.k===index)
   assert.equal(gates.length,1)
   const [stop]=gates,origin=stop.gate-5
   const state={d:origin,time:0,speed:5}
   const bus={l,gates,state,target:t=>origin+t*10,half:2,width:1,maxSpeed:12}
   for(let i=0;i<35;i++)advanceRoad([bus],new Set([index]),.1)
   assert.ok(Math.abs(state.d-(stop.gate-3))<.003)
   for(let i=0;i<100&&state.d<=stop.at;i++)advanceRoad([bus],new Set(),.1)
   assert.ok(state.d>stop.at)
  }
 }
})

test('Sasina has three synchronised assemblies across both mapped branches',()=>{
 const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
 const data=prepareCity(read('city'),read('square'))
 const {crossings}=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const owner=crossings.findIndex(z=>z.number==='P6812')
 const branch=crossings.findIndex(z=>z.signalOwner===owner)
 assert.notEqual(owner,-1)
 assert.notEqual(branch,-1)
 const main=crossings[owner],fork=crossings[branch]
 assert.equal(main.intersectingRoadId,fork.intersectingRoadId)
 assert.ok(Math.abs(Math.hypot(main.x-fork.x,main.y-fork.y)-6.8)<.2)
 assert.deepEqual(crossingGateSigns(main),[-1,1])
 assert.deepEqual(crossingGateSigns(fork),[1])
 const north=fork.approaches[1],northGate=gateGeometry(fork,1,1)
 assert.ok(north.center[1]<fork.y-7)
 const surveyed=geo([16.5852342,49.5146608])
 assert.ok(Math.abs((northGate.base[0]-surveyed[0])*Math.cos(north.angle)+(northGate.base[1]-surveyed[1])*Math.sin(north.angle))<1e-8)
 assert.ok(Math.abs(north.roadCenter)>=north.roadWidth/2+.85-1e-8)
 const surveyedSignal=geo([16.5851806,49.5146650])
 assert.ok(Math.abs((northGate.signalBase[0]-surveyedSignal[0])*Math.cos(north.angle)+(northGate.signalBase[1]-surveyedSignal[1])*Math.sin(north.angle))<1e-8)
 assert.ok(Math.abs((northGate.signalBase[0]-northGate.base[0])*(-Math.sin(north.angle))+(northGate.signalBase[1]-northGate.base[1])*Math.cos(north.angle))>=north.roadWidth+1.7-1e-8)
 assert.ok(Math.abs((northGate.tip[0]-northGate.hinge[0])*Math.cos(north.angle)+(northGate.tip[1]-northGate.hinge[1])*Math.sin(north.angle))<1e-8)
 assert.equal(crossings.filter(z=>z.signalOwner!==undefined).length,1)
 const gate=gateGeometry(main,-1,1),west=gateGeometry(main,1,1)
 assert.deepEqual(gate.base.slice(0,2),geo([16.5852692,49.5142489]))
 assert.deepEqual(gate.signalBase,gate.base.slice(0,2))
 assert.deepEqual(west.base.slice(0,2),geo([16.5850317,49.5143142]))
 assert.deepEqual(west.signalBase,west.base.slice(0,2))
 const arms=[main,fork].flatMap(z=>crossingGateSigns(z).map(sign=>{
  const approach=z.approaches[sign],g=gateGeometry(z,sign,1),[x,y]=g.base
  const dx=g.tip[0]-x,dy=g.tip[1]-y
  const span=sign*(-dx*Math.sin(approach.angle)+dy*Math.cos(approach.angle))
  assert.ok(span>=Math.abs(approach.roadCenter)+approach.roadWidth/2-1e-8,'Closed arm spans the road')
  return [g.base.slice(0,2),g.tip.slice(0,2)]
 }))
 for(const raw of data.tracks){
  const track=alignment(raw,()=>329)
  const ranges=[main,fork].map(z=>crossingTrackRange(z,track))
  assert.ok(ranges.every(Boolean))
  for(const [a,b] of arms)for(let k=1;k<track.pts.length;k++){
   const p=track.pts[k-1],q=track.pts[k]
   if(Math.hypot(p[0]-a[0],p[1]-a[1])>25)continue
   assert.ok(!segmentCross(a,b,p,q))
   const gap=Math.min(distanceToSegment(a,p,q),distanceToSegment(b,p,q),distanceToSegment(p,a,b),distanceToSegment(q,a,b))
   assert.ok(gap>=1.9,'Closed arm clears the fitted alignment')
  }
  const from=Math.min(...ranges.map(r=>r[0]))-45,to=Math.max(...ranges.map(r=>r[1]))+45
  for(let at=from;at<=to;at+=.5){
   const carriage=coach(track,at)
   const body=[[-8.7,-1.54],[8.7,-1.54],[8.7,1.54],[-8.7,1.54]].map(p=>carriage.point(...p).slice(0,2))
   for(const [a,b] of arms){
    assert.ok(!pointIn(a,body)&&!pointIn(b,body))
    assert.ok(!body.some((p,k)=>segmentCross(a,b,p,body[(k+1)%body.length])))
   }
  }
  const windows=crossings.map(()=>[])
  for(const [i,k] of [owner,branch].entries())windows[k].push(crossingTrainWindow(ranges[i],5,t=>t*10,0,100))
  const start=Math.min(windows[owner][0][0],windows[branch][0][0])
  const finish=Math.max(windows[owner][0][1],windows[branch][0][1])
  for(const [t,mode,arm] of [[start-16,'dark',0],[start-5,'red',1],[finish+2,'red',1],[finish+6,'red',0],[finish+10,'white',0]]){
   const state=crossingStates(crossings,windows,t)
   assert.equal(state[owner],state[branch])
   assert.equal(state[owner].mode,mode)
   assert.equal(state[owner].arm,arm)
  }
 }
 for(const q of [0,1,2,3])for(const arm of [0,1]){
  const cam=camera(()=>329,q),enqueued=[]
  const ctx=gateContext()
  const M={cam,c:ctx,z:9,screen:(...p)=>cam.proj(...p).map(v=>v*9)}
  const queue=(p,paint)=>{assert.ok(p.every(Number.isFinite));enqueued.push(paint)}
  for(const z of [main,fork])drawGates(M,z,{mode:arm?'red':'white',arm},0,queue,main.number)
  assert.equal(enqueued.length,36)
  for(const paint of enqueued)paint()
 }

 const road=data.lines.find(l=>l.id===main.intersectingRoadId)
 for(const l of [road,distancePath(road.pts.slice().reverse())]){
  const gates=routeGates(l,crossings).filter(g=>g.k===owner||g.k===branch)
  assert.equal(gates.length,1)
  const [stop]=gates
  const state={d:stop.gate-4,time:0,speed:5}
  const origin=state.d
  const bus={l,gates,state,target:t=>origin+t*10,half:2,width:1,maxSpeed:12}
  for(let i=0;i<35;i++)advanceRoad([bus],new Set([owner,branch]),.1)
  assert.ok(Math.abs(state.d-(stop.gate-3))<.003)
  // The surveyed stop line can be farther from the rail intersection.
  const releaseSteps=Math.ceil((Math.max(0,stop.at-state.d)/2+10)/.1)
  for(let i=0;i<releaseSteps&&state.d<=stop.at;i++)advanceRoad([bus],new Set(),.1)
  assert.ok(state.d>stop.at)
 }
})

for(const number of ['P6813','P6817','P6818','P6819','P6820','P6821','P6822'])test(number+' keeps both approaches closed between trains on adjacent tracks',()=>{
 const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
 const data=prepareCity(read('city'),read('square'))
 const {crossings}=transportDetails(data.lines,data.props,data.buildings,data.zones)
 const index=crossings.findIndex(z=>z.number===number),z=crossings[index]
 assert.deepEqual(crossingGateSigns(z),[-1,1])
 const windows=crossings.map(()=>[])
 for(const raw of data.tracks){
  const track=alignment(raw,()=>329),range=crossingTrackRange(z,track)
  assert.ok(range)
  // Place the next train six seconds after the previous tail clears.
  const entry=windows[index].length?windows[index][0][1]+6:30
  const window=crossingTrainWindow(range,5,t=>range[0]-8.7+(t-entry)*10,0,100)
  assert.ok(window)
  windows[index].push(window)
  for(const sign of [-1,1]){
   const {base,tip,signalBase}=gateGeometry(z,sign,1)
   assert.ok(gateGeometry(z,sign,0).tip[2]>tip[2])
   for(let k=1;k<track.pts.length;k++){
    const a=track.pts[k-1],b=track.pts[k]
    if(distanceToSegment(base,a,b)>18)continue
    assert.ok(!segmentCross(base,tip,a,b))
    assert.ok(Math.min(distanceToSegment(base,a,b),distanceToSegment(tip,a,b),
     distanceToSegment(signalBase,a,b),distanceToSegment(a,base,tip),distanceToSegment(b,base,tip))>=1.9)
   }
  }
 }
 assert.equal(windows[index].length,2)
 const [[start],[,end]]=windows[index]
 const stateAt=t=>crossingStates(crossings,windows,t)[index]
 for(let t=start;t<=end;t+=.25)assert.deepEqual(stateAt(t),{mode:'red',blocked:true,arm:1})
 assert.deepEqual(stateAt(end+10),{mode:'white',blocked:false,arm:0})
 const road=data.lines.find(l=>l.id===z.intersectingRoadId)
 if(number==='P6821'){
  const east=z.approaches[-1]
  assert.ok(gateGeometry(z,-1,1).base[0]>z.x)
  assert.ok(east.mainHead<0&&east.sideHead>0)
  assert.ok(!z.approaches[1].sideHead)
  for(const q of [0,1,2,3]){
   const cam=camera(()=>329,q),c=gateContext()
   let fronts=0,backs=0
   c.arc=()=>fronts++
   c.fillText=()=>backs++
   drawGates({cam,c,z:9,screen:(...p)=>cam.proj(...p).map(v=>v*9)},z,
    {mode:'red',arm:1},0,(_,paint)=>paint())
   assert.equal(fronts/3+backs,3,'Three panels with three lamps per visible front')
  }
 }
 if(number!=='P6817')for(const sign of [-1,1]){
  const {base,tip}=gateGeometry(z,sign,1)
  if(number==='P6813'){
   const {signalBase}=gateGeometry(z,sign,1)
   const platforms=data.lines.filter(l=>[277226883,277226888].includes(l.id))
   assert.equal(platforms.length,2)
   for(const {pts,w} of platforms)for(let k=1;k<pts.length;k++){
    const a=pts[k-1],b=pts[k]
    assert.ok(!segmentCross(base,tip,a,b))
    assert.ok(Math.min(distanceToSegment(base,a,b),distanceToSegment(tip,a,b),
     distanceToSegment(signalBase,a,b),distanceToSegment(a,base,tip),
     distanceToSegment(b,base,tip))>w/2+.35,'Keep gate and signal clear of the platform')
   }
   const station=data.buildings.find(b=>b.id===258574678).rings[0]
   for(const p of [base,signalBase]){
    assert.ok(!pointIn(p,station))
    assert.ok(station.every((a,k)=>distanceToSegment(p,a,station[(k+1)%station.length])>.4))
   }
  }
  if(number==='P6813'||number==='P6820'||number==='P6821'||number==='P6822')for(const building of data.buildings){
   const ring=building.rings[0]
   assert.ok(!pointIn(base,ring)&&!pointIn(tip,ring)&&
    !ring.some((p,k)=>segmentCross(base,tip,p,ring[(k+1)%ring.length])),
    'Closed boom clears building '+building.id)
  }
  const i=road.pts.findIndex((p,k)=>k+1<road.pts.length&&segmentCross(base,tip,p,road.pts[k+1]))
  assert.ok(i>=0,'Boom crosses the road centreline')
  const [x,y]=road.pts[i],[u,v]=road.pts[i+1]
  const lateral=([a,b])=>sign*((b-y)*(u-x)-(a-x)*(v-y))/Math.hypot(u-x,v-y)
  assert.ok(lateral(base)<=-road.w/2)
  assert.ok(lateral(tip)>=road.w/2-1e-8,'Boom reaches the far edge of the approach')
 }
 for(const path of [road.pts,road.pts.slice().reverse()]){
  const l=distancePath(path),gates=routeGates(l,crossings).filter(g=>g.k===index)
  assert.equal(gates.length,1)
  const {gate,at,dir}=gates[0],origin=gate-5,state={d:origin,time:0,speed:5}
  if(number==='P6822'){
   const {base,tip}=gateGeometry(z,-dir,1)
   const [x,y,dx,dy]=along(l,gate)
   assert.ok(distanceToSegment([x,y],base,tip)<.01)
   assert.ok(Math.abs(dx*(tip[0]-base[0])+dy*(tip[1]-base[1]))<.01)
   if(dir===1)assert.ok(dy<-.95,'West gate is before the bend')
  }
  const bus={l,gates,state,target:t=>origin+t*10,half:2,width:1,maxSpeed:12}
  for(let t=start;t<end+16;t+=.1){
   const {blocked}=stateAt(t)
   advanceRoad([bus],blocked?new Set([index]):new Set(),.1)
   if(blocked)assert.ok(state.d+bus.half<gate)
  }
  assert.ok(state.d>at)
 }
})
