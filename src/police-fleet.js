import {along,clamp,distancePath,pointIn} from './geo.js'
import {activityTime,stableRoll} from './day-rhythm.js'
import {pedestrianClearance} from './pedestrian-space.js'
import {schoolPatrolLayout} from './school-patrol.js'
import {laneMatcher} from './road-collision.js'
// All staffing and movements are fictional; not operational police data.
export const policeStations={municipal:{p:[-122.6,31],building:113989799},state:{p:[1.8,28.2],building:113990012}}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),xy=p=>[p.x,p.y]
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const unique=pts=>pts.filter((p,i)=>!i||dist(p,pts[i-1])>.015)
const roads=new Set(['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service'])
class Heap{
 constructor(){this.a=[]}
 push(x){let a=this.a,i=a.length;a.push(x);while(i){const p=(i-1)>>1;if(a[p][0]<=x[0])break;a[i]=a[p];i=p}a[i]=x}
 pop(){const a=this.a,r=a[0],x=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1][0]<a[j][0])j++;if(a[j][0]>=x[0])break;a[i]=a[j];i=j}a[i]=x}return r}
}
export function roadPlanner(data,allowSquare=false,radius=1900){
 const nodes=[],ids=new Map(),edges=[]
 const add=p=>{const k=p.map(x=>Math.round(x*10)).join(':');if(!ids.has(k)){ids.set(k,nodes.length);nodes.push({p,next:[]})}return ids.get(k)}
 for(const l of data.lines){
  if((l.policeOnly&&!allowSquare)||!roads.has(l.k)||!l.pts.some(p=>dist(p,[0,0])<radius))continue
  for(let i=1;i<l.pts.length;i++){
   const a=l.pts[i-1],b=l.pts[i],w=dist(a,b);if(w<.03)continue
   const u=add(a),v=add(b),one=l.detail?.[4],forward=one!==-1,back=one!==1
   if(forward)nodes[u].next.push([v,w]);if(back)nodes[v].next.push([u,w])
   edges.push({a,b,u,v,w,forward,back,square:!!l.policeOnly})
  }
 }
 const match=laneMatcher(data.lines.filter(l=>allowSquare||!l.policeOnly))
 const access=(p,q)=>{
  const d=dist(p,q);if(d>45)return false
  const nearby=data.buildings.filter(b=>p[0]>=b.b[0]-d-3&&p[0]<=b.b[2]+d+3&&p[1]>=b.b[1]-d-3&&p[1]<=b.b[3]+d+3)
  for(let i=0;i<=Math.ceil(d);i++){const s=mix(p,q,i/Math.max(1,Math.ceil(d)));if(nearby.some(b=>pointIn(s,b.rings[0])&&!b.rings.slice(1).some(r=>pointIn(s,r))))return false}
  return true
 }
 const cache=new WeakMap()
 const connections=bay=>{
  if(cache.has(bay))return cache.get(bay)
  const p=xy(bay),result=edges.filter(e=>bay.stateForecourt?e.square:!e.square).map(e=>{
   const dx=e.b[0]-e.a[0],dy=e.b[1]-e.a[1],t=clamp(((p[0]-e.a[0])*dx+(p[1]-e.a[1])*dy)/(e.w*e.w),0,1),q=mix(e.a,e.b,t)
   return {...e,t,q,gap:dist(p,q)}
  }).filter(e=>e.gap<=(bay.stateForecourt?9:45)).sort((a,b)=>a.gap-b.gap).slice(0,20).filter(e=>access(p,e.q)).slice(0,5)
  cache.set(bay,result);return result
 }
 return (from,to)=>{
  const A=xy(from),B=xy(to),start=connections(from),end=connections(to)
  if(!start.length||!end.length)return null
  const heap=new Heap(),cost=new Map(),prev=new Map(),first=new Map()
  const put=(id,d,parent,e)=>{if(d>=(cost.get(id)??Infinity))return;cost.set(id,d);prev.set(id,parent);first.set(id,e);heap.push([d,id])}
  for(const e of start){if(e.forward)put(e.v,e.gap*2+(1-e.t)*e.w,null,e);if(e.back)put(e.u,e.gap*2+e.t*e.w,null,e)}
  while(heap.a.length){const [d,id]=heap.pop();if(d!==cost.get(id))continue;for(const [v,w] of nodes[id].next)put(v,d+w,id,first.get(id))}
  let best=null,score=Infinity
  for(const e of end)for(const [id,d,ok] of [[e.u,e.t*e.w,e.forward],[e.v,(1-e.t)*e.w,e.back]]){
   const s=(cost.get(id)??Infinity)+d+e.gap*2;if(ok&&s<score){score=s;best={id,e}}
  }
  // A trip may start and finish on the same directed edge without reaching a node.
  let direct=null
  for(const a of start)for(const b of end){
   if(a.u!==b.u||a.v!==b.v)continue
   if(!(a.forward&&b.t>=a.t||a.back&&b.t<=a.t))continue
   const s=(a.gap+b.gap)*2+Math.abs(b.t-a.t)*a.w
   if(s<score){score=s;direct={a,b}}
  }
  if(!best&&!direct)return null
  const chain=[];let id=best?.id
  if(!direct)while(id!==null&&id!==undefined){chain.unshift(nodes[id].p);id=prev.get(id)}
  const a=direct?.a||first.get(best.id),b=direct?.b||best.e,pts=unique([A,a.q,...chain,b.q,B])
  if(pts.length<2)return null
  const route=distancePath(pts);match(route)
  const lo=dist(A,a.q),hi=route.len-dist(B,b.q)
  route.lanes=[[0,lo,0],...route.lanes.map(([x,y,o])=>[Math.max(x,lo),Math.min(y,hi),o]).filter(([x,y])=>y>x),[hi,route.len,0]]
  return route
 }
}
function* footRoute(from,to,clear,zebras,otherCars,strict=true){
 const step=.65,at=(i,j)=>[from[0]+i*step,from[1]+j*step]
 const allowed=p=>clear.safe(p,.42)&&(!strict||!clear.inRoad(p)||zebras.some(z=>dist(p,[z.x,z.y])<z.w/2+3.4))&&!otherCars.some(c=>dist(p,xy(c))<1.12)
 const link=(a,b)=>allowed(mix(a,b,.5))&&allowed(b)
 if(!allowed(from)||!allowed(to))return null
 const heap=new Heap(),best=new Map([['0:0',0]]),parent=new Map(),points=new Map([['0:0',from]])
 heap.push([dist(from,to),[0,0]])
 let goal=null,count=0
 while(heap.a.length&&count++<35000){
  if((count&63)===0)yield
  const [priority,[i,j]]=heap.pop(),k=i+':'+j,p=at(i,j),g=best.get(k)
  if(priority>g+dist(p,to)+.0001)continue
  if(dist(p,to)<1&&link(p,to)){goal=k;break}
  for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const u=i+di,v=j+dj,q=at(u,v),id=u+':'+v,n=g+dist(p,q)
   if(n>190||n+dist(q,to)>210||n>=(best.get(id)??Infinity)||!link(p,q))continue
   best.set(id,n);parent.set(id,k);points.set(id,q);heap.push([n+dist(q,to),[u,v]])
  }
 }
 if(!goal)return null
 const pts=[to];while(goal!==undefined){pts.unshift(points.get(goal));goal=parent.get(goal)}
 return distancePath(unique(pts))
}
const isCar=p=>!p.depot&&!p.heavy&&!p.truckYard
const nearest=(parking,p,max=100)=>parking.filter(c=>isCar(c)&&dist(xy(c),p)<max).sort((a,b)=>dist(xy(a),p)-dist(xy(b),p))
// Use the same deterministic route planner in synchronous tests and sliced browser startup.
export function policeFleetLayout(data,parking,clearance){
 const steps=policeFleetLayoutSteps(data,parking,clearance)
 let next=steps.next();while(!next.done)next=steps.next();return next.value
}
export function* policeFleetLayoutSteps(data,parking,clearance){
 const municipal=nearest(parking,policeStations.municipal.p,100)[0]||null
 // Dedicated illustrative spaces along the square-facing facade, not public parking.
 const angle=Math.atan2(2.7,20.5),dx=Math.cos(angle),dy=Math.sin(angle)
 const state=[[-5.3,17.8],[6.8,19.4]].map(([x,y])=>({
  x,y,angle,stateForecourt:true,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]]),at:5
 }))
 const home=[municipal,...state].filter(Boolean),reserved=new Set(home),route=roadPlanner(data,true),fleet=[]
 for(const [i,bay] of home.entries()){
  const kind=bay===municipal?'municipal':'state',outings=[]
  const targets=parking.filter(p=>isCar(p)&&!reserved.has(p)&&dist(xy(p),xy(bay))>200&&dist(xy(p),xy(bay))<1100)
  const lots=[...new Map(targets.map(p=>[p.lot,p])).values()].sort((a,b)=>stableRoll(a.lot,i)-stableRoll(b.lot,i))
  for(const dest of lots.slice(0,12)){yield;const out=route(bay,dest),back=route(dest,bay);if(out&&back){outings.push({out,back,dest});if(outings.length>=3)break}}
  fleet.push({id:'police-'+i,kind,bay,outings})
 }
 const school=schoolPatrolLayout(data,parking,clearance);let duty=null
 if(municipal&&school.officers.length){
  yield
  const walkClear=pedestrianClearance({...data,zones:data.zones.filter(z=>z.k!=='parking')})
  yield
  const officers=school.officers.slice(0,4)
  const candidates=nearest(parking,officers[0].p,180).filter(p=>!reserved.has(p)&&officers.every(o=>dist(o.p,xy(p))>7))
  const zebras=data.transport?.zebras||[]
  // Prefer paths via the zebra; the clearance-checked local parking approach
  // is the fallback where the map has no separately drawn footway.
  for(const strict of [true,false]){
   for(const bay of candidates.slice(0,22)){
    yield
    const out=route(municipal,bay),back=route(bay,municipal);if(!out||!back)continue
    const buffer=parking.filter(p=>p!==bay&&dist(xy(p),xy(bay))<=5)
    const local=parking.filter(p=>p!==bay&&dist(xy(p),xy(bay))<65&&!buffer.includes(p)),walking=[]
    for(const [i,o] of officers.entries()){
     let walk=null
     for(const side of [i%2?1:-1,i%2?-1:1]){
      const p=[bay.x-Math.sin(bay.angle)*side*1.35,bay.y+Math.cos(bay.angle)*side*1.35]
      walk=yield* footRoute(p,o.p,walkClear,zebras,local,strict);if(walk)break
     }
     if(walk)walking.push({...o,walk})
    }
    if(walking.length===officers.length){duty={bay,out,back,officers:walking,buffer};break}
   }
   if(duty)break
  }
 }
 return {fleet,duty,reserved}
}
const travel=p=>Math.max(25,p.len/7.5),walkTime=o=>Math.max(8,o.walk.len/1.35)
const carAt=(v,path,age,period,id,beacon=false)=>({...v,path,beacon,at:clamp(age/period,0,1)*path.len,age,period,moving:true,tripId:v.id+':'+id})
const parkedAt=(v,bay=v.bay)=>({...v,bay,path:bay.path,at:bay.at??5,moving:false})
function officerAt(o,t,reverse=false){
 const f=clamp(t/walkTime(o),0,1),[x,y,dx,dy]=along(o.walk,o.walk.len*(reverse?1-f:f))
 return {...o,p:[x,y],heading:[dx*(reverse?-1:1),dy*(reverse?-1:1)],walking:true}
}
export function policeFleetFrame(layout,ms=Date.now()){
 const a=activityTime(Math.floor(ms/60000)),t=a.hour*3600+Math.floor(ms/1000)%60+ms%1000/1000
 const {fleet,duty}=layout,vehicles=[],officers=[],reserved=new Set(layout.reserved)
 for(const v of fleet){
  if(v.kind==='municipal'&&duty&&a.known&&a.schoolOpen){
   const wait=Math.max(...duty.officers.map(walkTime)),drive=travel(duty.out),back=travel(duty.back)
   const walkStart=27000-wait,depart=walkStart-drive,returnStart=28800+wait
   if(t>=depart&&t<returnStart+back){
    reserved.add(duty.bay);for(const p of duty.buffer||[])reserved.add(p)
    if(t<walkStart)vehicles.push(carAt(v,duty.out,t-depart,drive,a.date+':school-out'))
    else if(t>=returnStart)vehicles.push(carAt(v,duty.back,t-returnStart,back,a.date+':school-back'))
    else {
     vehicles.push(parkedAt(v,duty.bay))
     for(const o of duty.officers){
      if(t<27000){if(t>=27000-walkTime(o))officers.push(officerAt(o,t-(27000-walkTime(o))))}
      else if(t<28800)officers.push({...o,walking:false})
      else if(t-28800<walkTime(o))officers.push(officerAt(o,t-28800,true))
     }
    }
    continue
   }
  }
  const hour=t/3600,idx=fleet.filter(x=>x.kind===v.kind).indexOf(v),cycle=Math.floor(t/3600),phase=t%3600
  const offset=v.kind==='municipal'?900+stableRoll(a.date,cycle,v.id)*600:idx*1800+180+stableRoll(a.date,cycle,v.id)*360
  const outing=v.outings[Math.floor(stableRoll(a.date,cycle,v.id,'destination')*v.outings.length)]
  if(hour>=8.25&&hour<20&&outing){
   const beacon=v.kind==='state'&&stableRoll(a.date,cycle,v.id,'beacon')<.24
   const out=beacon?Math.max(12,outing.out.len/18):travel(outing.out),back=travel(outing.back)
   if(out+back<1100&&phase>=offset&&phase<offset+out+back){
    reserved.add(outing.dest)
    // A minority of existing state-police outbounds read as fictional calls.
    // School duty, returns and parked vehicles remain unlit.
    if(phase<offset+out)vehicles.push(carAt(v,outing.out,phase-offset,out,a.date+':'+cycle+':out',beacon))
    else vehicles.push(carAt(v,outing.back,phase-offset-out,back,a.date+':'+cycle+':back'))
    continue
   }
  }
  vehicles.push(parkedAt(v))
 }
 return {vehicles,officers,reserved}
}
