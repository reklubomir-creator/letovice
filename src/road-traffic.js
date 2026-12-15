import {along,clamp} from './geo.js'
import {collisionLimitedRoad} from './road-collision.js'
import {segmentCross,gateOffset} from './topology.js'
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
 return out.sort((a,b)=>a.gate-b.gate)
}
// Persistent route progress. Virtual travel time is paused by a queue; buses
// retain their stop dwell times and never jump to the published timetable.
export function advanceRoad(items,closed,dt,walkers=[]){
 const active=[]
 for(const v of items){
  const st=v.state,from=st.d,desired=Math.max(from,v.target(st.time+dt))
  const speed=Math.max(0,st.speed||0),nextSpeed=Math.min(v.maxSpeed,speed+2.2*dt)
  const target=Math.min(desired,from+Math.max(nextSpeed,.1)*dt)
  const gate=v.gates.find(g=>g.gate+v.half+2>=from&&g.gate-from<160)
  active.push({...v,from,next:target,gate,nextSpeed})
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
   if(closed.has(v.gate.k)&&v.from<=stop+.05)v.next=Math.min(v.next,Math.max(v.from,stop))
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
 }
}
