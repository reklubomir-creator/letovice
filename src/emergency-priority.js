import {along,clamp} from './geo.js'
import {roadPose,vehiclePose,roadIndex,walkerBox,laneOffset,roadOverlap} from './road-collision.js'

// This is fictional traffic only. "Active" means a call with a switched-on
// blue light, not the instantaneous phase of the flashing animation.
export const isEmergency=(kind,active)=>!!active&&['fire','ambulance','police'].includes(kind)
const relative=(p,q,dx=p.dx,dy=p.dy)=>[(q.x-p.x)*dx+(q.y-p.y)*dy,(q.x-p.x)*-dy+(q.y-p.y)*dx]
const heading=(p,q)=>p.dx*q.dx+p.dy*q.dy
const laneRoom=(v,d=v.state.d)=>{
 const lane=laneOffset(v.l,d)
 // Unmatched roads use 1.35 m; separately mapped one-way lanes use zero.
 // Only surveyed, sufficiently wide two-way corridors get lateral moves.
 return v.l.lanes?.length&&lane>=1.55?lane:0
}
const maxShiftRight=(v,d=v.state.d)=>{
 // Preview the width along the vehicle body and ahead through its braking
 // horizon. Reduce lateral movement before a narrowing, not after it.
 const [x,y,dx,dy]=along(v.l,d)
 let room=laneRoom(v,d)
 for(let t=-v.half;t<=v.half+Math.max(7,(v.state.speed||0)*2);t+=3){
  const at=d+t
  if(at<0||at>v.l.len)return 0
  const [u,w,a,b]=along(v.l,at)
  if(dx*a+dy*b<.975||Math.abs((u-x)*dy-(w-y)*dx)>1.1)return 0
  room=Math.min(room,laneRoom(v,at))
 }
 return Math.max(0,room-(v.width||1)-.18)
}
const straight=(v,start,end)=>{
 if(start<0||end>v.l.len)return false
 const [x,y,dx,dy]=along(v.l,start)
 for(let d=start;d<=end;d+=3){
  const [u,w,a,b]=along(v.l,d)
  if(!laneRoom(v,d)||dx*a+dy*b<.985||Math.abs((u-x)*dy-(w-y)*dx)>1.05)return false
  if(v.l.roundaboutArcs?.some(l=>l.b&&u>=l.b[0]-3&&u<=l.b[2]+3&&w>=l.b[1]-3&&w<=l.b[3]+3))return false
 }
 return true
}
const gateNear=(v,start,end)=>v.gates?.some(g=>g.at>=start-5&&g.gate<=end+5)
const crossingNear=(v,start,end)=>{
 const crossings=v.l.priorityCrossings
 if(!crossings?.length)return false
 const p=along(v.l,start)
 for(const z of crossings){
  const d=(z.x-p[0])*p[2]+(z.y-p[1])*p[3]
  if(d>=-4&&d<=end-start+4&&Math.abs((z.x-p[0])*p[3]-(z.y-p[1])*p[2])<7)return true
 }
 return false
}

