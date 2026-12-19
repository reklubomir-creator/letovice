import {pointIn,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// North-facing shop, on the part of the frontage adjoining 216/7.
export const square215={id:113988516,front:0,door:.22,span:[.045,.465],projection:2.55,high:3.72,low:2.81}

export function square215Awning(ring){
 const {front,span,projection,high,low}=square215
 const p=ring[front],q=ring[(front+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1],len=Math.hypot(dx,dy)
 const nx=-dy/len,ny=dx/len
 const sign=pointIn([q[0]+dx*.5+nx*.2,q[1]+dy*.5+ny*.2],ring)?-1:1
 const v=(t,d,z)=>[q[0]+dx*t+nx*sign*d,q[1]+dy*t+ny*sign*d,z]
 const [l,r]=span
 const A=v(l,.025,high),B=v(r,.025,high),C=v(r,projection,low),D=v(l,projection,low)
 const c=v(r,projection,low-.19),d=v(l,projection,low-.19)
 return {cloth:[A,B,C,D],valance:[D,C,c,d],ends:[[A,D,d],[B,C,c]]}
}

export function drawSquare215Awning(a,b){
 if(a.s<.9)return
 const {s,P,t,point,zbuf}=a,{base}=b
 const zh=(base-329)*RELIEF*s
 const coat=mix('#2d6765',P.shadow,.28*t),snow=mix(coat,P.snow,.66)
 const {cloth,valance,ends}=square215Awning(b.rings[0])
 const draw=[]
 const add=(pts,color,edge)=>{
  const ps=pts.map(([x,y,z])=>[...point(x,y,z,base),zh+z*s*UP]),key=zbuf?.face(b.id,ps)
  draw.push(()=>a.paint(key,()=>a.poly(ps,color,edge,.045*s)))
 }
 add(cloth,snow,coat)
 for(const end of ends)add(end,mix(coat,P.shadow,.32),coat)
 add(valance,coat,mix(coat,P.shadow,.35))
 return ()=>draw.forEach(f=>f())
}

export function drawSquare215Facade(a,{j,L,h,shade}){
 const {s,c,box,poly,P}=a,tone=color=>mix(color,P.shadow,shade)
 const plaster=tone('#e3c476'),trim=tone('#f2e7d4'),blue=tone('#315064'),wood=tone('#604d41')
 box(0,-h,L,h,plaster)
 box(0,-.35*s,L,.35*s,tone('#8a7c6f'))
 box(0,-h,L,.21*s,tone('#b09764'))
 if(j!==square215.front)return
 function pane(x,z,w,d,frame,bars=2){
  x*=L;z*=-s;w*=s;d*=s
  box(x-w/2-.12*s,z-.10*s,w+.24*s,d+.20*s,frame)
  box(x-w/2,z,w,d,blue)
  for(let i=1;i<bars;i++)box(x-w/2+i*w/bars-.047*s,z,.094*s,d,frame)
  box(x-w/2,z+d*.33,w,.083*s,frame)
 }
 for(const t of [.17,.44,.69])pane(t,4.80,1.52,1.31,trim)
 pane(.105,2.39,1.72,1.82,wood)
 pane(square215.door,2.41,1.26,2.36,wood)
 pane(.348,2.39,3.05,1.82,wood,3)
 const x=L*.77,r=1.30*s,y=-1.52*s
 const arch=(radius,shoulder)=>[[x-radius,0],...Array.from({length:13},(_,i)=>[x-radius*Math.cos(i*Math.PI/12),shoulder-radius*Math.sin(i*Math.PI/12)]),[x+radius,0]]
 poly(arch(r+.17*s,y),trim)
 poly(arch(r,y),wood)
 box(x-.036*s,y-r*.96,.072*s,-y+r*.96,tone('#8e755f'))
 box(L*.067,-3.22*s,L*.365,.50*s,tone('#255276'))
 if(s>1.3){c.fillStyle=tone('#ffeca8');c.textAlign='center';c.font='bold '+s*.365+'px sans-serif';c.fillText('TRAFIKA',L*.249,-2.84*s,L*.33)}
}
