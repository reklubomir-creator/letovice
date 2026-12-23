import {clamp,bounds,intersects,inside} from './geo.js'
import {roomFor} from './pedestrian-space.js'
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const cell=2,key=(x,y)=>x+':'+y
function clearLink(a,b,r,safe){
 const n=Math.max(1,Math.ceil(dist(a,b)/.28))
 for(let i=0;i<=n;i++)if(!safe([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n],r))return false
 return true
}
// Local graph of actual pedestrian lines. Never join across an unmapped gap
// longer than 1.15 m, and check the whole link against world-space obstacles.
export function walkingGraph(lines,area,r,safe,accessible=false,places=[],entrances=[]){
 const steps=walkingGraphSteps(lines,area,r,safe,accessible,places,entrances)
 let state=steps.next()
 while(!state.done)state=steps.next()
 return state.value
}
// Yield only between complete steps; node order and links are unchanged.
export function* walkingGraphSteps(lines,area,r,safe,accessible=false,places=[],entrances=[]){
 let work=0
 const nodes=[],cells=new Map(),sources=new Map()
 const add=(p,l,terminal)=>{
  const id=nodes.length,n={id,p,l,terminal,width:l.w||2,edges:new Map(),goal:null}
  nodes.push(n)
  const k=key(Math.floor(p[0]/cell),Math.floor(p[1]/cell))
  if(!cells.has(k))cells.set(k,[]);cells.get(k).push(n)
  if(!sources.has(l))sources.set(l,[]);sources.get(l).push(id)
  return n
 }
 const link=(a,b,limit=Infinity)=>{
  const d=dist(a.p,b.p)
  if(d>limit||a.id===b.id||a.edges.has(b.id)||!clearLink(a.p,b.p,r,safe))return
  const cost=Math.max(.01,d)
  a.edges.set(b.id,cost);b.edges.set(a.id,cost)
 }
 for(const l of lines){
  if((++work&31)===0)yield
  if(accessible&&l.k==='steps'||!intersects(area,l.b||bounds(l.pts)))continue
  let prev=null
  for(let i=1;i<l.pts.length;i++){
   if((++work&31)===0)yield
   const a=l.pts[i-1],b=l.pts[i],L=dist(a,b)
   if(!intersects(area,bounds([a,b]))){prev=null;continue}
   const n=Math.max(1,Math.ceil(L/1.05))
   for(let j=0;j<=n;j++){
    if((++work&31)===0)yield
    if(i>1&&j===0&&prev&&dist(prev.p,a)<.01)continue
    const p=[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]
    if(!inside(p,area)||!safe(p,r)){prev=null;continue}
    const q=add(p,l,(i===1&&j===0)||(i===l.pts.length-1&&j===n))
    if(prev)link(prev,q,1.08)
    prev=q
   }
  }
 }
 for(const n of nodes){
  if((++work&15)===0)yield
  const [x,y]=n.p,cx=Math.floor(x/cell),cy=Math.floor(y/cell)
  for(let i=cx-1;i<=cx+1;i++)for(let j=cy-1;j<=cy+1;j++)for(const q of cells.get(key(i,j))||[]){
   if((++work&31)===0)yield
   if(q.id<=n.id||q.l===n.l)continue
   const gap=dist(n.p,q.p)
   // Do not connect separate levels or invent a crossing of a roadway.
   if(Boolean(n.l.bridge)!==Boolean(q.l.bridge)&&gap>.12)continue
   if(Boolean(n.l.tunnel)!==Boolean(q.l.tunnel)&&(!n.terminal||!q.terminal||gap>.12))continue
   if(gap>.12&&!n.terminal&&!q.terminal&&gap>.65)continue
   link(n,q,1.15)
  }
 }
 const targets=new Set(),doorNodes=[]
 const walkCount=nodes.length
 for(const e of entrances){
  if((++work&31)===0)yield
  if(!inside(e.p,area)||!safe(e.p,r))continue
  let best=null,dd=7
  const nearby=[]
  for(let x=Math.floor((e.p[0]-7)/cell);x<=Math.floor((e.p[0]+7)/cell);x++)
   for(let y=Math.floor((e.p[1]-7)/cell);y<=Math.floor((e.p[1]+7)/cell);y++)
    for(const n of cells.get(key(x,y))||[])if(n.id<walkCount)nearby.push(n)
  nearby.sort((a,b)=>a.id-b.id)
  for(const n of nearby){
   if((++work&31)===0)yield
   if(!n.edges.size||n.l.k==='steps'&&accessible)continue
   const d=dist(n.p,e.p)
   if(d<dd&&clearLink(e.p,n.p,r,safe)){best=n;dd=d}
  }
  if(!best)continue
  const l={id:e.id,k:'entrance',w:Math.max(1.2,2*r+.1)}
  const n=add(e.p,l,true);n.goal=e.id;n.entrance=e
  link(n,best,7)
  if(n.edges.size){targets.add(n.id);doorNodes.push(n.id)}
 }
 for(const place of places){
  const p=[place.x,place.y]
  if(!inside(p,area))continue
  let best=null,dd=place.reach||45
  for(const n of nodes){
   if((++work&63)===0)yield
   if(!n.edges.size||n.entrance)continue
   const d=dist(n.p,p);if(d<dd){best=n;dd=d}
  }
  if(best){best.goal=place.id;targets.add(best.id)}
 }
 for(const n of nodes){
  if((++work&63)===0)yield
  if(n.edges.size&&(n.terminal||[...n.edges.keys()].some(id=>nodes[id].l!==n.l)||n.id%31===0))targets.add(n.id)
 }
 return {nodes,sources,targets,doorNodes}
}
class Heap{
 constructor(){this.a=[]}
 push(x){let a=this.a,i=a.length;a.push(x);while(i){const p=(i-1)>>1;if(a[p][0]<=x[0])break;a[i]=a[p];i=p}a[i]=x}
 pop(){const a=this.a,root=a[0],x=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1][0]<a[j][0])j++;if(a[j][0]>=x[0])break;a[i]=a[j];i=j}a[i]=x}return root}
}
export function chooseTrip(graph,from,recent=[],roll=()=>.5,blocked=-1,min=20,goalBias=null){
 const {nodes,targets}=graph
 if(!nodes[from])return null
 const best=new Map([[from,0]]),parent=new Map(),heap=new Heap()
 heap.push([0,from])
 while(heap.a.length){
  const [d,id]=heap.pop()
  if(d!==best.get(id))continue
  if(d>450)break
  for(const [to,w] of nodes[id].edges){
   if(id===from&&to===blocked)continue
   const nd=d+w
   if(nd>450||nd>=(best.get(to)??Infinity))continue
   best.set(to,nd);parent.set(to,id);heap.push([nd,to])
  }
 }
 let target=null,score=-Infinity
 for(const id of targets){
  const d=best.get(id),n=nodes[id]
  if(d==null||d<min||id===from||recent.some(j=>nodes[j]&&dist(nodes[j].p,n.p)<12))continue
  const value=(n.entrance?4.1:n.goal?2.8:0)+Math.min(d/45,2)-Math.max(0,d-180)/130+roll()*3.5+(goalBias?.(n)||0)
  if(value>score){target=id;score=value}
 }
 if(target===null)return null
 const path=[target]
 while(path[0]!==from){const p=parent.get(path[0]);if(p===undefined)return null;path.unshift(p)}
 return {path,goal:target,length:best.get(target)}
}
export function planTrip(a,blocked=-1){
 const trip=chooseTrip(a.graph,a.node,a.recent,a.roll,blocked,a.minDistance,a.goalBias)
 if(!trip)return false
 a.trip=trip;a.next=dist(a.p,a.graph.nodes[a.node].p)<.001?1:0
 a.wait=0;a.dwell=0;a.avoidSide=0;a.retreat=false;return true
}
// If the preferred long trip is blocked, try a short legal alternative.
 // Do not teleport an agent back onto a graph node or into an obstacle.
