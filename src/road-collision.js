import {along,clamp} from './geo.js'
// A separately mapped single lane already follows the centre of traffic.
export function laneMatcher(lines=[]){
 const cells=new Map(),key=(x,y)=>Math.floor(x/24)+':'+Math.floor(y/24)
 for(const l of lines){
  if(l.detail?.[0]!=='1'||!['primary','secondary','tertiary','residential','unclassified','trunk','service'].includes(l.k))continue
  for(let i=1;i<l.pts.length;i++){
   const [x,y]=l.pts[i-1],[u,v]=l.pts[i],len=Math.hypot(u-x,v-y)
   if(!len)continue
   const dx=(u-x)/len,dy=(v-y)/len
   for(let j=0;j<=Math.ceil(len/8);j++){
    const t=Math.min(j*8,len),k=key(x+dx*t,y+dy*t)
    if(!cells.has(k))cells.set(k,new Set())
    cells.get(k).add({x:x+dx*t,y:y+dy*t,dx,dy})
   }
  }
 }
 return route=>{
  route.centered=[]
  for(let i=1;i<route.pts.length;i++){
   const lo=route.d[i-1],hi=route.d[i],[x,y,dx,dy]=along(route,(lo+hi)/2)
   let found=false
   for(let a=-1;a<=1&&!found;a++)for(let b=-1;b<=1&&!found;b++)
    for(const p of cells.get(key(x+24*a,y+24*b))||[]){
     if(Math.abs(dx*p.dx+dy*p.dy)>.96&&Math.abs((x-p.x)*p.dy-(y-p.y)*p.dx)<1.25&&Math.hypot(x-p.x,y-p.y)<5){found=true;break}
    }
   if(!found)continue
   const last=route.centered.at(-1)
   if(last&&last[1]===lo)last[1]=hi
   else route.centered.push([lo,hi])
  }
  return route
 }
}
export function laneOffset(route,d){
 let scale=1
 for(const [a,b] of route.centered||[]){
  if(d<a-10)break
  scale=Math.min(scale,clamp(Math.max(a-d,d-b)/10,0,1))
 }
 return 1.35*scale
}
// Match the renderer's right-hand lane and rigid vehicle chord.
export function roadPose(l,at,half,width=1){
 const chord=half>7?6.2:half>4.5?3.7:half>3.1?2.7:1.35
 const A=along(l,at-chord),B=along(l,at+chord),d=Math.hypot(B[0]-A[0],B[1]-A[1])
 const [x,y,ux,uy]=along(l,at),dx=d?(B[0]-A[0])/d:ux,dy=d?(B[1]-A[1])/d:uy
 const offset=laneOffset(l,at)
 return {x:x-dy*offset,y:y+dx*offset,dx,dy,half,width}
}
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
 function remove(id){const e=entries.get(id);if(!e)return;for(const k of e.keys)cells.get(k)?.delete(id);entries.delete(id)}
 function put(id,p){remove(id);const ks=keys(p);entries.set(id,{p,keys:ks});for(const k of ks){if(!cells.has(k))cells.set(k,new Set());cells.get(k).add(id)}}
 function free(p,id){for(const k of keys(p))for(const other of cells.get(k)||[])if(other!==id&&roadOverlap(p,entries.get(other).p))return false;return true}
 return {put,remove,free}
}
export function walkerBox([x,y],r){
 return {x,y,half:r,width:r,dx:1,dy:0}
}
export function collisionLimitedRoad(active,walkers=[]){
 const index=roadIndex(),pose=(v,d)=>roadPose(v.l,d,v.half,v.width||1)
 const vehicles=active.filter(v=>v.l)
 for(const w of walkers)index.put(w,walkerBox(w.p,w.r))
 for(const v of vehicles)index.put(v,pose(v,v.from))
 // Vehicles already in motion get priority over a vehicle trying to enter.
 for(const v of vehicles.sort((a,b)=>b.nextSpeed-a.nextSpeed||b.from-a.from)){
  index.remove(v)
  const distance=v.next-v.from,n=Math.max(1,Math.ceil(distance/.45))
  let safe=v.from
  for(let i=1;i<=n;i++){
   const d=v.from+distance*i/n
   if(!index.free(pose(v,d),v))break
   safe=d
  }
  v.next=safe
  index.put(v,pose(v,safe))
 }
}
