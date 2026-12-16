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
  if(accessible&&l.k==='steps'||!intersects(area,l.b||bounds(l.pts)))continue
  let prev=null
  for(let i=1;i<l.pts.length;i++){
   const a=l.pts[i-1],b=l.pts[i],L=dist(a,b)
   if(!intersects(area,bounds([a,b]))){prev=null;continue}
   const n=Math.max(1,Math.ceil(L/1.05))
   for(let j=0;j<=n;j++){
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
  const [x,y]=n.p,cx=Math.floor(x/cell),cy=Math.floor(y/cell)
  for(let i=cx-1;i<=cx+1;i++)for(let j=cy-1;j<=cy+1;j++)for(const q of cells.get(key(i,j))||[]){
   if(q.id<=n.id||q.l===n.l)continue
   const gap=dist(n.p,q.p)
   // Do not connect separate levels or invent a crossing of a roadway.
   if(Boolean(n.l.bridge)!==Boolean(q.l.bridge)&&gap>.12)continue
   if(gap>.12&&!n.terminal&&!q.terminal&&gap>.65)continue
   link(n,q,1.15)
  }
 }
 const targets=new Set(),doorNodes=[]
 const walkNodes=nodes.slice()
 for(const e of entrances){
  if(!inside(e.p,area)||!safe(e.p,r))continue
  let best=null,dd=7
  for(const n of walkNodes){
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
  for(const n of nodes){if(!n.edges.size||n.entrance)continue;const d=dist(n.p,p);if(d<dd){best=n;dd=d}}
  if(best){best.goal=place.id;targets.add(best.id)}
 }
 for(const n of nodes)if(n.edges.size&&(n.terminal||[...n.edges.keys()].some(id=>nodes[id].l!==n.l)||n.id%31===0))targets.add(n.id)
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
 a.wait=0;a.dwell=0;return true
}
export function advanceTrip(a,dt,others,safe){
 if(dt<=0||a.finished)return
 if(a.dwell>0){
  a.dwell=Math.max(0,a.dwell-dt)
  if(a.dwell===0&&!planTrip(a))a.finished=true
  return
 }
 if(!a.trip){a.finished=true;return}
 const {nodes}=a.graph,id=a.trip.path[a.next],n=nodes[id]
 if(!n){a.finished=true;return}
 const dx=n.p[0]-a.p[0],dy=n.p[1]-a.p[1],L=Math.hypot(dx,dy)
 const step=Math.min(.18,dt)*a.speed
 const reach=()=>{
  a.p=n.p.slice();a.node=id;a.next++;a.wait=0
  if(a.next>=a.trip.path.length){
   a.recent=[...a.recent,a.trip.path[0],id].slice(-6)
   a.trip=null;a.dwell=n.entrance?20+a.roll()*55:7+a.roll()*24
  }
 }
 if(L<.0001){reach();return}
 const ux=dx/L,uy=dy/L,amount=Math.min(step,L)
 const p=[a.p[0]+ux*amount,a.p[1]+uy*amount]
 if(safe(p,a.r)&&roomFor(p,a.r,others)){
  a.heading=[ux,uy];a.p=p;a.wait=0
  if(L<=step+1e-8)reach()
  return
 }
 // A small lateral step is allowed only on a wide enough mapped path.
 // Remain in the corridor around the current edge, with no teleporting.
 const last=nodes[a.node].p,edge=dist(last,n.p),width=Math.min(n.width,nodes[a.node].width)
 if(edge>.05&&width/2-a.r>.12){
  const ex=(n.p[0]-last[0])/edge,ey=(n.p[1]-last[1])/edge,limit=Math.min(.6,width/2-a.r)
  for(const side of [a.i%2?1:-1,a.i%2?-1:1]){
   const q=[a.p[0]+(-uy*side+ux*.18)*amount*.9,a.p[1]+(ux*side+uy*.18)*amount*.9]
   const off=Math.abs((q[0]-last[0])*ey-(q[1]-last[1])*ex)
   if(off<=limit&&dist(q,n.p)<L+.15&&safe(q,a.r)&&roomFor(q,a.r,others)){a.p=q;a.heading=[ux,uy];a.wait=0;return}
  }
 }
 a.wait+=dt
 if(a.wait>5){
  const old=a.trip
  if(!planTrip(a,id)){a.trip=old;a.wait=0}
 }
}
