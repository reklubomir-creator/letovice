import {RELIEF,UP,pointIn} from './geo.js'
import {mix} from './palette.js'
import {drawSquareFrontGarland} from './square-front-garland.js'
import {northSquareRow} from './north-square-row-layout.js'

export function drawNorthSquareFront(a,b,f,{L,h,shade}){
 const row=northSquareRow.get(b.id),front=f.j===row.front
 const {s,c,box,poly,P}=a
 const tint=x=>mix(x,P.shadow,shade),W=L/s,H=h/s
 const gray='#4d6067',white='#e5e3d8',stone='#83776c',wood='#523c30',green='#455e47',style=row.style
 const R=(x,z,w,d,col)=>box(x*s,-z*s,w*s,d*s,tint(col))
 const band=(z,d,col)=>R(0,z,W,d,col)
 const xy=(u,z)=>[u*s,-z*s]
 function window(u,z,w,d,cols=2,frame=white,glass=gray){
  const x=u*W-w/2
  R(x-.075,z+.07,w+.15,d+.14,frame)
  R(x,z,w,d,glass)
  for(let i=1;i<cols;i++)R(x+w*i/cols-.027,z,.054,d,frame)
  R(x,z-d*.27,w,.054,frame)
  R(x-.10,z-d,w+.20,.10,frame)
 }
 function door(u,w,z,frame=wood,glass=gray){
  const x=u*W-w/2
  R(x-.10,z+.11,w+.20,z+.11,frame)
  for(let i=0;i<2;i++)R(x+w*i/2+.065,z-.075,w/2-.13,z-.43,glass)
  R(x+.04,.41,w-.08,.09,frame);R(x-.14,.13,w+.28,.13,stone)
 }
 function arch(u,w,z,bot,fill,frame,cross=false){
  const x=u*W,d=w/2
  function shape(v,r,k){
   return [xy(x-r,bot),...Array.from({length:13},(_,i)=>xy(x-r*Math.cos(i*Math.PI/12),z-d+k+v*Math.sin(i*Math.PI/12))),xy(x+r,bot)]
  }
  poly(shape(d+.105,d+.105,.015),tint(frame));poly(shape(d,d,0),tint(fill))
  R(x-.04,z,.08,z-bot,frame)
  if(cross)R(x-d,z-d-.30,w,.066,frame)
  R(x-d-.1,bot,w+.2,.08,frame)
 }
 function sign(u,w,z,t,bg,fg){
  R(u*W-w/2,z,w,.53,bg)
  if(s<1.6)return
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold '+Math.max(3,.34*s)+'px sans-serif';c.fillStyle=tint(fg)
  c.fillText(t,u*L,(-z+.265)*s,w*.93*s)
 }
 band(H,.17,style==='corner'?'#9b8572':'#9a8271')
 band(.37,.37,style==='astra'?'#b2795a':'#756f64')
 if(!front && f.j!==row.side)return false
 band(H,H,row.wall)
 band(H,.19,style==='corner'?'#947e68':'#786d64')
 band(.37,.37,style==='astra'?'#b47552':'#796e64')
 for(const x of [.03,W-.095])R(x,H,.065,H,'#665b53')
 if(style==='corner'){
  band(3.47,3.10,'#bfb5ad')
  band(H-.23,.095,'#efe8d9')
  const wins=front?[.108,.264,.419,.578,.731,.875]:[.15,.42,.67,.87]
  for(const u of wins)window(u,H-.81,1.04,1.67,2)
  if(front){
   for(const u of [.306,.505,.773])window(u,3.44,u===.773?3.92:2.99,2.64,3,'#ccc6bb')
   door(.176,1.18,3.37,white,gray)
  }
 }else if(style==='elprum'){
  band(3.82,3.45,'#bdaca1')
  for(const z of [H-.76,6.17])for(const u of [.18,.48,.78])window(u,z,2.45,1.58,4)
  for(const u of [.125,.298,.628,.79]){
   window(u,3.34,1.74,2.61,2,'#d7c6ba','#88928e')
   R(u*W-.87,2.19,1.74,.12,'#bb6755')
  }
  door(.51,1.13,2.53,'#863e37','#613e37');door(.867,1.52,2.73,wood,'#938879')
  sign(.347,Math.min(W*.55,7.0),4.08,'elprum','#ac3f36','#fff6e3')
 }else if(style==='shops'){
  for(const u of [.137,.373,.61,.855])window(u,H-1.10,2.74,1.37,4,'#e1e1dc')
  for(const u of [.119,.338,.612,.856])window(u,3.45,2.76,2.81,2,'#b7b9b6')
  for(const u of [.20,.52,.73])door(u,1.01,2.88,'#62483a')
  for(const [u,w,col] of [[.14,3.0,'#426336'],[.46,5.25,'#4e5864'],[.835,5.0,'#49647d']])R(u*W-w/2,4.0,w,.46,col)
  for(const [u,w] of [[.106,2.5],[.346,2.8],[.87,2.65]])R(u*W-w/2,.67,w,.34,'#a16a4d')
 }else if(style==='gate'){
  arch(.48,2.95,2.89,.12,wood,'#897557')
  for(const u of [.10,.242,.755,.901])window(u,2.60,.91,1.47,2,'#e5deca','#697174')
 }else if(style==='photo'){
  band(3.71,3.35,'#b68c63');band(3.99,.20,'#947653')
  if(s>2.65)for(let y=.46,k=0;y<3.64;y+=.31,k++){
   band(y,.028,'#906f57')
   for(let x=k%2*.47;x<W;x+=.94)R(x,y,.031,.29,'#906f57')
  }
  for(const u of [.108,.347,.628,.867])window(u,H-.79,1.22,1.31,2,'#ab8b68','#554c45')
  arch(.70,2.87,2.76,.10,gray,wood,true)
  door(.25,2.38,2.59,wood,'#455058')
  window(.94,2.56,1.01,1.81,2,'#9b7955')
  sign(.25,3.37,3.32,'FOTO','#d9b746','#564535')
 }else if(style==='arches'){
  band(3.91,.54,'#8eaa8d')
  for(const u of [.105,.217,.328,.408,.515,.627,.742,.854]){
   arch(u,Math.min(1.09,W*.083),H-.61,H-2.51,'#354d4f',green,true)
   const x=u*W
   R(x-.53,H-2.35,1.06,.07,green)
   for(let n=-2;n<=2;n++)R(x+n*.20-.022,H-1.96,.044,.46,green)
  }
  window(.13,3.16,2.84,2.58,2,green)
  window(.823,3.16,3.43,2.58,3,green)
  door(.397,2.47,3.15,green,'#344e46');door(.64,2.74,3.15,green,'#3b5752')
  for(let i=0;i<12;i++)R(.64*W-1.31+i*.23,3.1,.035,2.69,'#779076')
 }else{
  for(const u of [.236,.49,.763])window(u,H-.68,1.23,1.27,2)
  for(const u of [.19,.44])window(u,2.49,1.15,1.93,2)
  door(.71,1.30,2.51,green,gray)
  R(.10*W,3.13,.77*W,.13,'#e9dfbc')
  for(let x=.10*W;x<.87*W;x+=.24)R(x,3.13,.10,.13,green)
  sign(.55,1.98,3.78,'ASTRA','#ddd37e','#426c4d')
 }
 drawSquareFrontGarland(a,b.id,f.j,L,h)
 return true
}

