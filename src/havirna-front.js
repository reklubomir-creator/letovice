import {RELIEF,UP,pointIn} from './geo.js'
import {mix} from './palette.js'

// Photograph is from the Havírenská approach, looking west at the eastern corner.
export const havirnaFront={
 id:260571567,wall:'#a09c91',roof:'#a4674e',height:4.48,levels:1,
 approach:12,corner:[8,9,10,11],side:6,
 tower:[293.25,-1643.3],spire:11.35,
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=yhFJP0pa40CmkD_azb6VGw&heading=285',
 sideSource:'https://www.google.com/maps/@?api=1&map_action=pano&pano=qhLW7DakRMtZhH2T3h075Q&heading=180',
}
export const havirnaStreetFaces=new Set([6,7,8,9,10,11,12])
const tone=(a,shade,col)=>mix(col,a.P.shadow,shade)
export function paintHavirnaFront(a,b,f,{L,h,shade}){
 if(b.id!==havirnaFront.id||!havirnaStreetFaces.has(f.j))return false
 const {s,c,poly,box,P}=a
 c.save();a.path(f.outline);c.clip()
 const W=L/s,H=h/s
 const R=(x,z,w,hh,col)=>box(x*s,-z*s,w*s,hh*s,tone(a,shade,col))
 const F=(pts,col)=>poly(pts.map(([x,z])=>[x*s,-z*s]),tone(a,shade,col))
 const corner=havirnaFront.corner.includes(f.j)
 const front=f.j===havirnaFront.approach
 R(0,H,W,H,corner?'#ca887d':front?'#9a6953':'#a3a29b')
 R(0,H,W,.17,front?'#57392f':'#574641')
 R(0,.52,W,.53,corner?'#827769':'#92918a')
 const stone=(x,w,top,bottom)=>{
  R(x,top,w,top-bottom,'#938571')
  if(s<2.1)return
  const colors=['#8c7d6a','#ae9a81','#82786b','#baaa92']
  for(let j=0;j<(top-bottom)/.245;j++){
   const z=top-j*.245
   for(let i=0;i<Math.ceil(w/.34);i++){
    const u=i*.34+(j%2)*.12,ww=Math.min(w-u,.30)
    if(ww>0)R(x+u,z,ww,.205,colors[(i+7*j)%colors.length])
   }
  }
 }
 if(corner){
  stone(0,Math.min(.62,W*.20),H,0)
  stone(W-Math.min(.56,W*.17),Math.min(.56,W*.17),H,0)
  stone(0,W,H,H-.50)
  stone(0,W,.46,0)
  const n=Math.max(1,Math.round(W/2.6))
  for(let i=0;i<n;i++){
   const x=(i+.5)*W/n,u=Math.min(W/n*.40,1.05)
   F([[x-u,H-.06],[x+u,H-.06],[x+u*.58,H-.54],[x+u*.20,H-.69],[x-u*.20,H-.69],[x-u*.58,H-.54]],'#524946')
  }
 }
 const window=(u,w,top,d,arched)=>{
  w=Math.min(w,W*.48)
  const x=u*W-w/2
  if(arched){
   F([[x-.07,top-.24],[x+w*.15,top-.06],[x+w*.5,top],[x+w*.86,top-.06],[x+w+.07,top-.24]],'#e3ded2')
   F([[x+.08,top-.25],[x+w*.28,top-.13],[x+w*.74,top-.13],[x+w-.08,top-.25]],'#55666a')
  }
  R(x-.07,top-(arched?.24:0),w+.14,d,'#e5e1d8')
  R(x+.04,top-(arched?.31:.08),w-.08,d-.17,'#586b6f')
  for(const i of [1/3,2/3])if(s>1.3)R(x+w*i-.022,top-(arched?.31:.08),.049,d-.17,'#e2dfd4')
  R(x+.05,top-d*.52-(arched?.24:0),w-.10,.057,'#d7d6cd')
  R(x-.10,top-d-(arched?.19:-.045),w+.20,.11,'#e1ded1')
 }
 if(corner){
  const one=f.j===10?.30:.50
  window(one,f.j===9?.83:1.42,H*.67,H*.34,true)
  if(f.j===10){
   // The dark rectangle beneath the lettering reads as a menu; no door or route inferred.
   R(W*.57,H*.43,W*.29,H*.32,'#433c39')
   if(s>1.6){
    c.fillStyle=tone(a,shade,'#3f2a23');c.textAlign='center'
    c.font='900 '+Math.max(3,.33*s)+'px serif'
    c.fillText('HAVÍRNA',W*.715*s,-H*.56*s,W*.48*s)
   }
  }
 }else if(front){
  R(0,H,W,.58,'#6d4031')
  for(const u of [.15,.45,.73])window(u,1.55,H*.65,H*.42,false)
  for(const u of [.06,.30,.57,.88])R(u*W,H-.43,.22,H-.51,'#684739')
 }else if(f.j===havirnaFront.side){
  for(const u of [.22,.50,.77])window(u,1.88,H*.63,H*.32,false)
  R(W*.21,.65,.49,.43,'#747d7d')
 }
 c.restore();return true
}

