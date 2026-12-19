import {along,distancePath} from './geo.js'
// Ortofoto ČR, viewed 2026-12-16. Local axes follow the south fence.
// Entrance and storage lanes are approximate, not a plan for site users.
const C=Math.cos(.33),S=Math.sin(.33)
export const yardPoint=(u,v)=>[260+u*C+v*S,-2445-u*S+v*C]
export const yardLocal=(x,y)=>[(x-260)*C-(y+2445)*S,(x-260)*S+(y+2445)*C]
export const yardFence=[[3,-6],[2,-52],[-108,-47],[-114,-8],[-80,-7],[-46,-1],[3,3]]
export const yardItems=[
 [-3,-34,6.6,12.7,4.4,'#e1e4e6','hall'],
 ...[-49,-40,-31].map((x,i)=>[x,-20,7.2,2.65,2.15,i===0?'#377861':'#2267a6','bin']),
 ...[-44,-35].map(x=>[x,-28.5,7.1,2.6,2.2,'#439073','bin']),
 ...[-46,-37,-28,-19].map((x,i)=>[x,-4.4,6.5,2.6,2.35,'#303a3e',i<3?'sako':'bin']),
 ...[-11,-3].map(x=>[x,1.63,7,2.2,1.9,'#276db5','bin']),
 ...[-97,-88,-79].map(x=>[x,-44.5,6.4,2.5,1.65,'#8a949d','bin'])
]
export function yardHours(date){
 const weekday=new Date(date+'T00:00Z').getUTCDay(),month=+date.slice(5,7)
 if(!weekday)return []
 if(weekday===6)return [[480,720]]
 return [[420,720],[780,month>=4&&month<=10&&(weekday===1||weekday===3)?1020:900]]
}
export const yardOpen=a=>!a.holiday&&yardHours(a.date).some(([start,end])=>a.hour*60>=start&&a.hour*60<end)
const pts=[[58,-5.7],[26,-4],[12,-2.5],[3,-1.7],[-6,-2.36],[-10,-3],[-13,-6],[-16,-9],[-21,-11],[-46,-12],[-59,-13]]
// A one-way turning loop west of the central containers. Only one visiting
// vehicle occupies it at a time. Follow the centre line back through the gate.
for(let j=1;j<=28;j++){
 const t=Math.PI*.5+Math.PI*j/28
 pts.push([-59+11*Math.cos(t),-24+11*Math.sin(t)])
}
pts.push([-33,-35],[-23,-34],[-18,-31],[-15,-26],[-13,-13],[-12,-5.7],[-10,-3.6],[-6,-2.36],[3,-1.7],[12,-2.5],[26,-4],[58,-5.7])
function rounded(points){
 const out=[]
 for(let i=0;i<points.length-1;i++){
  const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)]
  for(let j=0;j<12;j++){
   const t=j/12
   out.push(b.map((v,k)=>v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*v-a[k]-3*c[k]+d[k])))))
  }
 }
 return [...out,points.at(-1)]
}
export const yardPath=distancePath(rounded(pts).map(p=>yardPoint(...p)))
export const visitKinds=['van','trailer','hook','container']
export function yardTrip(time){
 const speed=3.25,dwell=13,stop=yardPath.d[120]+17,period=yardPath.len/speed+dwell+8
 const n=Math.floor(time/period),t=time-n*period,park=t-stop/speed
 const d=(t-Math.min(dwell,Math.max(0,park)))*speed
 if(d>yardPath.len)return null
 const kind=visitKinds[n%visitKinds.length],unload=park>=0&&park<dwell?Math.sin(park*Math.PI/dwell):0
 return {kind,d,unload,p:along(yardPath,d).slice(0,2)}
}
export function yardGround(a){
 const {point,s,P,poly,line,add,visible,c}=a
 if(!visible(...point(210,-2452),s*82))return
 const p=(u,v,h=0)=>point(...yardPoint(u,v),h)
 poly(yardFence.map(q=>p(...q)),'#9b9fa4',P.edge,.15*s)
 poly([[-91,-38],[-63,-38],[-63,-10],[-91,-12]].map(q=>p(...q)),'#858d93',P.stone,.24*s)
 for(const [x,y,w,d,h,col,type] of yardItems){
  const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w/2,y+v*d/2])
  const base=ring.map(q=>p(...q)),top=ring.map(q=>p(...q,h)),depth=Math.max(...base.map(v=>v[1]))
  add(depth,()=>{
   for(let j=0;j<4;j++){
    const k=(j+1)%4
    if(base[k][0]>base[j][0])continue
    const face=[base[j],base[k],top[k],top[j]]
    poly(face,col,P.ink,.1*s)
    if(s>1.8){
     const at=(f,z)=>p(...ring[j].map((v,i)=>v+(ring[k][i]-v)*f),z)
     for(let i=1;i<8;i++)line([at(i/8,0),at(i/8,h)],'#182d4255',.105*s)
     if(type==='sako'&&j%2===0&&s>4){
      const A=at(.23,h*.68),B=at(.77,h*.68)
      c.save();c.translate(...A);c.transform(1,(B[1]-A[1])/(B[0]-A[0]),0,1,0,0)
      c.font='bold '+Math.max(4,s*.83)+'px monospace';c.fillStyle='#ffcb59';c.textAlign='center'
      c.fillText('SAKO',(B[0]-A[0])/2,h*.33*s,Math.abs(B[0]-A[0]));c.restore()
     }
    }
   }
   poly(top,type==='hall'?'#f4f4ed':'#333d43',col,.32*s)
   if(type==='hall'){
    a.hits.push([-170101,top,depth])
    line([p(x,y-d/2,h+.2),p(x,y+d/2,h+.2)],P.edge,.12*s)
   }
  })
  ;(a.occluders??=[]).push({y:Math.max(...ring.map(q=>a.depthY(...yardPoint(...q)))),ps:top})
 }
 for(let i=1;i<yardFence.length;i++){
  const A=yardFence[i-1],B=yardFence[i],n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/3)
  const at=(j,z)=>p(...A.map((v,k)=>v+(B[k]-v)*j/n),z)
  for(let j=0;j<n;j++){
   add(at(j,0)[1],()=>{
    line([at(j,0),at(j,1.8)],P.dark,.12*s)
    line([at(j,1.68),at(j+1,1.68)],P.edge,.1*s)
    if(s>1.5)poly([at(j,0),at(j,1.63),at(j+1,1.63),at(j+1,0)],'#45625d46')
   })
  }
 }
 for(const v of [-6,3])line([p(3,v),p(3,v,2.4)],P.ink,.32*s)
}
export function yardLife(M,time,activity,queue,vehicle,person){
 if(M.z<.65||M.config.time==='noc')return
 const [x,y]=M.screen(211,-2454),pad=120*M.z
 if(x< -pad||x>M.w+pad||y< -pad||y>M.h+pad||!yardOpen(activity))return
 const trip=yardTrip(time)
 const add=(p,r,draw)=>queue.push({p,r,draw})
 if(trip){
  const {kind,d,p,unload}=trip,heavy=['hook','container','refuse'].includes(kind)
  if(kind==='trailer'&&d>4.1){
   const [u,v,dx,dy]=along(yardPath,d-3.98)
   add([u,v],1.45,()=>{
    const c=M.c,z=M.z,pr=(a,b,h=0)=>M.screen(u+a*dx-b*dy,v+a*dy+b*dx,h)
    c.save();const [X,Y]=pr(0,0);M.clipStatic?.(M.depthY(u,v),X-3*z,Y-3*z,X+3*z,Y+3*z)
    const shape=(pts,col)=>{c.beginPath();for(const q of pts)c.lineTo(...pr(...q));c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#364550';c.lineWidth=Math.max(.6,.09*z);c.stroke()}
    shape([[1,-.7,.45],[1.9,0,.4],[1,.7,.45]],'#65717a')
    for(const side of [-.9,.9]){
     c.beginPath();c.arc(...pr(0,side,.32),z*.32,0,Math.PI*2);c.fillStyle='#192532';c.fill()
     shape([[-1.2,side,.4],[1.2,side,.4],[1.2,side,1+unload],[-1.2,side,1]],'#9ba9ad')
    }
    shape([[-1.2,-.9,1],[-1.2,.9,1],[1.2,.9,1+unload],[1.2,-.9,1+unload]],'#5b5652')
    c.restore()
   })
  }
  add(p,heavy?4.3:2.4,()=>vehicle(M,yardPath,d,1,kind==='van'?1:4,false,false,false,null,heavy,{kind,unload,yard:true,now:time*1000,speed:3.25}))
 }
 if(M.z>1.3)for(const [i,[u,v]] of [[-56,-25+Math.sin(time*.49)*4],[-8,-31+Math.sin(time*.31)*5],[-8,-16+Math.sin(time*.43)*3]].entries()){
  const p=yardPoint(u,v)
  add(p,.6,()=>person(M,p,...M.screen(...p),40+i,time,false,[1,0],{type:'adult',speed:1,skin:'#dfab86',height:1,coat:i===2?'#2561ac':'#c3e53b',trousers:'#404d5b',hat:1}))
 }
}