export function recoverTrip(a,blocked){
 if(planTrip(a,blocked))return true
 const trip=chooseTrip(a.graph,a.node,[],a.roll,blocked,1,a.goalBias)
 if(!trip)return false
 a.trip=trip;a.next=dist(a.p,a.graph.nodes[a.node].p)<.001?1:0
 a.wait=0;a.dwell=0;a.avoidSide=0;a.retreat=false
 return true
}
// Indoor arrivals are not physical obstacles. Admission to the outdoor
// collision index is checked again after the indoor dwell has elapsed.
export function walkerIndoors(a){return a.dwell>0&&!!a.graph.nodes[a.node]?.entrance}
export function walkerIntent(a){
 const n=a.graph?.nodes?.[a.trip?.path[a.next]],last=a.graph?.nodes?.[a.node]
 if(n&&last){const dx=n.p[0]-last.p[0],dy=n.p[1]-last.p[1],d=Math.hypot(dx,dy)
  if(d>.001)return [dx/d,dy/d]}
 return a.heading
}
// Follow a continuous right-hand lane in world coordinates (y points south).
// Never snap back onto the centreline at every graph sample.
export function advanceTrip(a,dt,others,safe,staticSafe=safe,inCrossing=()=>false){
 if(dt<=0||a.finished)return
 if(a.dwell>0){
  a.dwell=Math.max(0,a.dwell-dt)
  if(a.dwell===0&&!planTrip(a))a.finished=true
  return
 }
 if(!a.trip){a.finished=true;return}
 const {nodes}=a.graph,path=a.trip.path,id=path[a.next],n=nodes[id]
 if(!n){a.finished=true;return}
 const last=nodes[a.node],edge=dist(last.p,n.p)
 const step=Math.min(.18,dt)*a.speed
 const ex=edge>.001?(n.p[0]-last.p[0])/edge:(a.heading?.[0]??1)
 const ey=edge>.001?(n.p[1]-last.p[1])/edge:(a.heading?.[1]??0)
 const limit=Math.max(0,Math.min(1.5,Math.min(n.width,last.width)/2-a.r-.015))
 const finish=a.next===path.length-1
 others=others.filter(o=>!o.graph||!walkerIndoors(o))
 const centreMid=[(last.p[0]+n.p[0])/2,(last.p[1]+n.p[1])/2]
 // Wider passing lanes may only enter a carriageway/track when the mapped
 // walking edge itself enters that corridor. Offsets alone cannot create a crossing.
 const crossingEdge=inCrossing(last.p)||inCrossing(n.p)||inCrossing(centreMid)
 const onEdge=p=>crossingEdge||!inCrossing(p)
 const clear=p=>onEdge(p)&&safe(p,a.r)&&roomFor(p,a.r,others)
 const move=(target,scale=1)=>{
  const dx=target[0]-a.p[0],dy=target[1]-a.p[1],d=Math.hypot(dx,dy)
  if(d<1e-7)return true
  const k=Math.min(1,step*scale/d),q=[a.p[0]+dx*k,a.p[1]+dy*k]
  if(!clear(q))return false
  a.p=q;a.heading=[dx/d,dy/d];return true
 }
 const reach=()=>{
  a.node=id;a.next++;a.wait=0
  if(a.next>=path.length){
   a.recent=[...a.recent,path[0],id].slice(-6)
   a.trip=null
   // Ordinary graph samples and junctions are not places to stand in a queue.
   a.dwell=n.entrance?20+a.roll()*55:n.goal?2+a.roll()*4:.18
  }
 }
 // The right side is perpendicular to the actual edge, not to the camera.
 // Reduce the offset if a wall, tunnel or other fixed obstacle narrows it.
 let lane=0
 if(edge>.001&&!(finish&&n.entrance))for(let v=limit;v>.025;v-=.04){
  const q=[n.p[0]-ey*v,n.p[1]+ex*v]
  const mid=[(last.p[0]+n.p[0])/2-ey*v,(last.p[1]+n.p[1])/2+ex*v]
  if(onEdge(q)&&onEdge(mid)&&staticSafe(q,a.r)&&staticSafe(mid,a.r)){lane=v;break}
 }
 const target=[n.p[0]-ey*lane,n.p[1]+ex*lane]
 // A crossing user has priority over someone waiting on the pavement.
 // Compare intended directions, not the sprite heading during side steps.
 const priority=other=>[other.crossing?0:1,-(other.crossingAge||0),String(other.key??other.i)]
 const yieldsTo=o=>{const [ac,at,ak]=priority(a),[bc,bt,bk]=priority(o);return ac>bc||ac===bc&&(at>bt||at===bt&&ak>bk)}
 const opposing=others.find(o=>{
  const heading=walkerIntent(o)
  if(!heading||o.dwell>0||o.finished)return false
  const x=o.p[0]-a.p[0],y=o.p[1]-a.p[1]
  return x*ex+y*ey>0&&Math.hypot(x,y)<3.5&&heading[0]*ex+heading[1]*ey<-.5
 })
 const backtrack=()=>{
  const back=[last.p[0]-ey*lane,last.p[1]+ex*lane]
  if(!move(back,.85))return false
  a.heading=[-ex,-ey];a.wait=0
  if(dist(a.p,back)<1e-6){
   if(a.next>1){a.next--;a.node=path[a.next-1]}
   else {
    // At the start of the traversed route, try a distinct legal branch.
    if(!a.crossing&&recoverTrip(a,id))a.retreat=false
   }
  }
  return true
 }
 if(a.retreat){
  if(opposing&&yieldsTo(opposing)){if(backtrack())return}
  else a.retreat=false
 }
 // Do not enter a narrow crossing against somebody already leaving it.
 // On a wide marked crossing both right-hand lanes still fit normally.
 if(!a.crossing&&opposing?.crossing&&yieldsTo(opposing)&&inCrossing(target)&&
   limit+Math.max(0,Math.min(1.5,Math.min(n.width,last.width)/2-opposing.r-.015))<a.r+opposing.r+.12){
  a.retreat=true
  if(!backtrack())a.wait=(a.wait||0)+dt
  return
 }
 if(dist(a.p,target)<1e-6){reach();return}
 if(move(target)){
  a.wait=0;a.avoidSide=0
  if(dist(a.p,target)<1e-6)reach()
  return
 }
 // Move sideways before stopping. Keep the same right-hand preference
 // for every pedestrian, regardless of seed or viewing angle.
 if(edge>.001&&limit>.025){
  const off=(a.p[0]-last.p[0])*(-ey)+(a.p[1]-last.p[1])*ex
  for(const side of a.avoidSide?[a.avoidSide,-a.avoidSide]:[1,-1]){
   const d=Math.min(step,side>0?limit-off:limit+off)
   if(d<=.005)continue
   const q=[a.p[0]-ey*side*d,a.p[1]+ex*side*d]
   if(clear(q)&&(!a.avoidSide||side===a.avoidSide)){a.p=q;a.heading=[ex,ey];a.avoidSide=side;a.wait=(a.wait||0)+dt;if(a.wait>12&&!a.crossing&&!a.retreat)recoverTrip(a,id);return}
  }
 }
 // In a genuinely single-file corridor one walker yields consistently.
 // Continue retreating over already traversed nodes until the other passes
 // or there is a legal branch, instead of repeatedly turning face to face.
 if(opposing&&yieldsTo(opposing)&&edge>.001&&(!a.crossing||opposing.crossing)){
  a.retreat=true
  if(backtrack())return
 }
 a.wait=(a.wait||0)+dt
 // A slow person ahead is not a reason to continually replan a trip.
 if(a.wait>12&&!a.crossing&&!a.retreat){
  const old=a.trip
  if(!recoverTrip(a,id)){a.trip=old;a.wait=0;a.avoidSide=0}
 }
}
