import {along,clamp,pointIn,intersects,random,distancePath,bounds} from './geo.js'
import {activityTime,playActivity,stableRoll} from './day-rhythm.js'
const open=new Set(['grass','park','meadow','pitch','football'])
const blocked=new Set(['water','swimming_pool','parking','wood','scrub','industrial','cemetery','allotments','garden','hospital','school','bus_station','track'])
const routes=new Set(['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','cycleway','footway','path','pedestrian','steps','bridleway','rail','river','stream','canal','wall','platform'])
const colors=['#e74347','#2786c3','#edaf30','#8c56af','#329c74','#f07842']
const mod=(n,d)=>(n%d+d)%d
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function segmentDistance(p,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
const inPolygon=(p,z)=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(r=>pointIn(p,r))
const edgeDistance=(p,z)=>Math.min(...z.rings.flatMap(r=>r.map((a,i)=>segmentDistance(p,a,r[(i+1)%r.length]))))
export function skaterRoute(data){
 const l=data.lines.find(l=>l.id===1450109699&&l.k==='cycleway')
 if(!l)return null
 // Turn on the cycleway beside the airport access road, before continuing towards Písečná.
 const i=l.pts.findIndex(p=>Math.hypot(p[0]-1885.8,p[1]-314.2)<.3)
 if(i<0||i===0)return l
 const pts=l.pts.slice(i)
 return {...l,b:bounds(pts),...distancePath(pts)}
}
export function skaterPose(l,t){
 const margin=Math.min(2,l.len*.1),length=l.len-2*margin
 if(length<=0)return null
 const phase=mod(t*3.8,length*2),forward=phase<length,d=margin+(forward?phase:2*length-phase)
 const [x,y,dx,dy]=along(l,d)
 return {x,y,dx:dx*(forward?1:-1),dy:dy*(forward?1:-1),d}
}
// Search only mapped open ground, using the same DEM as the map.
export function winterSites(data,height,airport){
 const slopes=[],groups=[],candidates=[],flat=[]
 const search=[-1250,-1450,1900,1350]
 for(const z of data.zones.filter(z=>open.has(z.k)&&intersects(z.b,search))){
  const [x0,y0,x1,y1]=z.b,box=[x0-20,y0-20,x1+20,y1+20]
  const buildings=data.buildings.filter(b=>intersects(b.b,box))
  const hazards=data.zones.filter(b=>blocked.has(b.k)&&intersects(b.b,box))
  const lines=data.lines.filter(l=>routes.has(l.k)&&intersects(l.b,box))
  const trees=(data.trees||[]).filter(p=>p[0]>=box[0]&&p[0]<=box[2]&&p[1]>=box[1]&&p[1]<=box[3])
  function safe(p,r=3){
   if(!inPolygon(p,z)||edgeDistance(p,z)<r)return false
   if(airport&&distance(p,[airport.x,airport.y])<260)return false
   if(buildings.some(b=>inPolygon(p,b)||edgeDistance(p,b)<r+2))return false
   if(hazards.some(b=>inPolygon(p,b)||edgeDistance(p,b)<r+2))return false
   if(trees.some(q=>distance(p,q)<r+2))return false
   for(const l of lines){
    const R=l.w/2+r+3
    if(p[0]<l.b[0]-R||p[0]>l.b[2]+R||p[1]<l.b[1]-R||p[1]>l.b[3]+R)continue
    for(let i=1;i<l.pts.length;i++)if(segmentDistance(p,l.pts[i-1],l.pts[i])<R)return false
   }
   return true
  }
  const step=Math.max(9,Math.sqrt((x1-x0)*(y1-y0)/180))
  for(let x=Math.max(x0+5,search[0]);x<Math.min(x1-5,search[2]);x+=step)for(let y=Math.max(y0+5,search[1]);y<Math.min(y1-5,search[3]);y+=step){
   if(!safe([x,y],5))continue
   const h=height(x,y),gx=(height(x+5,y)-height(x-5,y))/10,gy=(height(x,y+5)-height(x,y-5))/10,g=Math.hypot(gx,gy)
   if(g<.09&&safe([x,y],7))flat.push({x,y,score:(z.k==='grass'||z.k==='park'?2:0)-Math.hypot(x,y)/1400-g*4})
   if(g<.085||g>.32||z.k==='pitch'||z.k==='football')continue
   const dx=-gx/g,dy=-gy/g
   // Reserve a complete clear run, an additional stopping zone and a parallel return lane.
   let length=0,last=h
   for(let d=4;d<=44;d+=4){
    const p=[x+dx*d,y+dy*d],H=height(...p)
    if(!safe(p,4)||!safe([p[0]-dy*3,p[1]+dx*3],2)||H>last+.25||(last-H)/4>.38)break
    last=H;length=d
   }
   const run=length-8,drop=h-height(x+dx*run,y+dy*run)
   if(run>=16&&drop/run>=.075&&drop/run<=.30)candidates.push({x,y,dx,dy,length:run,drop,score:run+drop*2-Math.hypot(x,y)/140})
  }
 }
 for(const p of candidates.sort((a,b)=>b.score-a.score)){
  if(slopes.every(q=>distance([p.x,p.y],[q.x,q.y])>130))slopes.push(p)
  if(slopes.length===5)break
 }
 for(const p of flat.sort((a,b)=>b.score-a.score)){
  if(groups.every(q=>distance([p.x,p.y],[q.x,q.y])>100)&&slopes.every(q=>distance([p.x,p.y],[q.x,q.y])>65))groups.push({...p,kind:groups.length%2?'snowball':'snowman'})
  if(groups.length===8)break
 }
 return {slopes,groups}
}
function painter(M,x,y,dx,dy,minScale=0){
 const c=M.c,z=Math.max(M.z,minScale),factor=z/M.z,origin=M.screen(x,y)
 const p=(u,v,h=0)=>{const [X,Y]=M.screen(x+dx*u-dy*v,y+dy*u+dx*v,h);return [origin[0]+(X-origin[0])*factor,origin[1]+(Y-origin[1])*factor]}
 const line=(a,b,color,width=.09)=>{c.beginPath();c.moveTo(...p(...a));c.lineTo(...p(...b));c.strokeStyle=color;c.lineWidth=Math.max(.65,width*z);c.lineCap='round';c.stroke()}
 const dot=(u,v,h,r,col)=>{const [X,Y]=p(u,v,h);c.beginPath();c.arc(X,Y,Math.max(.7,r*z),0,Math.PI*2);c.fillStyle=col;c.fill()}
 const poly=(ps,col)=>{c.beginPath();for(const a of ps)c.lineTo(...p(...a));c.closePath();c.fillStyle=col;c.fill()}
 return {p,line,dot,poly}
}
function child(M,x,y,dx,dy,t,i,pose='run'){
 const {line,dot}=painter(M,x,y,dx,dy),col=colors[i%colors.length],sit=pose==='sit',bend=pose==='bend'
 const hip=sit?.38:bend?.55:.67,shoulder=sit?.79:bend?.82:1.04,head=sit?1.00:bend?1.04:1.28
 const swing=pose==='run'?Math.sin(t*7+i)*.19:0
 for(const sign of [-1,1]){
  line([0,sign*.11,hip],[sit?.28:sign*swing,sign*.13,.09],'#253047',.16)
  line([sit?.28:sign*swing,sign*.13,.09],[sit?.39:sign*swing+.13,sign*.13,.07],'#1b2433',.13)
  line([0,sign*.19,shoulder-.08],[pose==='throw'?.36:bend?.37:-sign*swing,sign*.27,pose==='throw'?1.22:bend?.39:.67],col,.15)
 }
 line([0,0,hip],[bend?.18:0,0,shoulder],col,.34)
 dot(bend?.19:0,0,head,.15,'#edbb96');dot(bend?.19:0,0,head+.11,.17,col);dot(bend?.19:0,0,head+.25,.055,'#fff4df')
}
function snowman(M,x,y,t){
 const {dot,line}=painter(M,x,y,1,0),growth=.45+.55*clamp(mod(t,48)/19,0,1)
 dot(0,0,.32,.39,'#cbdce8');dot(0,0,.36,.33,'#f8fcff')
 if(growth>.5){dot(0,0,.88,.29*growth,'#eef7fc')}
 if(growth>.85){
  dot(0,0,1.30,.22,'#f7fbff');line([0,0,1.31],[.29,0,1.31],'#f18835',.10)
  line([0,-.17,.92],[0,-.59,1.12],'#78533d',.055);line([0,.17,.92],[0,.59,1.12],'#78533d',.055)
  line([0,0,1.08],[0,0,1.12],'#b72e43',.34);dot(0,0,1.53,.14,'#32374b')
 }
}
function sled(M,x,y,dx,dy,t,i,bob){
 const {line,poly}=painter(M,x,y,dx,dy)
 if(bob)poly([[-.48,-.25,.13],[.52,-.22,.13],[.64,0,.25],[.52,.22,.13],[-.48,.25,.13]],'#e03955')
 else{
  for(const s of [-1,1]){line([-.54,s*.23,.08],[.52,s*.23,.08],'#5d352c',.09);line([.52,s*.23,.08],[.65,s*.23,.22],'#5d352c',.09)}
  poly([[-.45,-.22,.25],[.40,-.22,.25],[.40,.22,.25],[-.45,.22,.25]],'#bb7951')
 }
 child(M,x,y,dx,dy,t,i,'sit')
}
function skater(M,p,t){
 const {line,dot,poly}=painter(M,p.x,p.y,p.dx,p.dy,5),stride=Math.sin(t*5.7)
 // Two inline skates, each with three wheels, and two Nordic poles.
 for(const sign of [-1,1]){
  const u=sign*stride*.25,v=sign*(.16+.10*Math.abs(stride))
  line([0,sign*.12,.91],[u,v,.19],'#26334a',.19)
  line([u-.17,v,.18],[u+.25,v,.18],'#28252b',.15)
  for(const w of [-.14,.02,.18])dot(u+w,v,.075,.075,'#182231')
  line([.10,sign*.25,1.22],[.17-sign*stride*.25,sign*.38,.87],'#d2e83f',.17)
  line([.17-sign*stride*.25,sign*.38,.87],[-.59+sign*stride*.32,sign*.48,.02],'#252d3b',.045)
 }
 line([0,0,.91],[.20,0,1.43],'#c6e836',.33)
 dot(.22,0,1.60,.14,'#e7b997');dot(.22,0,1.71,.16,'#273b50')
}
export function winterLife(M,airport){
 const sites=winterSites(M.data,M.height,airport),route=skaterRoute(M.data)
 M.winterSites=sites
 return (time,activity=activityTime(undefined,M.config.time))=>{
  const queue=[]
  const add=(x,y,draw)=>{
   const [u,v]=M.screen(x,y)
   if(u>=-35&&u<=M.w+35&&v>=-35&&v<=M.h+45&&!M.obscured?.(u,v))queue.push({p:[x,y],draw})
  }
  // An evergreen character: independent of time of day and weather.
  // Start close to J. Haška, then continuously traverse the airport–J. Haška section in both directions.
  // Render the skater at every zoom, independently of the snow and children detail level.
  if(route){
   const margin=Math.min(2,route.len*.1),offset=Math.max(0,route.len-2*margin-12)/3.8
   const p=skaterPose(route,time+offset)
   if(p){
    const [u,v]=M.screen(p.x,p.y),s=Math.max(M.z,5)
    if(u>=-35&&u<=M.w+35&&v>=-35&&v<=M.h+45&&((M.clipStatic&&M.view?.depth)||!M.obscured?.(u,v)))queue.push({kind:'skater',p:[p.x,p.y],draw:()=>{
     M.c.save();M.clipStatic?.(M.depthY(p.x,p.y),u-2*s-3,v-3*s-3,u+2*s+3,v+2*s+3)
     skater(M,p,time);M.c.restore()
    }})
   }
  }
  if(route&&M.z>1.3&&activity.hour>=7&&activity.hour<19){
   const r=skaterPose(route,time*1.35+47)
   if(r){
    r.x-=r.dy*.91;r.y+=r.dx*.91
    const [x,y]=M.screen(r.x,r.y),m=M.z*2+3
    if(x>=-m&&x<M.w+m&&y>=-m&&y<M.h+m&&((M.clipStatic&&M.view?.depth)||!M.obscured?.(x,y)))queue.push({kind:'bike',p:[r.x,r.y],draw:()=>{
     M.c.save();M.clipStatic?.(M.depthY(r.x,r.y),x-m,y-m,x+m,y+m);cyclist(M,r,time);M.c.restore()
    }})
   }
  }
  const play=playActivity(activity)
  if(M.z<1.38||!M.config.snow||play<=0)return queue
  for(const [i,s] of sites.slopes.entries()){
   if(stableRoll(i,'sled-site')>=play)continue
   for(let j=0;j<3;j++){
    const down=s.length/4.7+1.5,up=s.length/1.35+2,phase=mod(time+j*(down+up)/3+i*8,down+up)
    const descending=phase<down,f=descending?Math.pow(clamp(phase/down,0,1),1.35):1-clamp((phase-down)/up,0,1)
    // Ease onto the return path at the bottom and back to the sled lane at the top.
    const lane=(j-1)*.65,t=clamp(Math.min(phase-down,down+up-phase)/1.5,0,1)
    const d=f*s.length,side=lane+(3-lane)*t*t*(3-2*t)
    const x=s.x+s.dx*d-s.dy*side,y=s.y+s.dy*d+s.dx*side
    add(x,y,()=>{if(descending)sled(M,x,y,s.dx,s.dy,time,i+j,j%2===1);else{
     child(M,x,y,-s.dx,-s.dy,time,i+j)
     const {line,poly}=painter(M,x,y,-s.dx,-s.dy)
     line([0,0,.55],[-.9,0,.12],'#a48769',.035);poly([[-1.3,-.24,.1],[-.65,-.24,.1],[-.65,.24,.1],[-1.3,.24,.1]],'#af533f')
    }})
   }
  }
  for(const [i,g] of sites.groups.entries()){
   if(stableRoll(i,'play-site')>=play)continue
   if(g.kind==='snowman'){
    add(g.x,g.y,()=>snowman(M,g.x,g.y,time+i*7))
    for(let j=0;j<3;j++){
     const a=j*2.094+Math.sin(time*.8+j)*.5,r=1.1+.5*Math.sin(time*.6+j)**2,x=g.x+r*Math.cos(a),y=g.y+r*Math.sin(a)
     add(x,y,()=>child(M,x,y,-Math.cos(a),-Math.sin(a),time,i+j,'bend'))
    }
   }else{
    const positions=[]
    for(let j=0;j<4;j++){
     const a=j*Math.PI/2+.24*Math.sin(time+j),x=g.x+3*Math.cos(a),y=g.y+3*Math.sin(a)
     const phase=mod(time+j*1.3,4.4)
     positions.push([x,y]);add(x,y,()=>child(M,x,y,-Math.cos(a),-Math.sin(a),time,i+j,phase<.65?'throw':'run'))
    }
    for(let j=0;j<4;j++){
     const f=mod(time+j*1.3,4.4)/.85
     if(f>1)continue
     const A=positions[j],B=positions[(j+2)%4],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f
     add(x,y,()=>painter(M,x,y,1,0).dot(0,0,1+Math.sin(Math.PI*f)*.9,.095,'#fffefa'))
    }
   }
  }
  return queue
 }
}

function cyclist(M,r,t){
 const {line,dot}=painter(M,r.x,r.y,r.dx,r.dy),ink='#202838',body='#e35531'
 for(const u of [-.55,.55]){
  const spoke=a=>[u+.33*Math.sin(a),0,.35+.33*Math.cos(a)]
  for(let k=0;k<12;k++)line(spoke(k*Math.PI/6),spoke((k+1)*Math.PI/6),ink,.059)
  line([u,0,.35],[0,0,.35],body,.066)
  line([u,0,.35],[u*.64,0,.91],body,.074)
 }
 line([-.35,0,.91],[.35,0,.91],body)
 line([-.35,0,.91],[0,0,.35],body)
 line([-.24,0,.96],[.03,0,1.42],'#197087',.31)
 for(const sign of [-1,1]){
  const k=sign*.14*Math.cos(t*7)
  line([-.22,0,.96],[.08+k,sign*.15,.68],'#233448',.14)
  line([.08+k,sign*.15,.68],[k,sign*.15,.36+sign*.14*Math.sin(t*7)],ink,.12)
  line([.04,sign*.12,1.36],[.42,sign*.16,1.03],'#197087',.14)
 }
 dot(.12,0,1.56,.16,'#e1ac88');dot(.11,0,1.68,.17,'#ffb731')
}
