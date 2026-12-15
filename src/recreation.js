// Artistic details based on the VFR manual and public swimming-pool photos.
import {byId} from './places.js'
import {mix} from './palette.js'
export function recreation(a,data){
 const {point,poly,line,s,P,visible,add,ellipse}=a
 const air=byId.letiste
 if(visible(...point(air.x,air.y),240*s)){
  const theta=20*Math.PI/180,ux=Math.sin(theta),uy=Math.cos(theta)
  const p=(u,v)=>point(air.x+u*ux+v*uy,air.y+u*uy-v*ux)
  // 455 × 20 m maximum declared strip, orientation approximated from RWY 16/34.
  const strip=[p(-227.5,-10),p(227.5,-10),p(227.5,10),p(-227.5,10)]
  poly(strip,mix('#91a6a0',P.snow,.54),mix(P.edge,'#657c73',.42),Math.max(.7,.45*s))
  for(let u=-215;u<=215;u+=25)for(let v of [-9.2,9.2])line([p(u,v-.35),p(u,v+.35)],P.snow,Math.max(.65,s*.55))
  if(s>.5)for(let u of [-218,218])for(let v of [-5,0,5])line([p(u-2,v),p(u+2,v)],P.snow,s*.72)
 }
 const pool=data.zones.find(q=>q.id===50997662)
 if(!pool||!visible(...point(475,-797),45*s)||s<.5)return
 const ring=pool.rings[0],A=ring[0],B=ring[1],D=ring[3],L=Math.hypot(B[0]-A[0],B[1]-A[1]),W=Math.hypot(D[0]-A[0],D[1]-A[1])
 const ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,vx=(D[0]-A[0])/W,vy=(D[1]-A[1])/W
 const p=(u,v,h=0)=>point(A[0]+u*ux+v*vx,A[1]+u*uy+v*vy,h)
 // Paved rim, blue open spiral slide and a small straight yellow slide.
 const deck=[p(-8,-4),p(L+2,-4),p(L+2,W+4),p(-8,W+4)]
 poly(deck,mix(P.pave,P.snow,.62))
 poly([p(0,0),p(L,0),p(L,W),p(0,W)],P.water,P.ice,s*.5)
 add(p(0,W)[1],()=>{
  const blue='#d5eff8',light='#f3fcff',dark='#4297c9'
  // The open chute enters from the north deck, loops over the eastern end and exits into the water.
  const pts=[],radius=5.1,cx=-1.7,cy=W*.68
  for(let j=0;j<=12;j++){const f=j/12;pts.push([cx+radius*.42*(1-f),-3+(cy-radius+3)*f,5.6-.7*f])}
  for(let j=1;j<=60;j++){
   const f=j/60,t=-Math.PI*.5-f*Math.PI*1.65
   pts.push([cx+radius*Math.cos(t),cy+radius*Math.sin(t),4.9-f*3.65])
  }
  const end=pts.at(-1);for(let j=1;j<=10;j++){const f=j/10;pts.push([end[0]+(4.4-end[0])*f,end[1]+(W*.65-end[1])*f,end[2]*(1-f)+.35*f])}
  for(let j=4;j<pts.length-6;j+=12){const [u,v,h]=pts[j];line([p(u,v,0),p(u,v,h)],dark,.45*s)}
  for(let j=1;j<pts.length;j++){
   const a=pts[j-1],b=pts[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d*.69,ny=dx/d*.69
   poly([p(a[0]+nx,a[1]+ny,a[2]),p(b[0]+nx,b[1]+ny,b[2]),p(b[0]-nx,b[1]-ny,b[2]),p(a[0]-nx,a[1]-ny,a[2])],blue)
   for(const side of [-1,1])line([p(a[0]+side*nx,a[1]+side*ny,a[2]+.42),p(b[0]+side*nx,b[1]+side*ny,b[2]+.42)],side===1?light:dark,.25*s)
  }
  const [u,v,h]=pts[0]
  for(let k=0;k<=18;k++){let f=k/18;line([p(u-4+4*f,v-.65,h*f),p(u-4+4*f,v+.65,h*f)],dark,.23*s)}
  for(const sign of [-1,1])line([p(u-4,v+sign*.65,.8),p(u,v+sign*.65,h+.8)],dark,.21*s)
  poly([p(u-1,v-.9,h),p(u+1,v-.9,h),p(u+1,v+.9,h),p(u-1,v+.9,h)],dark,light,.12*s)
  const yellow=[[L-2,W*.2,2.1],[L-3,W*.2,1.7],[L-4.5,W*.2,.45],[L-5.7,W*.2,.2]]
  for(let j=1;j<yellow.length;j++){const [x,y,z]=yellow[j-1],[X,Y,Z]=yellow[j];poly([p(x,y-.55,z),p(X,Y-.55,Z),p(X,Y+.55,Z),p(x,y+.55,z)],'#f5cd55','#d7a93e',.12*s)}
  for(let k=0;k<=7;k++){const f=k/7;line([p(L+.3-2.3*f,W*.2-.58,2.1*f),p(L+.3-2.3*f,W*.2+.58,2.1*f)],dark,.22*s)}
  for(const side of [-1,1])line([p(L+.3,W*.2+side*.6,.5),p(L-2,W*.2+side*.6,2.8)],dark,.2*s)
  for(const v of [0,W])for(const u of [L*.27,L*.76]){
   const side=v===0?-1:1;line([p(u-1.6,v+side*2,.55),p(u+1.6,v+side*2,.55)],'#88694f',.48*s);for(const d of [-1.25,1.25])line([p(u+d,v+side*2),p(u+d,v+side*2,.55)],dark,.15*s)
  }
  line([p(L*.7,W*.55,0),p(L*.7,W*.55,2)],'#438aa8',.18*s)
  const [mx,my]=p(L*.7,W*.55,2);ellipse(mx,my,.9*s,.35*s,'#cd5748')
 })
}
