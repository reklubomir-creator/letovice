import {along,clamp,pointIn} from './geo.js'
const mod=(a,b)=>(a%b+b)%b
const hash=(a,b=0)=>(Math.imul(a|0,73856093)^Math.imul(b|0,19349663))>>>0
const insideZone=(p,z)=>p[0]>=z.b[0]&&p[0]<=z.b[2]&&p[1]>=z.b[1]&&p[1]<=z.b[3]&&pointIn(p,z.rings[0])&&!z.rings.slice(1).some(r=>pointIn(p,r))
// OSM waterways are conventionally digitised downstream. Speeds are artistic,
// not measurements. Distances and phases are independent of camera bearing.
export function flowTracks(l,a,lakes=[]){
 if(l.len<.5||a.s<.36)return []
 const {s,point,visible}=a,tracks=[]
 const spacing=l.k==='river'?Math.max(7,13/s):Math.max(10,18/s)
 const speed=l.k==='river'?.86:l.k==='stream'?.65:.38
 const lanes=l.k==='river'&&s>1?[-.23,.20]:[0]
 for(const lane of lanes){
  let run=[]
  const flush=()=>{if(run.length>1)tracks.push({pts:run,spacing,speed,seed:hash(l.id,Math.round(lane*100)),width:l.w});run=[]}
  const n=Math.max(1,Math.ceil(l.len/Math.max(1.2,Math.min(4,3/s))))
  for(let i=0;i<=n;i++){
   const d=i*l.len/n,[x,y,dx,dy]=along(l,d)
   // Soften the lateral tangent around bends.
   const before=along(l,Math.max(0,d-.7)),after=along(l,Math.min(l.len,d+.7))
   const tx=after[0]-before[0],ty=after[1]-before[1],L=Math.hypot(tx,ty)||1
   const p=[x-(ty/L||dy)*l.w*lane,y+(tx/L||dx)*l.w*lane]
   const q=point(...p)
   if(!visible(...q,18*s)||lakes.some(z=>insideZone(p,z))){flush();continue}
   run.push([d,...q])
  }
  flush()
 }
 return tracks
}
export function rippleSites(z,a){
 if(a.s<.35)return []
 const [x,y,X,Y]=a.bounds,[u,v,U,V]=z.b
 const loX=Math.max(x,u),loY=Math.max(y,v),hiX=Math.min(X,U),hiY=Math.min(Y,V)
 const spacing=Math.max(6,14/a.s,Math.sqrt(Math.max(0,hiX-loX)*Math.max(0,hiY-loY)/180))
 const step=2**Math.ceil(Math.log2(spacing))
 const result=[]
 for(let i=Math.ceil(loX/step);i*step<=hiX;i++)for(let j=Math.ceil(loY/step);j*step<=hiY;j++){
  const h=hash(i,j),px=(i+.28*((h&255)/255-.5))*step,py=(j+.28*(((h>>>8)&255)/255-.5))*step
  const p=[px,py]
  if(!insideZone(p,z))continue
  const theta=.15+((h>>>16)&255)/255*.8,dx=Math.cos(theta),dy=Math.sin(theta)
  const L=1.1+((h>>>24)&255)/255*1.6
  const A=a.point(px-dx*L,py-dy*L),B=a.point(px+dx*L,py+dy*L)
  if(a.visible(...a.point(px,py),6*a.s))result.push({a:A,b:B,seed:h})
 }
 return result
}
// A conservative baked colour mask is sampled AFTER roads, bridges, trees
// and buildings are painted. It prevents overlaying ripples on their surfaces.
export function waterMask(im,P){
 const {width:w,height:h,data}=im,step=2,W=Math.ceil(w/step),H=Math.ceil(h/step),bits=new Uint8Array(W*H)
 const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]
 const base=rgb(P.water),light=rgb(P.water2),deep=rgb(P.deep)
 const blend=(v,k)=>base.map((x,i)=>x+(v[i]-x)*k)
 const colors=[base,light,deep,blend(light,.68),blend(deep,.59)]
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const k=(Math.min(h-1,j*step+1)*w+Math.min(w-1,i*step+1))*4
  const r=data[k],g=data[k+1],b=data[k+2]
  for(const [R,G,B] of colors)if(Math.abs(r-R)<=5&&Math.abs(g-G)<=5&&Math.abs(b-B)<=5){bits[j*W+i]=1;break}
 }
 return {bits,w:W,h:H,step}
}
export function waterVisible(mask,x,y){
 if(!mask||x<0||y<0)return false
 const i=Math.floor(x/mask.step),j=Math.floor(y/mask.step)
 return i<mask.w&&j<mask.h&&!!mask.bits[j*mask.w+i]
}
export function flowPoint(track,d){
 const p=track.pts
 if(d<p[0][0]||d>p.at(-1)[0])return null
 let lo=0,hi=p.length-1
 while(hi-lo>1){const m=(lo+hi)>>1;if(p[m][0]<=d)lo=m;else hi=m}
 const a=p[lo],b=p[hi],t=(d-a[0])/(b[0]-a[0]||1)
 return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
}
export function flowMarks(track,time){
 const {pts,spacing,speed,seed,width}=track,start=pts[0][0],end=pts.at(-1)[0]
 const phase=mod(time*speed+(seed%1000)/1000*spacing,spacing)
 const length=Math.min(3.2,Math.max(.7,width*.31))
 const marks=[]
 for(let d=Math.ceil((start-phase)/spacing)*spacing+phase;d<=end;d+=spacing){
  if(d-length/2<start||d+length/2>end)continue
  marks.push([flowPoint(track,d-length/2),flowPoint(track,d),flowPoint(track,d+length/2)])
 }
 return marks
}
export function drawWater(M,time){
 const {view:V,c,w,h,z}=M,water=V.water
 if(!water?.mask||z<.35)return
 const {mask,flows,ripples}=water,k=V.k
 const groups=[[],[],[]]
 const accept=(p,group)=>{
  if(p.some(q=>!q||!waterVisible(mask,...q)))return
  // Check intermediate samples so a narrow bridge/bank cannot be crossed.
  for(let i=1;i<p.length;i++){
   const A=p[i-1],B=p[i],n=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/mask.step))
   for(let j=1;j<n;j++)if(!waterVisible(mask,A[0]+(B[0]-A[0])*j/n,A[1]+(B[1]-A[1])*j/n))return
  }
  const screen=p.map(([x,y])=>[V.x+x*k,V.y+y*k])
  if(screen.every(([x,y])=>x<-5||x>w+5||y<-5||y>h+5))return
  groups[group].push(screen)
 }
 let budget=220
 for(const track of flows){
  if(budget<=0)break
  for(const p of flowMarks(track,time)){
   if(budget--<=0)break
   accept(p,track.seed%5===0?1:0)
  }
 }
 for(const r of ripples){
  if(budget--<=0)break
  const f=.5+.5*Math.sin(time*.85+r.seed%1000)
  if(f<.28)continue
  const center=[(r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2]
  const scale=.35+.55*f
  accept([r.a.map((v,i)=>center[i]+(v-center[i])*scale),center,r.b.map((v,i)=>center[i]+(v-center[i])*scale)],2)
 }
 c.save();c.lineCap='round';c.lineJoin='round'
 const night=V.spec.t>.65
 for(let i=0;i<groups.length;i++){
  if(!groups[i].length)continue
  c.beginPath()
  for(const p of groups[i]){c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q)}
  c.strokeStyle=night?(i===1?'#7798cf':'#92b9e8'):(i===1?'#e1f3f8':'#b9e5f3')
  c.globalAlpha=(night?.66:1)*[.43,.57,.27][i]
  c.lineWidth=Math.max(.65,Math.min(1.7,z*(i===2?.095:.12)))
  c.stroke()
 }
 c.restore()
}
