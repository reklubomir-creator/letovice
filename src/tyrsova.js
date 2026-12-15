import {mix} from './palette.js'

// Coordinates are metres east and south of midfield along the surveyed edges.
// Nominal 105 x 68 playing area within the larger mapped green.
export function fieldAxes(ring){
 const [nw,ne,sw,se]=[...ring].sort((a,b)=>a[1]-b[1]).reduce((rows,p,i)=>{
  rows[i>>1].push(p);return rows
 },[[],[]]).flatMap(row=>row.sort((a,b)=>a[0]-b[0]))
 const x=(nw[0]+ne[0]+sw[0]+se[0])/4,y=(nw[1]+ne[1]+sw[1]+se[1])/4
 const dx=sw[0]+se[0]-nw[0]-ne[0],dy=sw[1]+se[1]-nw[1]-ne[1],L=Math.hypot(dx,dy)
 return (u,v)=>[x+(dy*u+dx*v)/L,y+(-dx*u+dy*v)/L]
}
export function drawTyrsova(a,z){
 const {point,line,poly,s,P,add,cam}=a,at=fieldAxes(z.rings[0])
 const p=(u,v,h=0)=>point(...at(u,v),h)
 const patch=(u,v,w,d,color,h=0)=>poly([p(u,v,h),p(u+w,v,h),p(u+w,v+d,h),p(u,v+d,h)],color)
 const chalk='#f6faf1',paint=mix('#667a89',P.snow,.72),mark=pts=>line(pts.map(([u,v])=>p(u,v)),paint,Math.max(.55,s*.13))
 const turf=mix('#748b85',P.snow,.94)
 patch(-39,-58,78,116,mix('#867c76',P.snow,.86))
 patch(-36,-55,72,110,turf)
 if(s<.42)return
 const circle=(u,v,r,start=0,end=2*Math.PI)=>mark(Array.from({length:41},(_,i)=>{
  const t=start+(end-start)*i/40;return [u+r*Math.cos(t),v+r*Math.sin(t)]
 }))
 mark([[-34,-52.5],[34,-52.5],[34,52.5],[-34,52.5],[-34,-52.5]])
 mark([[-34,0],[34,0]])
 circle(0,0,9.15)
 patch(-.18,-.18,.36,.36,paint)
 for(const dir of [-1,1]){
  const end=dir*52.5
  for(const [w,d] of [[20.16,16.5],[9.16,5.5]])mark([[-w,end],[-w,end-dir*d],[w,end-dir*d],[w,end]])
  patch(-.18,dir*41.5-.18,.36,.36,paint)
  const angle=Math.acos(5.5/9.15)
  circle(0,dir*41.5,9.15,-dir*Math.PI/2-angle,-dir*Math.PI/2+angle)
  const base=cam.height(...at(0,end)),g=(u,v,h)=>point(...at(u,end+dir*v),h,base)
  add(p(0,end)[1],()=>{
   const net='#e7edf4a0',frame=Math.max(.85,.15*s)
   for(const k of [-3.66,3.66]){
    line([g(k,0,0),g(k,2,0),g(k,1,2.44),g(k,0,2.44)],net,frame*.7)
    line([g(k,0,0),g(k,0,2.44)],chalk,frame)
   }
   if(s>1.3){
    for(let i=0;i<=12;i++){
     const x=-3.66+i*.61
     line([g(x,2,0),g(x,1,2.44),g(x,0,2.44)],net,.07*s)
    }
    for(let i=0;i<=5;i++)line([-3.66,3.66].map(x=>g(x,2-i/5,2.44*i/5)),net,.07*s)
   }
   line([g(-3.66,0,2.44),g(3.66,0,2.44)],chalk,frame)
  })
 }
 // Stand next to the tracks, two smaller team shelters on the east.
 function shelter(u,v,len,w,h,side){
  const lo=v-len/2,hi=v+len/2
  add(p(u,v)[1],()=>{
   for(let j=0;j<3;j++)patch(u+j*w/3,lo,w/3,len,j%2?'#657787':'#4b5964',.25+(side>0?2-j:j)*.32)
   for(let j=0;j<=Math.ceil(len/6);j++){
    const y=lo+len*j/Math.ceil(len/6),x=side>0?u:u+w
    line([p(x,y),p(x,y,h),p(x+side*w,y,h-.28)],'#495563',s*.18)
   }
   poly([p(u,lo,h),p(u+w,lo,h-.28*side),p(u+w,hi,h-.28*side),p(u,hi,h)],mix('#77818b',P.snow,.84),P.ink,.14*s)
  })
 }
 shelter(-42,0,39,4.7,3.9,1)
 for(const v of [-6,6])shelter(35.6,v,6.6,1.9,2.4,-1)
}
