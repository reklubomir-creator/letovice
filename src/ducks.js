import {along,clamp} from './geo.js'

const tau=2*Math.PI
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const duration=18
// Signed distances from the road crossing. Keep clear of the separate
// pedestrian bridge upstream and the cycle bridge downstream.
export function riverFlock(data){
 const river=data.lines.find(l=>l.id===90000119)
 const bridge=data.lines.find(l=>l.id===69728057)
 const [cx,cy]=along(bridge,bridge.len/2)
 let origin=0,gap=Infinity
 river.pts.forEach(([x,y],i)=>{
  const d=Math.hypot(x-cx,y-cy)
  if(d<gap){gap=d;origin=river.d[i]}
 })
 const birds=[]
 for(let side of [-1,1])for(let row=0;row<5;row++)for(let col=0;col<(row%2?2:3);col++){
  const id=birds.length
  birds.push({id,side,row,col,hen:id%5===1||id%5===3,
   lane:(col-(row%2?.5:1))*2.28,dist:(side<0?13.5:11.4)+row*(side<0?3.1:2.55)+(col===1?.7:0),
   phase:id*2.39,group:row%2,rank:row%2?(row===1?0:2)+col:row/2*3+col})
 }
 function swim(b,t){
  const u=b.phase+t*(.24+b.id%4*.036)
  const d=origin+b.side*(b.dist+.95*Math.sin(u)+.27*Math.cos(1.7*u))
  const offset=b.lane+.58*Math.cos(u)+.16*Math.sin(.53*u)
  const [x,y,dx,dy]=along(river,d)
  return [x-dy*offset,y+dx*offset,0]
 }
 function pose(b,t,start){
  const water=swim(b,t)
  const elapsed=t-start-b.rank*.17
  if(elapsed<=0||elapsed>=duration)return water
  // Smooth take-off run, two banks over town, and a final glide. The
  // outside birds trail the leader in staggered pairs.
  const f=elapsed/duration,a=tau*(f-.68*Math.sin(tau*f)/tau)
  const blend=ease((elapsed-.55)/2.45)*ease((duration-elapsed-.55)/2.45)
  const [x,y]=along(river,origin+b.side*(b.side<0?20:18))
  const sign=b.side,wing=(b.rank%2?1:-1)*Math.ceil(b.rank/2)*2.65
  const dx=-sign*((sign<0?33:25)*(1-Math.cos(a))+wing*Math.cos(a))
  const dy=sign*((34-wing)*Math.sin(a)*ease(elapsed/1.6)*ease((duration-elapsed)/1.6))
  const z=(17+b.rank%3*.65)*ease((elapsed-.56)/4.2)*ease((duration-elapsed-.5)/4.2)
  return [water[0]+(x-water[0])*blend+dx+sign*wing*(1-blend),
          water[1]+(y-water[1])*blend+dy,z]
 }
 return {birds,pose,swim,origin,river}
}
function paint(M,b,x,y,dx,dy,z,t,splash){
 const c=M.c,s=clamp(M.z*.094,.64,2.4),direction=Math.sign(dx)||1
 const ink='#192a39',head=b.hen?'#9b6036':'#087560',body=b.hen?'#c49258':'#cbd7d6'
 const wing=b.hen?'#785035':'#758991',bill=b.hen?'#ff8b38':'#ffce42'
 const box=(u,v,w,h,color)=>{
  c.fillStyle=color;c.fillRect(Math.round(x+s*(direction>0?u:-u-w)),Math.round(y+s*v),Math.max(1,Math.round(s*w)),Math.max(1,Math.round(s*h)))
 }
 const phase=b.phase+t*(.91+b.id%5*.03)
 if(z<.08){
  // Paired ripples behind the tail and a broken reflection.
  const trail=clamp(Math.hypot(dx,dy),.1,1.3)
  const a=Math.atan2(dy,dx)
  for(const sign of [-1,1])for(let j=0;j<4;j++){
   const k=4+(j+(t*1.65)%1)*(2+trail)
   const u=x-s*k*Math.cos(a+sign*.44),v=y-s*k*Math.sin(a+sign*.44)*.61
   c.fillStyle=['#e3faffbd','#bef2ff9e','#b9efff84','#b9efff4e'][j]
   c.fillRect(Math.round(u),Math.round(v),Math.max(2,2*s),Math.max(1,s*.63))
  }
  box(-4,0,9,1.5,'#12274393');box(-2,2,6,1,'#153e5777')
  if(splash)for(let j=0;j<6;j++){
   const f=(t*2.4+j/6)%1
   box(-3-f*9,-Math.sin(f*Math.PI)*4,1.3,1.3,'#e1fbff')
  }
  const dip=Math.cos(phase*.54)>.976
  y+=Math.sin(t*2.8+b.phase)*s*.36
  box(-6,dip?-6:-4,3,dip?5:2,ink);box(-5,-4,9,4,ink);box(-4,-4,7,3,body)
  box(-4,-4,5,2,wing);box(-3,-3,3,1,'#4060a4');box(1,-4,3,3,b.hen?'#9d7045':'#974a30')
  if(!dip){
   box(1,-7,4,4,ink);box(1,-7,3.55,3,head);box(1,-4,2.8,.85,b.hen?'#f0c283':'#fffae4')
   box(3,-6,1,1,ink);box(4,-5,2.6,1.35,bill)
  }
  return
 }
 // A separate wing on each side of the pitched body, aligned with the
 // flight vector. Raised wingtips move vertically in the isometric view.
 const a=Math.atan2(dy/.58,dx),C=Math.cos(a),S=Math.sin(a)
 const flap=Math.sin(t*tau*(3.25+b.id%3*.22)+b.phase)
 const up=flap*(z>3?5.4:3.1),reach=8-2.3*Math.abs(flap)
 const block=(u,v,h,w,color)=>{
  c.fillStyle=color
  c.fillRect(Math.round(x+s*(u*C-v*S)-w*s/2),Math.round(y+s*((u*S+v*C)*.58-h)-w*s/2),Math.ceil(w*s),Math.ceil(w*s))
 }
 function fan(side){
  for(let j=0;j<6;j++){
   const f=(j+1)/6,v=side*reach*f,h=up*f
   block(-f*f*3,v,h,2.45,j>3?ink:wing)
   if(j<5)block(1.55-f*f*3,v,h,1.8,j===3?'#4668b3':body)
  }
 }
 const front=C>=0?1:-1
 fan(-front)
 for(let i=-5;i<7;i++)block(i,0,0,i===6?1.55:i>2?2.45:3,i===6?bill:i>2?head:i===2?'#fffae2':i< -3?ink:body)
 fan(front)
}
export function ducks(M){
 const {birds,pose}=riverFlock(M.data)
 let flights=[],targets=[],next=5,round=0,now=0
 function launch(b){
  if(flights.some(f=>f.side===b.side&&f.group===b.group))return
  flights.push({side:b.side,group:b.group,start:now})
 }
 M.scatter=(x,y)=>{
  const bird=targets.find(a=>Math.hypot(x-a.x,y-a.y)<Math.max(11,M.z*.9))
  if(!bird||!M.config.motion)return false
  launch(bird.b);next=now+14;M.update();return true
 }
 return t=>{
  now=t;targets=[]
  flights=flights.filter(f=>t-f.start<duration+1.6)
  if(t>=next&&M.config.motion){
   launch({side:M.riverFeeding?.attract>.1?-1:round%2?1:-1,group:Math.floor(round/2)%2})
   next=t+15+round%3*2;round++
  }
  if(M.z<1.12)return
  const [u,v]=M.screen(-67,-27)
  if(u< -100*M.z||u>M.w+100*M.z||v< -90*M.z||v>M.h+90*M.z)return
  const visible=[]
  for(const b of birds){
   const f=flights.find(k=>k.side===b.side&&k.group===b.group)
   const start=f?.start??Infinity
   const locate=at=>{
    const p=pose(b,at,start),feed=M.riverFeeding
    if(!feed?.attract||b.side!==1||b.row>2||p[2]>.05)return p
    const f=feed.attract*.78,u=b.phase+at*.8
    const target=[feed.water[0]-b.col*.55-.45*Math.cos(u),feed.water[1]+(b.row-1)*1.45+.65*Math.sin(u)]
    return [p[0]+(target[0]-p[0])*f,p[1]+(target[1]-p[1])*f,p[2]]
   }
   const [X,Y,z]=locate(t),[x,y]=M.screen(X,Y,z)
   if(x< -28||y< -28||x>M.w+28||y>M.h+28||z<2&&M.obscured(x,y))continue
   const [nx,ny]=M.screen(...locate(t+.18))
   const age=t-start-b.rank*.17
   visible.push({b,x,y,z,dx:nx-x,dy:ny-y,splash:age>0&&age<duration})
  }
  visible.sort((a,b)=>a.z-b.z||a.y-b.y)
  for(const {b,x,y,dx,dy,z,splash}of visible){
   paint(M,b,x,y,dx,dy,z,t,splash)
   if(!splash)targets.push({b,x,y})
  }
 }
}
