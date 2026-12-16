// Derive the playing-field frame in local metres, never in screen pixels.
// Minimum-area enclosing rectangle: stable for rotated and subdivided rings.
export function pitchFrame(ring){
 const pts=ring.filter((p,i)=>!i||Math.hypot(p[0]-ring[i-1][0],p[1]-ring[i-1][1])>1e-6)
 if(pts.length<3)return null
 let best=null
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)
  if(d<1e-6)continue
  let ux=dx/d,uy=dy/d
  if(ux<0||Math.abs(ux)<1e-9&&uy<0){ux=-ux;uy=-uy}
  const vx=-uy,vy=ux
  let minU=Infinity,maxU=-Infinity,minV=Infinity,maxV=-Infinity
  for(const [x,y] of pts){
   const u=x*ux+y*uy,v=x*vx+y*vy
   minU=Math.min(minU,u);maxU=Math.max(maxU,u);minV=Math.min(minV,v);maxV=Math.max(maxV,v)
  }
  const U=maxU-minU,V=maxV-minV,area=U*V
  if(!best||area<best.area-1e-7){
   const cu=(minU+maxU)/2,cv=(minV+maxV)/2
   const center=[cu*ux+cv*vx,cu*uy+cv*vy]
   // The long axis is longitudinal; the halfway line spans the short axis.
   best={area,center,length:Math.max(U,V),width:Math.min(U,V),axis:U>=V?[ux,uy]:[vx,vy]}
  }
 }
 if(!best||best.width<.1)return null
 const {center,axis:[ux,uy],length,width}=best
 const at=(u,v)=>[center[0]+u*ux-v*uy,center[1]+u*uy+v*ux]
 return {center,length,width,at}
}
export function pitchMarkings(kind,ring){
 // An athletics track is not a playing field. Its mapped boundary is enough.
 if(!['football','pitch','tennis'].includes(kind))return null
 const f=pitchFrame(ring)
 if(!f)return null
 const {at,width,length}=f
 const halfway=[at(0,-width/2),at(0,width/2)]
 const radius=Math.min(9.15,width*.19,length*.19)
 const circle=kind==='football'?Array.from({length:49},(_,i)=>{
  const t=2*Math.PI*i/48;return at(radius*Math.cos(t),radius*Math.sin(t))
 }):null
 return {...f,halfway,circle}
}
