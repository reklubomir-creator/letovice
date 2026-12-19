import {intersects,terrainRing} from './geo.js'
import {mix} from './palette.js'

// Northwest long edge towards Tyršova. Street View, July 2026.
export const afkClub={id:113988613,front:3,height:6.42,doors:[.58],roof:'#465052',wall:'#dfdfd1'}
export const afkApron=[[-236.55,379.04],[-251.31,396.52],[-254.10,395.73],[-256.58,392.90],[-241.50,374.40],[-238.93,375.38]]
export function paintAfkApron(a){
 const {bounds,poly,line,s,point,P}=a
 if(s<.58||!intersects(bounds,[-257,374,-236,397]))return
 const p=([x,y])=>point(x,y),ring=terrainRing(afkApron)
 poly(ring.map(p),mix('#a49d90',P.snow,.51))
 line(terrainRing(afkApron.slice(2),false).map(p),mix('#79776c',P.snow,.42),.095*s)
 if(s>2.6){
  const A=afkApron[0],B=afkApron[1],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)
  for(const off of [.85,1.8,2.85,3.8]){
   const pointAt=t=>[A[0]+dx*t-dy/d*off,A[1]+dy*t+dx/d*off]
   line([p(pointAt(.05)),p(pointAt(.96))],mix('#938e84',P.snow,.56),.05*s)
  }
 }
}
export function paintAfkFacade(a,f,L,h,shade){
 const {s,c,box,poly,P}=a,W=L/s,H=h/s
 const tint=x=>mix(x,P.shadow,shade)
 const R=(x,z,w,h,col)=>box(x*s,-z*s,w*s,h*s,tint(col))
 const panel=(pts,col)=>poly(pts.map(([x,z])=>[x*s,-z*s]),tint(col))
 R(0,H,W,H,afkClub.wall)
 R(0,H-.035,W,.095,'#454e50')
 R(0,H-.135,W,.21,'#c5c6b9')
 R(0,H-.35,W,.17,'#918f84')
 R(0,3.02,W,.35,'#9b988e')
 R(0,.39,W,.38,'#8e8d81')
 const street=f.j===afkClub.front
 const windows=street?[
  [.09,4.87,1.39,1.05],[.235,4.87,1.44,1.05],[.382,4.87,1.47,1.07],[.575,4.87,1.34,1.08],[.694,4.19,1.21,1.03],[.797,4.83,1.18,.53],[.939,4.78,1.09,.92],
  [.09,2.56,1.19,1.07],[.235,2.48,1.22,.56],[.382,2.56,1.43,1.09],[.798,2.48,1.20,.55],[.941,2.52,1.1,1.02]
 ]:f.j===1?[[.15,4.8,1.30,1.06],[.35,4.8,1.25,1.06],[.56,4.8,1.24,1.06],[.76,4.8,1.18,1.06]]:[]
 if(street)R(.575*W-.67,3.76,1.34,.76,'#b3b0a7')
 for(const [u,z,w,d] of windows){
  const x=u*W-w/2
  R(x-.075,z+.052,w+.15,d+.12,'#efeee5')
  R(x,z,w,d,'#4e646d')
  R(x+.052,z-.05,w*.44,d*.79,'#697d87')
  R(x+w*.6,z,.055,d,'#f1efe7')
  R(x-.07,z-d+.003,w+.15,.065,'#8b8b81')
  if(street&&s>2.15&&z<3&&d>.9&&u<.6)
   for(let j=1;j<5;j++)R(x+w*j/5-.019,z-.03,.038,d-.055,'#babaaf')
 }
 if(!street)return
 const x=afkClub.doors[0]*W
 R(x-.695,2.71,1.40,2.71,'#ecece5')
 R(x-.573,2.55,1.112,.31,'#4c6469')
 R(x-.558,2.14,.795,1.75,'#344e5a')
 R(x+.325,2.14,.186,1.80,'#3e5b64')
 R(x-.55,.74,.79,.055,'#bec9be')
 R(x+.17,1.2,.044,.18,'#dcd3b3')
 // High glass awning and its two slim tie rods, not a second storey balcony.
 panel([[x-1.10,2.77],[x+.96,2.77],[x+.69,2.62],[x-1.46,2.62]],'#8f998b')
 a.line([[s*(x-.85),-2.8*s],[s*(x-.76),-3.18*s],[s*(x-1.21),-2.67*s]],tint('#8a8a7f'),.053*s)
 a.line([[s*(x+.72),-2.8*s],[s*(x+.61),-3.16*s],[s*(x+.96),-2.68*s]],tint('#8a8a7f'),.053*s)
 const ex=.703*W
 const badge=[[-.39,.35],[0,.30],[.39,.35],[.37,-.10],[0,-.42],[-.37,-.10]]
 panel(badge.map(([i,j])=>[ex+i,2.17+j]),'#c6a188')
 panel(badge.map(([i,j])=>[ex+i*.86,2.17+j*.86]),'#deb764')
 panel([[ex-.34,2.00],[ex+.34,2.37],[ex+.33,2.22],[ex-.34,1.88]],'#345d92')
 if(s>=2.6)a.ellipse((ex+.12)*s,-2.02*s,.08*s,.08*s,tint('#f1ece2'))
 if(s>1.3){
  c.textAlign='center';c.font='bold '+Math.max(3,.414*s)+'px sans-serif';c.fillStyle=tint('#726e64')
  c.fillText('AFK LETOVICE',.817*L,-3.69*s,.245*L)
 }
}