// Small roof landmarks on the two buildings at the Českobratrská corner.
// They are kept inside their building footprint and registered for occlusion.
export function northSquareRoofObjects(b){
 const cfg=northSquareRow.get(b.id),r=b.rings[0]
 if(!cfg||!['corner','elprum'].includes(cfg.style))return []
 const p=r[cfg.front+1],q=r[cfg.front],L=Math.hypot(q[0]-p[0],q[1]-p[1]),dx=(q[0]-p[0])/L,dy=(q[1]-p[1])/L
 const v=(u,d,z)=>[p[0]+u*dx+d*dy,p[1]+u*dy-d*dx,b.H+z]
 const out=[]
 const face=(points,col,lit=false)=>out.push({points,col,lit})
 if(cfg.style==='corner'){
  const u=L*.81,w=1.28,dep=5.1,d=.99
  const square=(a,e,z)=>[v(u-a,dep-e,z),v(u+a,dep-e,z),v(u+a,dep+e,z),v(u-a,dep+e,z)]
  const low=square(w,d,1.02),top=square(w,d,3.98),rim=square(w+.14,d+.12,4.0),peak=v(u,dep,5.25)
  for(let i=0;i<4;i++){const j=(i+1)%4;face([low[i],low[j],top[j],top[i]],i%2?'#5c4c45':'#6d5647');face([rim[i],rim[j],peak],'#824b3b',true)}
  for(const z of [2.83]){
   for(const x of [u-.53,u+.53])face([v(x-.44,dep-d-.012,z),v(x+.44,dep-d-.012,z),v(x+.44,dep-d-.012,z+.72),v(x-.44,dep-d-.012,z+.72)],'#414d53')
  }
 }else{
  const a=L*.15,c=L*.815,near=2.9,far=5.6,low=1.02,top=3.12
  const A=v(a,near,low),B=v(c,near,low),C=v(c,near,top),D=v(a,near,top)
  const E=v(a,far,top+.17),F=v(c,far,top+.17)
  face([A,B,C,D],'#ca9a75')
  face([A,D,E,v(a,far,low)],'#b08970')
  face([B,v(c,far,low),F,C],'#a47c63')
  face([D,C,F,E],'#67524a',true)
  for(let i=0;i<4;i++){
   const x=a+(c-a)*(i+.5)/4
   for(const [w,z,h,col,d] of [[.82,1.55,1.02,'#ded4c5',-.015],[.67,1.67,.75,'#53636a',-.020]]){
    face([v(x-w,near+d,z),v(x+w,near+d,z),v(x+w,near+d,z+h),v(x-w,near+d,z+h)],col)
   }
  }
 }
 return out.filter(f=>f.points.every(p=>pointIn(p,r)))
}

export function paintNorthSquareRoofObjects(a,b){
 if(a.s<1.03)return null
 const {s,zbuf,point,poly,P}=a
 const cameraFace=b.faces.some(f=>f.j===northSquareRow.get(b.id).front)
 if(!zbuf&&!cameraFace)return null
 const faces=northSquareRoofObjects(b).map(f=>{
  const v=f.points.map(([x,y,z])=>[...point(x,y,z,b.base),((b.base-329)*RELIEF+z*UP)*s])
  return {...f,v,key:zbuf?.face(b.id,v)}
 })
 return ()=>{for(const {key,v,col,lit} of faces)a.paint(key,()=>poly(v,lit?mix(col,P.snow,.66):mix(col,P.shadow,.14+.14*a.t)))}
}
