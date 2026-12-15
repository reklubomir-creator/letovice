import {byId} from './places.js'
import {ducks} from './ducks.js'
import {coach} from './rail.js'
import {exposed,maskFarSide} from './bridge.js'
import {movement} from './traffic.js'
import {livery} from './livery.js'
import {read} from './map.js'
import {parkedVehicles,parkingOccupancy,vehicleLampEnds} from './vehicle-life.js'
import {random,along,clamp,distancePath,viewBounds,intersects,tree} from './geo.js'
const cars=['#ba333b','#dce5eb','#3e547e','#398579','#9f3851','#f4bd45']
const coats=['#f14e4d','#387bbc','#d96741','#e6b24e','#348269','#77458f','#d93751','#355173']
const mod=(a,b)=>(a%b+b)%b
function path(c,ps,fill,stroke,width=1){
 c.beginPath();for(let p of ps)c.lineTo(p[0],p[1]);c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function rect(c,x,y,w,h,col){
 c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))
}
function haze(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function person(M,x,y,seed,time,freeze=false){
 const {z,c}=M,s=clamp(z*.224,.64,4.35),foot=freeze?0:Math.round(Math.sin(time*8+seed)*1.1),col=coats[seed%8],dir=seed%2?1:-1
 const b=(X,Y,W,H,col)=>rect(c,x+X*s,y-Y*s,W*s,H*s,col)
 b(-2.2,.7,5.6,1.3,'#15183466')
 if(z<2.1){b(-1,6,2,6,col);return}
 b(-1.6-foot*.6,3,1.4,3,'#132038');b(.3+foot*.6,3,1.4,3,'#152237')
 b(-2.2,6,4.4,3.8,'#242440');b(-1.8,7.3,3.6,4.3,col);b(-2,6,4,.9,'#ffdea6')
 b(-2.5,6.45,1.1,2.4,col);b(1.7,6.3,1.1,2.4,col)
 b(-1.65,9.7,3.25,2.48,'#342534');b(-1.13+dir*.54,9.4,2.55,2.14,'#ffc586')
 b(-1.9,10.4,3.85,1.6,coats[(seed+3)%8]);b(-1.8,9.6,3.75,.65,'#fff1c8');b(-.5,11.3,1.15,1.1,'#ffeece')
}
function vehicle(M,l,at,dir,i,train=false,engine=false,still=false,run=null,truck=false,extra={}){
 const {c,z,screen}=M
 const half=train?6.6:still?3.7:truck?2.7:1.35
 const A=along(l,at-half),B=along(l,at+half),d=Math.hypot(B[0]-A[0],B[1]-A[1])||1
 let tx=(B[0]-A[0])/d,ty=(B[1]-A[1])/d
 let [X,Y]=along(l,at)
 const carriage=train?coach(l,at):null
 if(train){[X,Y]=carriage.point(0);tx=carriage.dx;ty=carriage.dy}
 else if(!extra.parked){X-=ty*1.35;Y+=tx*1.35}
 const lift=train?carriage.point(0)[2]-(M.height(X,Y)-329)*.68/.89:0
 const [x,y]=screen(X,Y,lift)
 if(x< -14*z||x>M.w+14*z||y< -9*z||y>M.h+11*z||M.obscured(x,y))return
 const kind=extra.kind,ambulance=kind==='ambulance',fire=kind==='fire',police=kind==='police'
 const L=train?8.7:still?5.2:ambulance?2.95:truck?4.05:2.13,W=train?1.54:still||truck||ambulance?1.21:.99,H=train?3.7:still?2.89:ambulance?2.65:truck?3:1.55
 const limits=train||extra.parked?[[-L,L]]:exposed(X,Y,tx,ty,L)
 for(const [lo,hi] of limits){
 const mid=(lo+hi)*.5
 const masked=!train&&!extra.parked&&maskFarSide(M,X+tx*mid,Y+ty*mid)
 const lv=M.height(X,Y),p=(u,v,h)=>{
  u=clamp(u,lo,hi)
  let [a,b]=train?M.cam.proj(...carriage.point(u,v,h),329):M.cam.proj(X+tx*u-ty*v,Y+ty*u+tx*v,h,lv)
  return [M.w/2+(a-M.u)*z,M.h/2+(b-M.v)*z]
 }
 const dark='#172039',white='#eaf2fe',paint=train||still?livery(run):null,hue=paint?paint.base:fire?'#ce3034':ambulance?'#f4e74d':police?'#e4e9ef':cars[i%cars.length]
 const body=(z0,z1,len,width,col,roof,windows=0)=>{
  let ring=[[len,-width],[len,width],[-len,width],[-len,-width]]
  for(let m=0;m<4;m++){
   let A=ring[m],B=ring[(m+1)%4]
   let P=p(...A,z0),Q=p(...B,z0)
   if(Q[0]>P[0])continue
   path(c,[P,Q,p(...B,z1),p(...A,z1)],m===0?col:col,dark,.72)
   if(windows&&z>1.3){
    let n=m%2===1?windows:1
    for(let j=0;j<n;j++){
     let f=(j+.12)/n,g=(j+.88)/n
     let pt=(t,h)=>p(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,h)
     path(c,[pt(f,z0+.1),pt(f,z1-.11),pt(g,z1-.11),pt(g,z0+.1)],(train||still)&&M.t>.3?(j%3?'#ffe3a1':'#d7ad70'):'#34445c')
    }
   }
  }
  path(c,ring.map(([a,b])=>p(a,b,z1)),roof,dark,.6)
 }
 path(c,[[L,W],[L,-W],[-L,-W],[-L,W]].map(([u,v])=>p(u,v,0)),dark)
 if(train){
  for(const u of [-6.6,6.6])for(const v of [-1,1]){
   const [x,y]=p(u,v*1.36,.32);rect(c,x-.85*z,y-.32*z,1.7*z,.64*z,dark)
  }
  if(!engine)path(c,[p(L,.8,1),p(9.55,.8,1),p(9.55,.8,2.9),p(L,.8,2.9)],dark,dark)
 }
 const ends=vehicleLampEnds({train,engine,tail:extra.tail,parked:extra.parked})
 if(ends.front&&hi>=L&&M.t>.20&&z>.65){
  const reach=train?15:9,spread=train?3.5:2.8
  const world=(u,v)=>screen(X+tx*u-ty*v,Y+ty*u+tx*v)
  const start=world(L,0),end=world(L+reach,0)
  const g=c.createLinearGradient(...start,...end)
  g.addColorStop(0,'rgba(255,235,174,'+(.34*M.t)+')');g.addColorStop(1,'rgba(255,235,174,0)')
  path(c,[world(L,-W*.75),world(L+reach,-spread),world(L+reach,spread),world(L,W*.75)],g)
 }
 body(.18,H*.59,L,W,hue,hue)
 if(paint){
  body(.18,.48,L,W,paint.lower,paint.lower)
  body(.50,H*.32,L,W,paint.stripe,paint.base)
 }
 body(H*.58,H,(train||still)?L*.99:L*.61,W*.92,paint?paint.base:hue,paint?paint.roof:hue,train?8:still?6:1)
 if(truck&&!fire)body(.59,3.05,L*.77,W,white,white)
 if(ambulance)body(.65,H,L*.83,W,hue,'#fff6b8',1)
 if(fire)body(.62,H,L*.78,W,'#b52e35','#d33a39',2)
 if(kind){
  const stripe=police?'#285db4':ambulance?'#4a9b52':'#f1ede4'
  const side=p(0,W,H*.8)[1]>p(0,-W,H*.8)[1]?1:-1
  path(c,[p(-L*.92,side*W,.72),p(L*.92,side*W,.72),p(L*.92,side*W,.98),p(-L*.92,side*W,.98)],stripe)
  const A=p(L*.45,-W*.8,H+.12),B=p(L*.45,W*.8,H+.12)
  c.beginPath();c.moveTo(...A);c.lineTo(...B);c.strokeStyle='#253c76';c.lineWidth=Math.max(1,z*.45);c.stroke()
  if(extra.active){
   const phase=Math.floor((extra.now||0)/130)%6
   if(phase!==2&&phase!==5){
    const blue=phase<3,pt=blue?A:B,color=blue||ambulance?'#438fff':'#ff424c',R=clamp(z*.4,1.3,5)
    haze(c,...pt,R*(M.t>.3?5:2.5),color+'99')
    rect(c,pt[0]-R/2,pt[1]-R/2,R,R,color)
   }
  }
 }
 if(run&&lo<=0&&hi>=0){
  let a=p(-L,0,H*.52),b=p(L,0,H*.52)
  M.vehicleHits.push({a,b,run})
  // The destination display belongs to the vehicle side, below the roof.
  // Hide unreadable text at small scales and during non-passenger runs.
  if(!run.empty&&z>=6.5&&(engine||still)){
   const side=p(0,W,H*.8)[1]>p(0,-W,H*.8)[1]?1:-1
   const middle=L*.51
   let A=p(middle-1.42,side*W*.94,H-.22),B=p(middle+1.42,side*W*.94,H-.22)
   if(A[0]>B[0])[A,B]=[B,A]
   const width=B[0]-A[0],h=z*.87
   if(width>=run.line.length*3.4&&lo<middle-1.4&&hi>middle+1.4){
    c.save();c.transform(1,(B[1]-A[1])/width,0,1,A[0],A[1])
    c.fillStyle='#192431';c.fillRect(0,0,width,h)
    c.font='bold '+h*.88+'px monospace';c.textAlign='center'
    c.fillStyle='#ffcb59';c.fillText(run.line,width/2,h*.81,width*.9);c.restore()
   }
  }
 }
 if(z>.40&&!extra.parked){
  for(let v of [-1,1])for(let u of [-1,1]){
   if(u*L<lo||u*L>hi||u===1&&!ends.front||u===-1&&!ends.rear)continue
   const [X,Y]=p(u*L,W*v*.64,H*.385)
   const R=clamp(z*.27,.75,3.75)
   if(M.t>.2)haze(c,X,Y,R*(u===1?5:3.2),u===1?'#ffe4a59c':'#ff33366e')
   rect(c,X-R/2,Y-R/2,R*1.65,R*1.48,u===1?'#fff9dc':'#ff403c')
  }
  if(train&&ends.front){const [x,y]=p(L,0,H*.83),R=clamp(z*.23,.8,3);rect(c,x-R/2,y-R/2,R,R,'#fff9dc')}
 }
 if(masked)c.restore()
 }
}
function routes(data){
 let walk=[]
 for(let l of data.lines){
  if(l.len>18&&['footway','pedestrian','cycleway','steps','path'].includes(l.k))walk.push(l)
 }
 return {walk}
}
export function animate(M){
 const {c,data,config}=M
 const r=random(1111)
 let flakes=Array.from({length:360},()=>[r(),r(),r(),r()*200]),particles=[],finale=0,flurry=0
 let foot=[],labels=[],ref=null,elapsed=0,drawn=false
 const roads=routes(data),flock=ducks(M),parked=parkedVehicles(data)
 const parkingClock=new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',hour:'numeric',hourCycle:'h23'})
 let parkingHour=Number(parkingClock.format(new Date())),parkingStamp=0,visibleParking=[]
 let traffic
 read('traffic.json',()=>{}).then(d=>{traffic=movement(M,d,vehicle);M.update()}).catch(()=>{M.noData=true})
 M.vehicleAt=(x,y)=>{
  let min=Math.max(15,M.z*2),hit
  for(const {a,b,run}of M.vehicleHits||[]){
   const dx=b[0]-a[0],dy=b[1]-a[1]
   const u=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
   const dist=Math.hypot(a[0]+dx*u-x,a[1]+dy*u-y)
   if(dist<min){min=dist;hit=run}
  }
  return hit
 }
 const festiveWalks=[
  [[-49,1],[-38,3],[-25,3],[-17,4]], [[-29,-13],[-20,-12],[-4,-9],[16,-6]], [[-23,-9],[-23,13]],
  [[-6,-6],[-5,4],[22,9],[31,8]], [[-54,-1],[-50,-3],[-40,-2],[-39,4]], [[-9,15],[-23,12],[-40,9],[-61,6]],
  [[-27,-4],[-20,-1],[-20,6]], [[5,4],[16,5],[27,7]]
 ].map(distancePath)
 function update(){
  const {spec}=M.view
  const b=viewBounds(M.cam,spec.u,spec.v,spec.w/spec.s,spec.h/spec.s,30)

  foot=roads.walk.filter(l=>intersects(b,l.b))
  visibleParking=parked.filter(p=>p.x>=b[0]&&p.x<=b[2]&&p.y>=b[1]&&p.y<=b[3])
  labels=[]
  const ls=data.lines.filter(l=>l.name&&intersects(b,l.b)&&['primary','secondary','tertiary','residential','unclassified','living_street','river','pedestrian','service','footway'].includes(l.k)).sort((a,b)=>b.w-a.w||b.len-a.len)
  for(const l of ls){
   if(l.len*M.z<36)continue
   const center=M.world()
   let best=Infinity,at=0
   for(let j=1;j<l.pts.length;j++){
    const [x,y]=l.pts[j-1],dx=l.pts[j][0]-x,dy=l.pts[j][1]-y
    let u=clamp(((center[0]-x)*dx+(center[1]-y)*dy)/(dx*dx+dy*dy||1),0,1)
    let d=Math.hypot(center[0]-x-dx*u,center[1]-y-dy*u)
    if(d<best){best=d;at=l.d[j-1]+u*(l.d[j]-l.d[j-1])}
   }
   const [x,y]=along(l,clamp(at,l.len*.12,l.len*.88))
   if(Math.abs(M.screen(x,y)[0]-M.w/2)<M.w*.68&&Math.abs(M.screen(x,y)[1]-M.h/2)<M.h*.68){
    labels.push([l.name,x,y])
   }
  }
  ref=spec
 }
 function move(time){
  const s=M.z
  if(s>.65){
   const stamp=Math.floor(Date.now()/60000)
   if(stamp!==parkingStamp){parkingStamp=stamp;parkingHour=Number(parkingClock.format(new Date()))}
   const occupied=visibleParking.filter(p=>parkingOccupancy(p,parkingHour)).map(p=>({p,depth:M.screen(p.x,p.y)[1]}))
   for(const {p} of occupied.sort((a,b)=>a.depth-b.depth))vehicle(M,p.path,5,1,p.color,false,false,false,null,false,{parked:true})
  }
  traffic?.()
  let people=[]
  if(s<1.38)return
  const go=(l,i,speed)=>{
   let d=l.len-Math.abs(mod(i*31.21+time*speed,l.len*2)-l.len)
   let [x,y]=along(l,d),[u,v]=M.screen(x,y)
   if(u>0&&u<M.w&&v>0&&v<M.h+26&&!M.obscured(u,v))people.push([u,v,i])
  }
  for(let l of foot)for(let i=0;i<Math.ceil(l.len/53);i++)go(l,l.id+i*5,1.02+i%4*.11)
  festiveWalks.forEach((l,j)=>{for(let i=0;i<3;i++)go(l,67+j*11+i*7,.67+(i+j)%3*.23)})
  for(let [x,y,n] of [[-48,-7,4],[-50,-6,5],[-29,-6,6],[-24,-8,3],[-22,9,7],[-34,-6,2],[5,1,1],[-20,6,9]]){
   const [u,v]=M.screen(x,y);people.push([u,v,n,true])
  }
  people.sort((a,b)=>a[1]-b[1])
  const [tx,ty]=M.screen(...tree)
  for(let [x,y,n,still] of people){
   const dh=(ty-y)/s
   if(dh>-.3&&dh<21&&Math.abs(tx-x)<s*(7.5-.335*dh))continue
   person(M,x,y,n,time,still)
  }
 }
 function burst(x,y,n=48){
  for(let i=0;i<n;i++){
   let d=r()*Math.PI*2,m=48+r()*112
   particles.push({x,y,vx:Math.cos(d)*m,vy:Math.sin(d)*m-66,age:0,hue:['#eb3746','#ffd051','#fff7cc','#53d5c6','#ffe477'][i%5]})
  }
 }
 M.celebrate=(x,y,big=false)=>{
  if(config.motion){burst(x,y,big?100:38);if(big)finale=5}
  M.update()
 }
 M.blizzard=()=>{if(config.motion&&config.snow)flurry=5;M.update()}
 M.effect=(time,dt,changed,now)=>{
  if(!config.motion){flurry=finale=particles.length=0}
  if(!config.snow)flurry=0
  if(!config.motion&&!changed&&drawn&&!particles.length&&!finale&&!flurry)return
  let {w,h,z,view:V}=M
  if(ref!==V.spec)update()
  drawn=true;c.clearRect(0,0,w,h)
  const S=V.spec.s*V.k
  for(let i=0;i<V.water.length;i++){
   let [x,y,L]=V.water[i],phase=time*2.35+i
   x=V.x+x*V.k;y=V.y+y*V.k
   if(x<0||y<0||x>w||y>h)continue
   c.globalAlpha=.35+Math.sin(phase)*.31
   rect(c,x+Math.sin(phase)*S*.6,y+Math.cos(phase)*S*.37,L*1.2*V.k,z*.17,i%3?'#b4e5fc':'#ffd78b')
  }
  c.globalAlpha=1
  move(time)
  flock(time)
  if(z>1.34){
   const p=V.lights
   for(let i=0;i<p.length;i++){
    let [u,v,R]=p[i],X=V.x+u*V.k,Y=V.y+v*V.k
    if(X<0||Y<0||X>w||Y>h)continue
    let a=Math.sin(time*2.7+u*.379+v*.176)
    if(a>.45){let b=R*V.k;c.globalAlpha=(a-.45)*1.5;rect(c,X-b*.56,Y-b*.56,b*1.16,b*1.16,'#ffffcd')
     if(a>.975&&R>1.44){rect(c,X-2*b,Y,4*b,1,'#fffbc8');rect(c,X,Y-2*b,1,4*b,'#ffffcd')}}
   }
   for(let [u,v] of V.smoke){
    let X=V.x+u*V.k,Y=V.y+v*V.k
    if(X< -40||Y<0||X>w||Y>h+110)continue
    for(let i=0;i<9;i++){
     let f=mod(time*.18+i/9+u*.379,1),B=(f*1.75+.48)*S
     c.globalAlpha=(1-f)*.32
     rect(c,X+S*(f*3+.68*Math.sin(f*6+time*.87))-B*.5,Y-f*S*8-B*.6,B,B*.68,'#f8f3ff')
    }
   }
  }
  c.globalAlpha=1
  const weather=config.weather==='real'?M.weather:null
  const wind=weather?-Math.sin(weather.wind_direction_10m*Math.PI/180)*weather.wind_speed_10m*2:9
  if(weather){
   c.fillStyle='rgba(155,175,199,'+(weather.fog?.27:weather.cloud_cover*.00065)+')';c.fillRect(0,0,w,h)
   if(config.snow&&weather.rain){
    c.strokeStyle='#bddaff99';c.lineWidth=1;c.beginPath()
    for(const [u,v,k]of flakes.slice(0,Math.min(360,w*h/4500))){
     const x=mod(u*w+wind*time,w),y=mod(v*h+time*(175+k*100),h)
     c.moveTo(x,y);c.lineTo(x+wind*.03,y+7)
    }
    c.stroke()
   }
  }
  if(config.snow&&(config.weather==='winter'||weather?.snow)||flurry>0){
   const N=flurry>0?flakes.length:Math.min(flakes.length,Math.round(w*h/5050))
   for(let i=0;i<N;i++){
    let [u,v,k,j]=flakes[i],y=mod(v*h+time*(13+34*k),h+9)-3,x=mod(u*w+time*(wind+k*4)+Math.sin(time*.7+j)*13,w+4)
    c.globalAlpha=.4+k*.55
    const L=k>.92?3:k>.48?2:1
    rect(c,x,y,L,L,'#fffefa')
    if(k>.975){rect(c,x-1,y+1,5,1,'#fffefa');rect(c,x+1,y-1,1,5,'#fffefa')}
   }
   c.globalAlpha=1
  }
  if(config.labels||config.districts){
   const used=[],seen=new Set()
   c.font='600 13px system-ui';c.textAlign='center';c.lineJoin='round'
   const parts=config.districts?[...M.index.villages,...(M.index.outside||[])].map(([n,x,y])=>[n,x/10,y/10,true]):[]
   for(let [name,x,y,part] of [...parts,...(config.labels&&z>.42?labels:[])]){
    c.font=part?'800 17px system-ui':'600 12px system-ui'
    let [u,v]=M.screen(x,y,part?Math.min(29,82/z):0),W=c.measureText(name).width*.5+7
    const margin=Math.abs(v-h*.51)<200?(h<576?94:69):8
    if(part){u=clamp(u,W+6,w-margin-W);if(Math.abs(u-M.screen(x,y)[0])>W+27)continue}
    if(Math.hypot(x+215,y+56)<13||seen.has(name)||u<W||v<(w<860?134:78)||u+W>w-margin+1||v>h-15||used.some(([a,b,R])=>Math.abs(u-a)<R+W&&Math.abs(v-b)<29))continue
    seen.add(name);used.push([u,v,W])
    c.strokeStyle='#162441dc';c.lineWidth=4;c.strokeText(name,u,v+5);c.fillStyle=part?'#ffe5a1':'white';c.fillText(name,u,v+5)
   }
  }
  if(config.labels&&z>.65){
   c.save();c.font='700 13px system-ui';c.textAlign='center';c.lineJoin='round'
   for(const id of ['kostel','vaclav','letiste']){
    if(id!=='letiste'&&z<=1.2)continue
    const p=byId[id], [x,y]=M.screen(p.x,p.y,id==='letiste'?0:25)
    const v=y-12,W=c.measureText(p.name).width/2+5
    if(x-W<4||x+W>w-4||v<80||v>h-15)continue
    c.strokeStyle='#162441';c.lineWidth=4;c.strokeText(p.name,x,v)
    c.fillStyle='#ffe5a1';c.fillText(p.name,x,v)
   }
   c.restore()
  }
  if(M.pin){
   const [x,y]=M.screen(M.pin.x,M.pin.y,M.pin.up||0)
   const Y=y-29-Math.sin(time*2.7)*2
   path(c,[[x-9,Y+6],[x,Y+24],[x+9,Y+6]],'#bf303b','#fff5dc',2)
   for(let [R,col] of [[13,'#fff5dc'],[11,'#bf303b'],[4,'#fff5dc']]){
    c.beginPath();c.arc(x,Y,R,0,6.284);c.fillStyle=col;c.fill()
   }
  }
  flurry=Math.max(0,flurry-dt)
  if(finale>0){
   if(Math.floor(finale*3)!==Math.floor((finale-dt)*3))burst((.14+r()*.72)*w,(.16+r()*.41)*h,70)
   finale=Math.max(0,finale-dt)
  }
  for(let q of particles){
   q.age+=dt;q.x+=dt*q.vx;q.y+=dt*q.vy;q.vy+=dt*196
   c.globalAlpha=Math.max(0,1-q.age*.72);rect(c,q.x,q.y,4,5,q.hue)
  }
  c.globalAlpha=1
  particles=particles.filter(q=>q.age<1.4)
 }
}
