import {mix} from './palette.js'

// Orthophoto & dated exterior photos, see docs/ZAMECKA.md.
export const valea={
 id:69728060,position:[190.8,386.5],terraceEdge:0,entranceEdge:2,entranceT:.52,
 source:'https://valeacaffe.cz/',
 entrancePhoto:'https://foto.turistika.cz/foto/38986/148744/20231021-134032.jpg',
 terracePhoto:'https://d48-a.sdn.cz/d_48/c_img_QM_h/vREFQO.jpeg'
}
export const farmSource='https://www.archmap.cz/cs/objekt/6522'
export const castleCourtSpecs=new Map([
 [valea.id,['#e8ddc8','#864634',1,5.25,'valea']],
 [69728067,['#dfccb2','#984c39',1,4.35,'farm-court']],
 [69728054,['#e4d1ba','#9a5944',1,4.05,'farm-court']],
 [69728058,['#ddc6a9','#a55b45',1,4.25,'farm-court']],
 [69728061,['#d0b38c','#8d5742',1,3.55,'farm-court']],
 [69728096,['#d6b98f','#9a513c',1,3.4,'farm-court']],
 [69728085,['#d7c6ae','#8f5141',1,4.35,'farm-court']],
 [69728109,['#e1cfb8','#a85f4d',1,4.25,'farm-court']],
 [69728081,['#d7cfc0','#949893',1,4,'farm-court']],
 [69728074,['#d2bb9a','#855744',1,4.15,'farm-court']],
])
// One L-shaped roof. Both wings meet at the diagonal hip; a continuous
// west-facing courtyard is left empty, rather than filled by a rectangular box.
export function farmHip(ring){
 if(ring.length!==6)return null
 const [a,b,c,d,e,f]=ring
 const mid=(p,q)=>p.map((v,i)=>(v+q[i])/2)
 const roof=[...ring.map(p=>[...p,0]),[...mid(a,b),39],[...mid(c,f),39],[...mid(d,e),39]]
 return [roof.flatMap(([x,y,h])=>[x*10,y*10,h]),[[0,1,6],[1,2,7,6],[2,3,8,7],[3,4,8],[4,5,7,8],[5,0,6,7]]]
}
export function paintValeaWall(a,f,L,h,shade){
 const {s,c,poly,box,line,P}=a
 const color=k=>mix(k,P.shadow,shade), trim=color('#f3e7d2'), teal=color('#354750')
 const arch=(x,y,w,bottom,r)=>{
  const t=w/2,v=y+r
  return [[x-t,bottom],[x-t,v],[x-t*.86,y+r*.48],[x-t*.55,y+r*.15],[x,y],[x+t*.55,y+r*.15],[x+t*.86,y+r*.48],[x+t,v],[x+t,bottom]]
 }
 const doorway=(X,Y,W,floor,rad,lit)=>{
  poly(arch(X,Y,W,floor,rad),lit?mix('#ffe1a0',P.gold,.58):teal,trim,.17*s)
  for(const u of [-.24,0,.24])line([[X+u*W,Y+(u===0?.08:.36)*rad],[X+u*W,floor]],teal,.095*s)
  for(const v of [.34,.71])line([[X-W*.47,Y+(floor-Y)*v],[X+W*.47,Y+(floor-Y)*v]],teal,.094*s)
 }
 box(0,-.34*s,L,.34*s,color('#a59580'))
 box(0,-h,L,.24*s,color('#a97255'))
 if(f.j===valea.terraceEdge){
  const u=[.31,.38,.45,.52], w=.054*L
  for(const k of u){
   const X=k*L
   poly(arch(X,-h*.67,w,-.24*s,.68*s),color('#d4c4a8'),trim,.115*s)
  }
  doorway(.66*L,-h*.72,Math.min(3.4*s,L*.084),0,.70*s,a.t>.22)
  if(a.t>.22)line([[.275*L,-h+.30*s],[.74*L,-h+.30*s]],mix(P.gold,trim,.48),.075*s)
  for(const k of [.272,.345,.415,.484,.559,.716]){
   box(k*L-.065*s,-h*.58,.13*s,.28*s,a.t>.22?P.gold:teal)
  }
 }else if(f.j===valea.entranceEdge){
  const x=valea.entranceT*L
  doorway(x,-h*.82,Math.min(3.2*s,L*.25),-.96*s,1.05*s,a.t>.22)
  const X=x-2.55*s,Y=-h*.63
  poly([[X-.51*s,Y-.30*s],[X+.51*s,Y-.30*s],[X+.45*s,Y+.18*s],[X,Y+.50*s],[X-.45*s,Y+.18*s]],color('#dcb873'),teal,.11*s)
  if(s>3.1){c.font='bold '+(.33*s)+'px Georgia';c.fillStyle=teal;c.textAlign='center';c.fillText('Valea',X,Y+.10*s,.85*s)}
  for(const d of [3.1,4.25])box(x+d*s-.31*s,-h*.49,.62*s,.32*s,teal)
 }else if(f.len>=6)for(const u of [.25,.72])box(u*L-.38*s,-h*.54,.76*s,.40*s,teal)
}
export function valeaLanding(a,b){
 const {s,P,point,poly,line}=a
 if(s<.75)return
 const ring=b.rings[0],j=valea.entranceEdge, U=ring[j],V=ring[j+1]
 if(!U||!V)return
 const L=Math.hypot(U[0]-V[0],U[1]-V[1]),dx=(U[0]-V[0])/L,dy=(U[1]-V[1])/L
 const t=valea.entranceT,x=V[0]+(U[0]-V[0])*t,y=V[1]+(U[1]-V[1])*t
 // The observed raised landing and steps are approx. in plan.
 const pointOn=(u,v,h)=>point(x+u*dx-dy*v,y+u*dy+dx*v,h,b.base)
 const pls=(uv,z)=>uv.map(([u,v])=>pointOn(u,v,z))
 const step=1.08
 const ash=mix('#ada799',P.snow,.53),edge=mix('#9e9889',P.shadow,.2+.38*a.t),iron=mix('#3d4244',P.ink,.46)
 return ()=>{
  poly(pls([[-2.08,0],[2.08,0],[2.08,1.7],[-2.08,1.7]],step),ash,edge,.10*s)
  poly([pointOn(-2.08,1.7,.02),pointOn(2.08,1.7,.02),pointOn(2.08,1.7,step),pointOn(-2.08,1.7,step)],edge)
  for(const sign of [-1,1])for(let i=0;i<6;i++){
   const h=step*(6-i)/7, u=sign*(2.08+i*.28),v=u+sign*.28
   poly(pls([[u,.10],[v,.10],[v,1.7],[u,1.7]],h),ash,edge,.06*s)
   line([pointOn(u,1.7,h+.94),pointOn(v,1.7,h+.78)],iron,.083*s)
   line([pointOn(u,1.7,h),pointOn(u,1.7,h+.94)],iron,.052*s)
  }
  line([pointOn(-2.08,1.7,step+.89),pointOn(2.08,1.7,step+.89)],iron,.081*s)
  for(let i=0;i<=16;i++){const u=-2.08+4.16*i/16;line([pointOn(u,1.7,step),pointOn(u,1.7,step+.89)],iron,.05*s)}
 }
}


// Paved guest terrace on the inside of the long wall only. A narrow
// pavement strip does not mark the rest of the farmyard as public.
export function paintValeaTerrace(a,building){
 const {s,poly,line,point,visible,P}=a
 if(s<.6||!building||!visible(...point(196,413),40*s))return
 const ring=building.rings[0],[p,q]=[ring[0],ring[1]]
 const dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy)
 const at=(u,v)=>point(q[0]+u*dx-dy/L*v,q[1]+u*dy+dx/L*v,.016)
 const shade=mix(P.pave,P.snow,.30),seam=mix(shade,P.stone,.32)
 poly([at(.22,0),at(.77,0),at(.77,+5.1),at(.22,+5.1)],shade,seam,.20*s)
 if(s>1.3){
  for(let i=1;i<=5;i++)line([at(.22,+i*.85),at(.77,+i*.85)],seam,.050*s)
  for(let i=0;i<5;i++)for(let j=1;j<25;j++){
   const u=.22+.55*(j-(i%2?.5:0))/25
   line([at(u,+i*.85),at(u,+(i+1)*.85)],seam,.050*s)
  }
 }
}
