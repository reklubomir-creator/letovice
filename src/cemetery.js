import {random,pointIn,intersects,clamp} from './geo.js'
import {mix} from './palette.js'

// Local axes follow the northern wall. Positions represent blocks, not a burial register.
const at=(u,v)=>[116.1+.9154*u+.4026*v,-331-.4026*u+.9154*v]
const cache=new WeakMap()
function distance([x,y],[a,b],[c,d]){
 const dx=c-a,dy=d-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(x-a-dx*t,y-b-dy*t)
}
export function cemeteryLayout(data,z){
 if(cache.has(z))return cache.get(z)
 const rng=random(z.id),plots=[],trees=[]
 const edges=data.lines.filter(l=>intersects(l.b,z.b)&&['path','steps','service','footway'].includes(l.k))
  .flatMap(l=>l.pts.slice(1).map((p,i)=>[l.pts[i],p,l.w/2]))
 const inside=p=>pointIn(p,z.rings[0])
 const clear=(p,r)=>inside(p)&&edges.every(([a,b,w])=>distance(p,a,b)>r+w)
 for(const [u,v] of [[11,18],[15,45],[20,78],[13,103],[37,32],[44,85],[61,18],[64,59],[82,87],[87,109],[140,25],[156,18],[160,52],[139,58],[158,102]]){
  const p=at(u,v)
  if(clear(p,1.3))trees.push(p)
 }
 // Wider gaps among the trees on the west, paired rows to the east.
 for(let u=7;u<168;u+=2.66){
  const west=u<71
  for(let row=0;row<25;row++){
   const v=6+Math.floor(row/2)*9.85+(row%2)*4.12+(west?(rng()-.5)*.62:0)
   if(u<24&&v<16||u>130&&v<66&&!(v>46&&v<53)||u>52&&u<100&&v>109)continue
   if(rng()<(west?.22:.055))continue
   const x=u+(west?(rng()-.5)*.36:0),p=at(x,v)
   if(!clear(p,1.85)||trees.some(t=>Math.hypot(t[0]-p[0],t[1]-p[1])<2.8))continue
   const w=.76+rng()*.33,h=1.38+rng()*.36
   const corners=[at(x-w,v-h),at(x+w,v-h),at(x+w,v+h),at(x-w,v+h)]
   if(!corners.every(inside))continue
   plots.push({p,corners,side:row%2?2:0,tone:rng(),candle:rng()<.06})
  }
 }
 for(let u=6;u<167;u+=8)trees.push(at(u,-2.4))
 for(let v=5;v<116;v+=8)trees.push(at(172,v))
 for(let v=13;v<125;v+=9)trees.push(at(-2,v))
 for(let i=0;i<8;i++)trees.push([277+i*6.7,-249-i*3.67])
 for(let i=0;i<5;i++)trees.push([278+i*4.3,-244+i*5.1])
 const layout={plots,trees}
 cache.set(z,layout)
 return layout
}
export function drawCemetery(a,data,z){
 const {point,poly,line,s,P,visible,glow}=a
 if(s<.36)return
 const {plots}=cemeteryLayout(data,z)
 const stone=['#807974','#535e66','#a29785','#85736a','#53565a'].map(c=>mix(c,P.snow,.38))
 for(const {p,corners,side,tone,candle} of plots){
  const [x,y]=point(...p)
  if(!visible(x,y,s*4))continue
  const ps=corners.map(q=>point(...q)),color=stone[Math.floor(tone*stone.length)]
  poly(ps,color,s>1.3?P.shade:null,.11*s)
  if(s<1.12)continue
  const A=ps[side],B=ps[side+1],h=s*(.46+tone*.42)
  const C=[B[0],B[1]-h],D=[A[0],A[1]-h]
  poly([A,B,C,D],P.ink)
  line([C,D],P.snow,.17*s)
  if(s>2&&candle){
   a.ellipse(x,y,s*.15,s*.2,'#b23324')
   glow(x,y-.22*s,.93*s,'#ffb457',.65)
  }
 }
}
