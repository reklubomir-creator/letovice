import {routeSpeed} from './osm-traffic.js'
import {along,clamp} from './geo.js'
import {collisionLimitedRoad,vehiclePose,roadIndex} from './road-collision.js'
import {segmentCross,gateOffset} from './topology.js'
import {emergencyPriority} from './emergency-priority.js'
// Compute longitudinal stop lines once for each route. Only actual crossings
// of the road axis qualify; passing near the crossing is insufficient.
export function routeGates(path,crossings){
 const out=[]
 for(let k=0;k<crossings.length;k++){
  const z=crossings[k],co=Math.cos(z.angle),si=Math.sin(z.angle),w=z.w/2+1.5
  const p=(u,v)=>[z.x+u*co-v*si,z.y+u*si+v*co]
  for(let i=1;i<path.pts.length;i++){
   const a=path.pts[i-1],b=path.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)
   const cosine=(dx*co+dy*si)/(len||1)
   if(Math.abs(cosine)<.65)continue
   const q=segmentCross(a,b,p(0,-w),p(0,w))
   if(!q)continue
   const at=path.d[i-1]+Math.hypot(q[0]-a[0],q[1]-a[1]),dir=Math.sign(cosine)
   const gate=at-gateOffset(z,-dir)/Math.abs(cosine)
   if(gate<0||out.some(g=>g.k===k&&Math.abs(g.at-at)<2))continue
   out.push({k,dir,gate,at})
  }
 }
 out.sort((a,b)=>a.gate-b.gate)
 // On a through route the branches of one installation share the first
 // stop line, so a car already inside the crossing can clear both tracks.
 return out.filter((g,i)=>{
  const owner=crossings[g.k].signalOwner??g.k
  for(let j=i-1;j>=0;j--){
   const before=out[j]
   if(before.k!==g.k&&(crossings[before.k].signalOwner??before.k)===owner&&Math.abs(g.at-before.at)<20)return false
  }
  return true
 })
}
// Predict a moving leader using oriented lane geometry and, on shared paths,
// actual arc distance. No changes to live GPS positions or route reservations.
export function followingCaps(items){
 const index=roadIndex(),poses=new Map(),result=new Map()
 for(const v of items)if(v.l){const pose=vehiclePose(v);poses.set(v,pose);index.put(v,pose)}
 for(const v of items){
  if(v.gps||!poses.has(v))continue
  const p=poses.get(v),speed=Math.max(0,v.state.speed||0),reach=Math.min(65,Math.max(20,speed*2.7+v.half+10))
  let cap=Infinity
  for(const other of index.nearby(p,reach)){
   if(other===v)continue
   const q=poses.get(other),x=q.x-p.x,y=q.y-p.y
   const same=v.l===other.l,heading=p.dx*q.dx+p.dy*q.dy
   const ahead=same?other.state.d-v.state.d:x*p.dx+y*p.dy
   if(ahead<=0||ahead>reach)continue
   if((v.state.lateral||other.state.lateral)&&heading>.84&&Math.abs(x*p.dy-y*p.dx)>=p.width+q.width+.21)continue
   if(!same&&(heading<.67||Math.abs(x*p.dy-y*p.dx)>Math.min(p.width,q.width)+.6))continue
   const gap=ahead-p.half-q.half-1.6,leader=Math.max(0,other.state.speed||0)
   // Time headway control approaches the leader's speed, not an abrupt stop.
   const spacing=1.15*Math.max(0,leader)+1.4
   const comfort=Math.max(0,leader+(gap-spacing)/1.7)
   const braking=Math.sqrt(Math.max(0,leader*leader+2*3*Math.max(0,gap)))
   cap=Math.min(cap,comfort,braking)
  }
  if(Number.isFinite(cap))result.set(v,cap)
 }
 return result
}
// Persistent route progress. Virtual travel time is paused by a queue; buses
// retain their stop dwell times and never jump to the published timetable.
export function advanceRoad(items,closed,dt,walkers=[],followingCache=null){
 const emergencyCaps=emergencyPriority(items,dt,walkers)
 // The comfort predictor is not the collision solver. Refresh at 4 Hz in
 // the live map, while the actual safety envelope is checked each step.
 let following
 if(followingCache){
  followingCache.remaining=(followingCache.remaining??0)-dt
  if(!followingCache.caps||followingCache.remaining<=0){
   followingCache.caps=new Map([...followingCaps(items)].map(([v,cap])=>[v.state,cap]))
   followingCache.remaining=.25
  }
  following=followingCache.caps
 }else following=new Map([...followingCaps(items)].map(([v,cap])=>[v.state,cap]))
 const active=[]
 for(const v of items){
  const st=v.state,from=st.d,desired=Math.max(from,v.target(st.time+dt))
  const speed=Math.max(0,st.speed||0),cap=v.gps?v.maxSpeed:routeSpeed(v.l,from,v.maxSpeed,v.emergency?1.38:1)
  const emergencyCap=emergencyCaps.get(st)??Infinity
  const wanted=Math.min(cap,following.get(st)??Infinity,emergencyCap)
  const nextSpeed=Math.min(cap,wanted<speed?Math.max(wanted,speed-3.5*dt):Math.min(wanted,speed+2.2*dt))
  const target=Math.min(desired,from+Math.max(nextSpeed,emergencyCap===0?0:.1)*dt)
  const gate=v.gates.find(g=>g.gate+v.half+2>=from&&g.gate-from<160)
  active.push({...v,from,next:target,gate,nextSpeed,waitsForEmergency:emergencyCap===0&&nextSpeed<.015,wantsMove:desired>from+.002})
 }
 // Compare different routes approaching the same crossing on the same side.
 const groups=new Map()
 for(const v of active)if(v.gate){
  const k=v.gate.k+':'+v.gate.dir
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(v)
 }
 for(const vs of groups.values()){
  vs.sort((a,b)=>(a.gate.gate-a.from-a.half)-(b.gate.gate-b.from-b.half))
  let leader=null
  for(const v of vs){
   const line=v.gate.gate,stop=line-v.half-1
   // A vehicle already across its stop line clears the crossing.
   if(closed.has(v.gate.k)&&v.from<=stop+.05){v.next=Math.min(v.next,Math.max(v.from,stop));if(v.next<=v.from+.002)v.waitsForGate=true}
   if(leader){
    const limit=line-(leader.gate.gate-leader.next+leader.half+v.half+2)
    v.next=Math.min(v.next,Math.max(v.from,limit))
   }
   leader=v
  }
 }
 collisionLimitedRoad(active,walkers)
 for(const v of active){
  const st=v.state,delta=Math.max(0,v.next-v.from)
  // Advance virtual time only as far as the actual travelled distance permits.
  let lo=st.time,hi=lo+dt
  if(v.target(st.time+dt)<=v.from+delta+.001)lo=hi
  else for(let j=0;j<13;j++){const m=(lo+hi)/2;if(v.target(m)<=v.from+delta+.001)lo=m;else hi=m}
  st.time=lo;st.d=v.from+delta;st.speed=dt>0?delta/dt:st.speed
  // Only count an unwanted standstill caused by another vehicle. A scheduled
  // stop, pedestrian, closed gate or an ordinary moving queue is not a jam.
  const blockers=(v.blockers||[]).filter(o=>o.state).map(o=>o.state)
  const blocked=v.wantsMove&&!v.waitsForGate&&!v.waitsForEmergency&&delta<.015*dt&&blockers.length>0&&!(v.blockers||[]).some(o=>!o.state)
  st.blockedFor=blocked?(st.blockedFor||0)+dt:0
  st.blockedBy=blocked?blockers:[]
 }
 return deadlockVictims(items)
}

// A wait-for cycle is different from a queue: every member waits for another
// member. Release only simulated traffic, never a service with a fresh fix.
export function deadlockVictims(items,threshold=8){
 const eligible=new Map(items.filter(v=>v.state.blockedFor>=threshold).map(v=>[v.state,v]))
 const visited=new Set(),stack=[],onStack=new Set(),victims=new Set()
 function visit(st){
  if(onStack.has(st)){
   const cycle=stack.slice(stack.indexOf(st)).map(s=>eligible.get(s))
   const options=cycle.filter(v=>!v.gps&&!v.emergency).sort((a,b)=>Number(!!a.bus)-Number(!!b.bus)||String(a.id).localeCompare(String(b.id)))
   if(options.length)victims.add(options[0].id)
   return
  }
  if(visited.has(st))return
  visited.add(st);onStack.add(st);stack.push(st)
  for(const other of st.blockedBy||[])if(eligible.has(other))visit(other)
  stack.pop();onStack.delete(st)
 }
 for(const st of eligible.keys())visit(st)
 return victims
}