export function havirnaTowerGeometry(ring){
 const [x,y]=havirnaFront.tower
 // The observed lantern rises behind the corner, without enlarging the footprint.
 const angle=-.95,cs=Math.cos(angle),sn=Math.sin(angle)
 const outline=r=>Array.from({length:8},(_,i)=>{
  const t=angle+(i+.5)*Math.PI/4
  return [x+r*Math.cos(t),y+r*Math.sin(t)]
 })
 const foot=outline(1.22)
 if(!foot.every(p=>pointIn(p,ring)))return null
 return {foot,eave:outline(1.49),tip:[x+.03*cs,y+.03*sn]}
}
export function paintHavirnaTower(a,b){
 if(b.id!==havirnaFront.id||a.s<.68)return null
 const g=havirnaTowerGeometry(b.rings[0])
 if(!g)return null
 const {point,s,P,poly,line,zbuf}=a,{base}=b
 const zh=(base-329)*RELIEF*s
 const V=(p,z)=>[...point(...p,z,base),zh+z*UP*s]
 const ring=g.foot,eave=g.eave,plans=[]
 const face=(vertices,color)=>plans.push({vertices,color,key:zbuf?.face(b.id,vertices),d:vertices.reduce((v,p)=>v+p[1]+p[2],0)/vertices.length})
 for(let i=0;i<8;i++){
  const j=(i+1)%8,p=ring[i],q=ring[j],f=(u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]
  const foot=V(p,b.H+1.32),end=V(q,b.H+1.32)
  if(foot[0]>end[0]){
   face([foot,end,V(q,8.48),V(p,8.48)],mix(i%2?'#805645':'#9b7156',P.shadow,.2+.18*a.t))
   face([V(f(.16),7.42),V(f(.82),7.42),V(f(.82),8.17),V(f(.16),8.17)],mix('#c2c6bd',P.shadow,.24+.35*a.t))
   face([V(f(.32),6.02),V(f(.70),6.02),V(f(.70),7.34),V(f(.32),7.34)],mix('#9aa59f',P.shadow,.28+.30*a.t))
  }
  face([V(eave[i],8.48),V(eave[j],8.48),V(g.tip,10.96)],mix(i%2?'#4b4746':'#62544b',P.shadow,.22+.22*a.t))
 }
 plans.sort((a,b)=>a.d-b.d)
 return ()=>{
  for(const f of plans)a.paint(f.key,()=>poly(f.vertices,f.color,P.ink,.08*s))
  if(s>1.2)line([V(g.tip,10.94),V(g.tip,havirnaFront.spire)],mix('#706145',P.ink,.33),.10*s)
 }
}

