import {pointIn,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Two olive awnings over the market stalls on the east part of the frontage.
// The blue TRAFIKA sign and display are on the uncovered west part.
export const square215={id:113988516,front:0,spans:[[.026,.251],[.257,.489]],projection:2.55,high:3.72,low:2.81}

export function square215Awning(ring){
 const {front,spans,projection,high,low}=square215
 const p=ring[front],q=ring[(front+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1],len=Math.hypot(dx,dy)
 const nx=-dy/len,ny=dx/len
 const sign=pointIn([q[0]+dx*.5+nx*.2,q[1]+dy*.5+ny*.2],ring)?-1:1
 const v=(t,d,z)=>[q[0]+dx*t+nx*sign*d,q[1]+dy*t+ny*sign*d,z]
 return spans.map(([l,r])=>{
  const A=v(l,.025,high),B=v(r,.025,high),C=v(r,projection,low),D=v(l,projection,low)
  const c=v(r,projection,low-.19),d=v(l,projection,low-.19)
  return {cloth:[A,B,C,D],valance:[D,C,c,d],ends:[[A,D,d],[B,C,c]]}
 })
}

export function drawSquare215Awning(a,b){
 if(a.s<.9)return
 const {s,P,t,point,zbuf}=a,{base}=b
 const zh=(base-329)*RELIEF*s
 const coat=mix('#65654a',P.shadow,.28*t),canvas=mix(coat,P.snow,.15)
 const trim=mix('#c5bd98',P.shadow,.29*t)
 const draw=[]
 const add=(pts,color,edge,detail)=>{
  const ps=pts.map(([x,y,z])=>[...point(x,y,z,base),zh+z*s*UP]),key=zbuf?.face(b.id,ps)
  draw.push(()=>a.paint(key,()=>{a.poly(ps,color,edge,.045*s);detail?.(ps)}))
 }
 for(const {cloth,valance,ends} of square215Awning(b.rings[0])){
  add(cloth,canvas,coat,([A,B,C,D])=>{
   const at=(P,Q,t)=>[P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t]
   a.poly([A,B,at(B,C,.16),at(A,D,.16)],trim)
   a.poly([D,C,at(C,B,.038),at(D,A,.038)],trim)
  })
  for(const end of ends)add(end,mix(coat,P.shadow,.32),coat)
  add(valance,coat,mix(coat,P.shadow,.35))
 }
 return ()=>draw.forEach(f=>f())
}
