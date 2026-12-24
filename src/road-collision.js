import {along,clamp,prazskaFork,forkRun} from './geo.js'
// A separately mapped single lane already follows the centre of traffic.
export function laneMatcher(lines=[],mappedRoads={}){
 const manual=new Set([283082965,1370663842,1370663848,39116457,299638891,1168439642,1049820432,871719196,37200905,1582479118,1582479119,1582479120])
 const cells=new Map(),key=(x,y)=>Math.floor(x/24)+':'+Math.floor(y/24)
 for(const l of lines){
  const single=l.detail?.[0]==='1'
  if(!['primary','secondary','tertiary','residential','unclassified','trunk','service','motorway'].includes(l.k))continue
  if(!single&&!(l.w>=6.3))continue
  const raw=mappedRoads[l.id]?.tags?.width
  const measured=typeof raw==='string'&&/^\s*\d+(?:\.\d+)?\s*m?\s*$/.test(raw)?parseFloat(raw):null
  const width=measured>=2&&measured<=20&&!manual.has(l.id)&&!l.pavement?Math.min(l.w,measured):l.w
  const offset=single?0:Math.min(2.28,width/4)
  for(let i=1;i<l.pts.length;i++){
   const [x,y]=l.pts[i-1],[u,v]=l.pts[i],len=Math.hypot(u-x,v-y)
   if(!len)continue
   const dx=(u-x)/len,dy=(v-y)/len
   for(let j=0;j<=Math.ceil(len/8);j++){
    const t=Math.min(j*8,len),k=key(x+dx*t,y+dy*t)
    if(!cells.has(k))cells.set(k,new Set())
    cells.get(k).add({x:x+dx*t,y:y+dy*t,dx,dy,offset})
   }
  }
 }
 // The two branches north of the I/43 zebra share the last surveyed
 // point of the two-way road. Timetable paths can skip that point, so
 // a midpoint-only match applies the one-way offset too early.
 const main=lines.find(l=>l.id===113989420),north=lines.find(l=>l.id===1370663845),south=lines.find(l=>l.id===784325667)
 const merge=main?.pts.find(([x,y])=>north?.pts.some(([u,v])=>x===u&&y===v)&&south?.pts.some(([u,v])=>x===u&&y===v))
 return route=>{
  route.centered=[];route.lanes=[]
  const match=(lo,hi)=>{
   if(hi-lo<.001)return
   const [x,y,dx,dy]=along(route,(lo+hi)/2)
   let best=Infinity,offset=1.35
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)
    for(const p of cells.get(key(x+24*a,y+24*b))||[]){
     const lateral=Math.abs((x-p.x)*p.dy-(y-p.y)*p.dx)
     if(lateral>=1.25||lateral>=best||Math.abs(dx*p.dx+dy*p.dy)<=.96||Math.hypot(x-p.x,y-p.y)>=5)continue
     best=lateral;offset=p.offset
    }
   const prev=route.lanes.at(-1)
   if(prev&&prev[2]===offset)prev[1]=hi
   else route.lanes.push([lo,hi,offset])
   if(offset!==0)return
   const last=route.centered.at(-1)
   if(last&&last[1]===lo)last[1]=hi
   else route.centered.push([lo,hi])
  }
  for(let i=1;i<route.pts.length;i++){
   const lo=route.d[i-1],hi=route.d[i]
   if(merge&&hi-lo>2){
    const [x,y]=route.pts[i-1],[u,v]=route.pts[i],dx=(u-x)/(hi-lo),dy=(v-y)/(hi-lo)
    const mx=merge[0]-x,my=merge[1]-y,d=mx*dx+my*dy
    if(d>.15&&d<hi-lo-.15&&Math.abs(mx*dy-my*dx)<.8){
     match(lo,lo+d);match(lo+d,hi);continue
    }
   }
   match(lo,hi)
  }
  for(const lane of route.lanes){
   if(lane[2]!==0)continue
   for(const at of lane.slice(0,2)){
    const [x,y]=along(route,at)
    if(Math.hypot(x-prazskaFork[0],y-prazskaFork[1])<.2)lane.fork=at
   }
  }
  return route
 }
}
export function laneOffset(route,d){
 const lanes=route.lanes
 if(!lanes?.length)return 1.35
 let lo=0,hi=lanes.length-1
 while(lo<hi){
  const m=(lo+hi)>>1
  if(d>lanes[m][1])lo=m+1
  else hi=m
 }
 const [a,b,target]=lanes[lo]
 // Blend on the wider side of a narrowing. On a divided carriageway
 // the centreline itself diverges, so taper inside its first/last metres.
 const prev=lanes[lo-1]?.[2]??target,next=lanes[lo+1]?.[2]??target
 const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
 // Finish the lateral shift at 25 m, leaving clearance at the kerb.
 const fork=lanes[lo].fork
 if(fork!=null&&Math.abs(d-fork)<forkRun)return 2*Math.max(0,1-Math.abs(d-fork)/25)
 if(target===0)return Math.max(prev*smooth(1-(d-a)/16),next*smooth(1-(b-d)/16))
 return Math.min(target,prev?prev+(target-prev)*smooth((d-a)/20):target,
  next?next+(target-next)*smooth((b-d)/20):target)
}
// Match the renderer's right-hand lane and rigid vehicle chord.
export function roadPose(l,at,half,width=1,lateral=0){
 const chord=half>7?6.2:half>4.5?3.7:half>3.1?3.5:3.1
 const A=along(l,at-chord),B=along(l,at+chord),d=Math.hypot(B[0]-A[0],B[1]-A[1])
 const [x,y,ux,uy]=along(l,at),dx=d?(B[0]-A[0])/d:ux,dy=d?(B[1]-A[1])/d:uy
 const offset=laneOffset(l,at)+lateral
 // Round a sharp vertex without changing timetable distance or moving
 // endpoints. Limit the adjustment on hairpins and at turnarounds.
 const mx=(A[0]+B[0])/2-x,my=(A[1]+B[1])/2-y
 const k=at>=chord&&at+chord<=l.len&&d>chord?Math.min(.5,.75/(Math.hypot(mx,my)||1)):0
 const pose={x:x+mx*k-dy*offset,y:y+my*k+dx*offset,dx,dy,half,width}
 // Long vehicles follow the corrected lane tangent across the fork.
 if(Math.abs(x-prazskaFork[0])<20&&Math.abs(y-prazskaFork[1])<36&&
    l.lanes?.some(lane=>Math.abs(at-lane.fork)<forkRun+chord)){
  const a=laneOffset(l,at-chord),b=laneOffset(l,at+chord)
  const vx=B[0]-B[3]*b-A[0]+A[3]*a,vy=B[1]+B[2]*b-A[1]-A[2]*a
  const length=Math.hypot(vx,vy)
  if(length>.01){pose.dx=vx/length;pose.dy=vy/length}
 }
 return pose
}
// Physics, visible sprites and spawn checks all use the same lateral position.
export const vehiclePose=(v,d=v.state.d)=>roadPose(v.l,d,v.half,v.width||1,v.state?.lateral||0)
// Separating-axis test for two oriented ground-plane rectangles.
export function roadOverlap(a,b,gap=.20){
 const dx=b.x-a.x,dy=b.y-a.y
 for(const [x,y] of [[a.dx,a.dy],[-a.dy,a.dx],[b.dx,b.dy],[-b.dy,b.dx]]){
  const radius=v=>Math.abs(x*v.dx+y*v.dy)*v.half+Math.abs(-x*v.dy+y*v.dx)*v.width
  if(Math.abs(x*dx+y*dy)>=radius(a)+radius(b)+gap)return false
 }
 return true
}
export function roadIndex(){
 const cells=new Map(),entries=new Map(),size=24
 const keys=p=>{const out=[],r=p.half+p.width+.5
  for(let x=Math.floor((p.x-r)/size);x<=Math.floor((p.x+r)/size);x++)for(let y=Math.floor((p.y-r)/size);y<=Math.floor((p.y+r)/size);y++)out.push(x+','+y)
  return out
 }
 function remove(id){const e=entries.get(id);if(!e)return;for(const k of e.keys){const cell=cells.get(k);cell?.delete(id);if(!cell?.size)cells.delete(k)}entries.delete(id)}
 function put(id,p){remove(id);const ks=keys(p);entries.set(id,{p,keys:ks});for(const k of ks){if(!cells.has(k))cells.set(k,new Set());cells.get(k).add(id)}}
 function blockers(p,id){const out=new Set();for(const k of keys(p))for(const other of cells.get(k)||[])if(other!==id&&roadOverlap(p,entries.get(other).p))out.add(other);return [...out]}
 function free(p,id){return blockers(p,id).length===0}
 function nearby(p,r){
  const found=new Set()
  for(const k of keys({x:p.x,y:p.y,half:r,width:0}))for(const id of cells.get(k)||[])found.add(id)
  return found
 }
 return {put,remove,free,nearby,blockers}
}
export function walkerBox([x,y],r){
 return {x,y,half:r,width:r,dx:1,dy:0}
}
export function collisionLimitedRoad(active,walkers=[]){
 const index=roadIndex(),memo=new Map()
 const pose=(v,d)=>{
  let cache=memo.get(v);if(!cache){cache=new Map();memo.set(v,cache)}
  if(!cache.has(d))cache.set(d,vehiclePose(v,d))
  return cache.get(d)
 }
 const vehicles=active.filter(v=>v.l)
 for(const w of walkers)index.put(w,walkerBox(w.p,w.r))
 for(const v of vehicles)index.put(v,pose(v,v.from))
 // Vehicles already in motion get priority over a vehicle trying to enter.
 for(const v of vehicles.sort((a,b)=>Number(!!b.gps)-Number(!!a.gps)||Number(!!b.emergency)-Number(!!a.emergency)||b.nextSpeed-a.nextSpeed||b.from-a.from)){
  v.blockers=[]
  index.remove(v)
  const owner=v.state||v
  const yielding=owner.yieldsTo
  owner.yieldsTo=null
  // Yield before entering a bend if the oncoming vehicle could pass
  // here but could no longer clear our next position.
  if(v.next>v.from&&!v.state?.passing){
   const here=pose(v,v.from),next=pose(v,v.next)
   // An oncoming semi needs room for its whole length before a narrow
   // turn. Include the longest reserved vehicle in the broad phase.
   for(const other of index.nearby(here,v.half+22)){
    if(!other.l||(other.state||other).yieldsTo===owner||other.next<=other.from)continue
    const front=pose(other,other.from),x=front.x-here.x,y=front.y-here.y
    if(yielding===(other.state||other)&&x*front.dx+y*front.dy<0&&here.dx*front.dx+here.dy*front.dy<.1&&Math.hypot(x,y)<v.half+other.half+16){owner.yieldsTo=yielding;v.next=v.from;break}
    const ahead=here.dx*x+here.dy*y,reach=v.half+other.half+13
    if(ahead<0||ahead>reach||front.dx*here.dx+front.dy*here.dy>.1||
       x*front.dx+y*front.dy>0||Math.abs(x*here.dy-y*here.dx)>13)continue
    let obstructed=false,clear=true
    const end=Math.min(other.l.len,other.from+ahead+Math.abs(x*here.dy-y*here.dx)+v.half+other.half+4)
    for(let d=Math.ceil(other.from*4)/4;d<=end;d+=.25){
     const q=pose(other,d)
     if(roadOverlap(here,q)){clear=false;break}
     if(roadOverlap(next,q))obstructed=true
    }
    if(clear&&obstructed){owner.yieldsTo=other.state||other;v.next=v.from;break}
   }
  }
  const distance=v.next-v.from,n=Math.max(1,Math.ceil(distance/.45))
  let safe=v.from
  for(let i=1;i<=n;i++){
   const d=v.from+distance*i/n
   const blocked=index.blockers(pose(v,d),v)
   if(blocked.length){v.blockers=blocked;break}
   safe=d
  }
  if(safe===v.from&&owner.yieldsTo&&!v.blockers.length){
   const other=vehicles.find(o=>(o.state||o)===owner.yieldsTo)
   if(other)v.blockers=[other]
  }
  v.next=safe
  index.put(v,pose(v,safe))
 }
}