// Returns the speed caps only for actors that must give way. A normal
// vehicle without an emergency nearby is not edited, including GPS buses.
export function emergencyPriority(items,dt,walkers=[]){
 const caps=new Map(),vehicles=items.filter(v=>v.l&&v.state.d<=v.l.len)
 const active=vehicles.filter(v=>v.emergency&&!v.gps)
 // Expire the short signal tail even after all emergency vehicles have gone.
 for(const v of vehicles)if(v.state.signalHold>0){
  v.state.signalHold=Math.max(0,v.state.signalHold-dt)
  if(!v.state.signalHold)v.state.maneuverSignal=0
 }
 if(!active.length&&!vehicles.some(v=>v.state.lateral||v.state.passing))return caps
 const index=roadIndex(),poses=new Map(),shiftTo=new Map()
 for(const v of vehicles){const p=vehiclePose(v);poses.set(v,p);index.put(v,p)}
 for(const w of walkers)index.put(w,walkerBox(w.p,w.r))
 const cap=(v,n)=>caps.set(v.state,Math.min(caps.get(v.state)??Infinity,n))
 const shift=(v,n)=>shiftTo.set(v,n)
 for(const e of active){
  const st=e.state,p=poses.get(e),base=roadPose(e.l,st.d,e.half,e.width)
  const speed=Math.max(0,st.speed||0),reach=clamp(speed*3.5+25,48,90)
  const near=[...index.nearby(p,Math.max(145,reach+70))].filter(o=>o!==e&&poses.has(o))
  const ahead=near.map(v=>{const q=poses.get(v),[u,l]=relative(base,q);return {v,q,u,l,dot:heading(base,q)}})
  // The passing choice persists until its entire body has cleared the car;
  // never snap back to the original lane when just the nose is in front.
  let leader=ahead.find(o=>o.v.state===st.passing&&!o.v.gps&&!o.v.emergency)
  if(leader&&leader.u < -e.half-leader.v.half-3){st.passing=null;leader=null}
  if(!leader&&st.passing)st.passing=null
  if(!leader){
   leader=ahead.filter(o=>!o.v.emergency&&!o.v.gps&&o.dot>.94&&Math.abs(o.l)<1.8&&o.u>e.half+o.v.half&&o.u<reach)
    .sort((a,b)=>a.u-b.u)[0]
   if(leader){
    const v=leader.v,d=st.d,span=Math.max(24,leader.u+v.half+e.half+12),end=d+span
    const available=laneRoom(e,d),right=maxShiftRight(v),left=available?Math.min(available*2,2.7):0
    const clearOpposite=!ahead.some(o=>o.v!==v&&o.u>-e.half-7&&o.u<span+Math.max(45,(o.v.state.speed||0)*5+20)&&Math.abs(o.l)<8&&o.dot<.78)
    const room=laneRoom(v)>0&&right>=.12&&left+right>e.width+v.width+.28
    if(room&&clearOpposite&&straight(e,d-e.half-2,end+22)&&straight(v,v.state.d-v.half-2,v.state.d+v.half+5)&&
     !gateNear(e,d,end)&&!crossingNear(e,d,end)){
      st.passing=v.state
    }else leader=null
   }
  }
  if(leader&&st.passing===leader.v.state){
   const v=leader.v,right=maxShiftRight(v),available=laneRoom(e)
   // Cars yield to their right edge. The emergency uses the minimum
   // centre/left displacement necessary to obtain swept body clearance.
   shift(v,right);cap(v,0)
   const left=available?clamp(e.width+v.width+.32-right,0,Math.min(available*2,2.7)):0
   shift(e,-left);cap(e,Math.abs((st.lateral||0)+left)>.30?Math.min(e.maxSpeed,8.5):e.maxSpeed)
  }
  for(const {v,q,u,l,dot} of ahead){
   if(v.emergency||v.gps||v===leader?.v||u< -e.half-v.half-4||u>reach)continue
   if(dot>.82&&Math.abs(l)<2.1&&u>0){
    // If there isn't enough room to pass, do not stop the only usable
    // lane. Yield visibly at the edge if possible and travel slowly.
    const right=maxShiftRight(v)
    if(right>.10)shift(v,right)
    cap(v,st.passing&&u<reach*.75&&right>.1?3:6)
   }else if(dot<-.8&&Math.abs(l)<6&&u>0){
    const right=maxShiftRight(v)
    if(right>.10)shift(v,right)
    // An oncoming simulated driver can normally keep rolling slowly;
    // stop only if a passing emergency currently occupies its corridor.
    if(st.passing&&Math.abs(l)<5)cap(v,u<35?0:4)
    else cap(v,7)
   }else if(Math.abs(dot)<=.82&&u>0&&u<45&&Math.abs(l)<18){
    // Stop traffic that would cross the approaching emergency's path.
    // Vehicles that are already inside the crossing must clear it.
    const crossAhead=-l/(q.dx*(-base.dy)+q.dy*base.dx||1)
    if(crossAhead>v.half+1&&crossAhead<Math.max(12,(v.state.speed||0)*2.5))cap(v,Math.sqrt(Math.max(0,2*3.5*(crossAhead-v.half-2.2))))
   }
  }
 }
 // Execute gradually with the same collision index used by longitudinal
 // movement. Neither teleports, transparent overlaps nor kerb escapes.
 for(const v of vehicles.sort((a,b)=>Number(!!a.emergency)-Number(!!b.emergency))){
  const st=v.state,current=st.lateral||0,wanted=v.gps?0:shiftTo.get(v)||0
  if(!current&&!wanted)continue
  if(!shiftTo.has(v)&&st.passing)st.passing=null
  // Right when yielding, left when returning. For the passing emergency
  // the signs naturally reverse. Hold through a complete blink cycle.
  if(Math.abs(wanted-current)>.025&&!v.gps){
   st.maneuverSignal=Math.sign(wanted-current);st.signalHold=.85
  }
  const proposed=current+clamp(wanted-current,-1.7*dt,1.7*dt)
  if(Math.abs(proposed-current)<1e-6)continue
  let safe=current
  const count=Math.max(1,Math.ceil(Math.abs(proposed-current)/.15))
  index.remove(v)
  for(let i=1;i<=count;i++){
   const off=current+(proposed-current)*i/count
   if(!index.free(roadPose(v.l,st.d,v.half,v.width,off),v))break
   safe=off
  }
  st.lateral=Math.abs(safe)<.0001?0:safe
  index.put(v,vehiclePose(v))
 }
 return caps
}

// Approach envelopes are on existing road axes only. An agent already
// crossing is allowed to leave; other pedestrians wait off the road.
export function emergencyApproach(items){
 const index=roadIndex()
 for(const v of items)if(v.emergency&&v.l&&v.state.d<=v.l.len){
  const d=v.state.d,to=Math.min(v.l.len,d+clamp((v.state.speed||0)*2.8+20,32,72))
  for(let at=d;at<=to;at+=3){
   const [x,y,dx,dy]=along(v.l,at)
   index.put({}, {x,y,dx,dy,half:2.5,width:Math.max(2.4,laneOffset(v.l,at)*2+.2)})
  }
 }
 return (p,r)=>index.free(walkerBox(p,r))
}
