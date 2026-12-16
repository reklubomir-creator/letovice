import {along,clamp} from './geo.js'
import {railElevation,stationBlend} from './bridge.js'

// Average the centreline by travelled distance, not OSM vertex number.
// The original chainage remains the distance used by timetable stop marks.
export function alignment(raw,height){
 const pts=[],d=[],grades=[]
 const count=Math.ceil(raw.len/2)
 for(let i=0;i<=count;i++){
  const at=i/count*raw.len

  let x=0,y=0,z=0
  const step=Math.min(3,at/4,(raw.len-at)/4)
  for(let j=-4;j<=4;j++){
   const [u,v]=along(raw,at+j*step)
   x+=u;y+=v;z+=height(u,v)
  }
  x/=9;y/=9
  const [u,v]=along(raw,at),keep=stationBlend(u,v)
  x=x*(1-keep)+u*keep;y=y*(1-keep)+v*keep
  pts.push([x,y]);grades.push(railElevation(x,y,height,z/9));d.push(at)
 }
 return {pts,d,grades,len:raw.len}
}
export function sampleRail(track,at){
 const t=at/track.len*(track.pts.length-1)
 const i=clamp(Math.floor(t),0,track.pts.length-2),f=t-i
 const mix=(a,b)=>a+(b-a)*f
 const a=track.pts[i],b=track.pts[i+1]
 return [mix(a[0],b[0]),mix(a[1],b[1]),mix(track.grades[i],track.grades[i+1])]
}
// Both rails, sleepers, ballast and depth use one centreline elevation.
// The transverse offset is horizontal, not another terrain height query.
export function railPoint(line,at,side,height){
 if(line.profile?.length>1){
  const t=clamp(at/line.len,0,1)*(line.profile.length-1)
  const i=Math.min(line.profile.length-2,Math.floor(t)),f=t-i
  const A=line.profile[i],B=line.profile[i+1],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1
  return [A[0]+dx*f-dy/L*side,A[1]+dy*f+dx/L*side,A[2]+(B[2]-A[2])*f]
 }
 const [x,y,dx,dy]=along(line,at)
 return [x-dy*side,y+dx*side,railElevation(x,y,height)]
}
// A rigid coach rests on two bogies. Its ends extrapolate the chord, including
// the gradient, and follow the adjacent coach through a flexible connection.
export function coach(track,at){
 const A=sampleRail(track,at-6.6),B=sampleRail(track,at+6.6)
 const length=Math.hypot(B[0]-A[0],B[1]-A[1])||1
 const dx=(B[0]-A[0])/length,dy=(B[1]-A[1])/length
 const slope=(B[2]-A[2])/length
 const point=(u,v=0,h=0)=>[(A[0]+B[0])/2+dx*u-dy*v,(A[1]+B[1])/2+dy*u+dx*v,(A[2]+B[2])/2+u*slope+h]
 return {point,dx,dy}
}
// Keep each original bridge and layer, snapping only the rendered geometry
// of main-line ways to the continuous alignment used by the vehicles.
export function fitRails(lines,tracks){
 const nearest=(t,[x,y])=>{
  let best=Infinity,at=0
  for(let i=1;i<t.pts.length;i++){
   const [u,v]=t.pts[i-1],dx=t.pts[i][0]-u,dy=t.pts[i][1]-v
   if(Math.abs(x-u)>6||Math.abs(y-v)>6)continue
   const f=clamp(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1),0,1)
   const gap=(x-u-dx*f)**2+(y-v-dy*f)**2
   if(gap<best){best=gap;at=t.d[i-1]+f*(t.d[i]-t.d[i-1])}
  }
  return {best,at}
 }
 for(const l of lines){
  if(!l.main)continue
  for(const t of tracks){
   const a=nearest(t,l.pts[0]),b=nearest(t,l.pts.at(-1))
   if(Math.max(a.best,b.best)>1||Math.abs(Math.abs(b.at-a.at)-l.len)>2)continue
   const n=Math.max(1,Math.ceil(l.len/2))
   l.profile=Array.from({length:n+1},(_,j)=>sampleRail(t,a.at+(b.at-a.at)*j/n))
   break
  }
 }
}