export function havirnaDormers(ring){
 return [[6,[.18,.43,.68]],[12,[.24,.49,.74]]].flatMap(([edge,positions])=>{
  const A=ring[edge],B=ring[(edge+1)%ring.length]
  if(!A||!B)return []
  const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
  if(L<5)return []
  const ux=dx/L,uy=dy/L
  const p=(u,v)=>[A[0]+u*ux-v*uy,A[1]+u*uy+v*ux]
  const side=pointIn(p(L/2,.35),ring)?1:-1
  const w=edge===6?.82:.91
  return positions.map(t=>{
   const u=L*t,X=(x,y)=>p(u+x,y*side)
   const quad=[X(-w,1.15),X(w,1.15),X(w,2.38),X(-w,2.38)]
   return {quad,ridge:[X(0,1.02),X(0,2.44)]}
  }).filter(d=>d.quad.every(q=>pointIn(q,ring)))
 })
}
function roofSurfaceZ(b,[x,y]){
 const [xyz,faces]=b.roofData
 const P=i=>[xyz[3*i]*.1,xyz[3*i+1]*.1,xyz[3*i+2]*.1]
 for(const f of faces)for(let k=1;k+1<f.length;k++){
  const [a,c,d]=[f[0],f[k],f[k+1]].map(P),den=(c[1]-d[1])*(a[0]-d[0])+(d[0]-c[0])*(a[1]-d[1])
  if(Math.abs(den)<1e-5)continue
  const u=((c[1]-d[1])*(x-d[0])+(d[0]-c[0])*(y-d[1]))/den
  const v=((d[1]-a[1])*(x-d[0])+(a[0]-d[0])*(y-d[1]))/den
  if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001){
   return b.H+Math.min(8.7,(u*a[2]+v*c[2]+(1-u-v)*d[2])*(b.osm?.scale??.735))
  }
 }
 return b.H+.9
}
export function paintHavirnaDormers(a,b){
 if(b.id!==havirnaFront.id||a.s<1.10||!b.roofData?.length)return null
 const {s,point,P,zbuf}=a,{base}=b,zh=(base-329)*RELIEF*s,faces=[]
 const V=(p,z)=>[...point(...p,z,base),zh+z*UP*s]
 const face=(ps,color)=>faces.push({ps,color,key:zbuf?.face(b.id,ps),d:ps.reduce((v,p)=>v+p[1]+p[2],0)/ps.length})
 for(const {quad:q,ridge} of havirnaDormers(b.rings[0])){
  const z=q.map(p=>roofSurfaceZ(b,p)),low=Math.min(z[0],z[1])-.06,top=Math.max(z[2],z[3])+.25,R=top+.54
  const [A,B,C,D]=q.map(p=>V(p,top)),[U,T]=ridge.map(p=>V(p,R))
  const p=(f)=>[q[0][0]+(q[1][0]-q[0][0])*f,q[0][1]+(q[1][1]-q[0][1])*f]
  face([A,D,V(q[3],z[3]-.08),V(q[0],low)],mix('#8d5342',P.shadow,.26+.22*a.t))
  face([B,C,V(q[2],z[2]-.08),V(q[1],low)],mix('#a76d56',P.shadow,.24+.18*a.t))
  if(A[0]>B[0]){
   face([V(q[0],low),V(q[1],low),B,U,A],mix('#97644e',P.shadow,.18+.18*a.t))
   const w0=p(.20),w1=p(.80)
   face([V(w0,top-.10),V(w1,top-.10),V(w1,low+.10),V(w0,low+.10)],mix('#e1ded1',P.shadow,.17+.18*a.t))
   const w2=p(.25),w3=p(.75)
   face([V(w2,top-.19),V(w3,top-.19),V(w3,low+.16),V(w2,low+.16)],mix('#677679',P.shadow,.28+.15*a.t))
  }
  face([A,D,T,U],mix(b.roof,P.snow,.28))
  face([U,T,C,B],mix(b.roof,P.snow,.15))
 }
 faces.sort((a,b)=>a.d-b.d)
 return ()=>{for(const f of faces)a.paint(f.key,()=>a.poly(f.ps,f.color,P.ink,.065*s))}
}
