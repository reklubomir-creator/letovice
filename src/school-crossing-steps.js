// Komenského 902/5 — user correction and Google Street View, August 2026.
// From the zebra, the public sidewalk is above the entrance courtyard.
// The frontal and west-oblique Street View images locate the top at the
// north edge of the wide sidewalk. Orthophoto is partly shadowed;
// five treads model the visible short flight, not a measured step count.
import {mix} from './palette.js'
// User identified the rounded white diagonal strip from the crossing eastward.
// It duplicates the paved forecourt visually; keep the mapped pedestrian link
// for routing, but omit its own painted stroke and joining strokes.
export const schoolHiddenWalkStrokes=new Set([708041217])
export const schoolCrossingSteps={
 door:[538.3,309.3],
 low:[539.15,317.05],
 high:[539.45,319.9],
 sidewalk:[539.6,323.3],
 width:10.2,
 lowWidth:9.6,
 treads:5,
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=FstqhPTLrFlMRx1a4vtL9Q&heading=0'
}
const loc=(t,v)=>{
 const {low,high}=schoolCrossingSteps,dx=high[0]-low[0],dy=high[1]-low[1],L=Math.hypot(dx,dy)
 return [low[0]+dx*t-dy/L*v,low[1]+dy*t+dx/L*v]
}
export function schoolStairGeometry(height){
 const {door,sidewalk,width,treads}=schoolCrossingSteps,half=width/2
 // The lidar ground grid blends this narrow change of grade into a ramp.
 // Use the levels of the observed lower and upper paved courts rather than
 // the smoothed elevations at the individual step edges.
 const lower=height(538.58,312.3),upper=height(539.5,321.3)
 const z=t=>lower+(upper-lower)*t
 const p=(t,v,h)=>[...loc(t,v*(schoolCrossingSteps.lowWidth/width+(1-schoolCrossingSteps.lowWidth/width)*t)),h]
 const faces=[],rails=[],cheeks=[]
 for(let i=0;i<treads;i++){
  const t=i/treads,n=(i+1)/treads,h=z(t),next=z(n)
  faces.push({kind:'tread',vertices:[p(t,-half,h),p(t,half,h),p(n,half,h),p(n,-half,h)]})
  faces.push({kind:'riser',vertices:[p(n,-half,h),p(n,half,h),p(n,half,next),p(n,-half,next)]})
 }
 const section=(a,b,c,d,baseA,baseB)=>[
  [...a,baseA],[...b,baseA],[...c,baseB],[...d,baseB]
 ]
 const leftLow=loc(0,schoolCrossingSteps.lowWidth/2),rightLow=loc(0,-schoolCrossingSteps.lowWidth/2),leftHigh=loc(1,half),rightHigh=loc(1,-half)
 const end=(p,w)=>[p[0]+w,p[1]+.093*w]
 const paving=[
  section(end(door,-4.7),end(door,4.7),rightLow,leftLow,height(...door),lower),
  section(leftHigh,rightHigh,end(sidewalk,5.1),end(sidewalk,-5.1),upper,height(...sidewalk)),
 ]
 // A rail on each edge, as seen from the crosswalk. Posts remain clear of
 // the central pedestrian route; there is no invented central handrail.
 for(const side of [-half,half]){
  const outside=side+Math.sign(side)*.32
  // Concrete cheek walls hug the outer edges of the flight and meet the
  // elevated public sidewalk. Seen particularly clearly west of the zebra.
  cheeks.push([
   {kind:'cheek',vertices:[p(0,side,lower),p(1,side,lower),p(1,side,upper+.10),p(0,side,lower+.10)]},
   {kind:'cheek',vertices:[p(0,outside,lower),p(1,outside,lower),p(1,outside,upper+.10),p(0,outside,lower+.10)]},
   {kind:'cap',vertices:[p(0,side,lower+.10),p(1,side,upper+.10),p(1,outside,upper+.10),p(0,outside,lower+.10)]}
  ])
  rails.push([0,.52,1].map(t=>({base:p(t,side+Math.sign(side)*.15,z(t)+.10),top:p(t,side+Math.sign(side)*.15,z(t)+1.02),middle:p(t,side+Math.sign(side)*.15,z(t)+.56)})))
 }
 return {faces,rails,cheeks,paving,lower,upper}
}
export function drawSchoolCrossingSteps(a,data){
 const {s,P,point,visible,poly,line,cam,add}=a
 if(s<.55||!data.buildings.some(b=>b.id===55935891)||!visible(...point(539,316),25*s))return
 const {faces,rails,cheeks,paving}=schoolStairGeometry(cam.height)
 const proj=([x,y,z])=>point(x,y,0,z)
 const pave=mix(P.pave,P.snow,.30),edge=mix(P.stone,P.shade,.25)
 for(const ring of paving)poly(ring.map(proj),pave)
 const access=[[536.5,323.0],[542.6,322.45],[543.45,331.5],[537.4,332.1]]
 poly(access.map(([x,y])=>point(x,y)),pave)
 // The user requested omitting the oversized stylized tactile stripe.
 // Five real level tread faces and vertical risers, sorted for any rotation.
 const ordered=[...faces,...cheeks.flat()].map(f=>({...f,pp:f.vertices.map(proj)})).sort((a,b)=>a.pp.reduce((t,p)=>t+p[1],0)-b.pp.reduce((t,p)=>t+p[1],0))
 for(const f of ordered)poly(f.pp,f.kind==='tread'?mix(P.pave,P.snow,.37):f.kind==='cap'?mix(P.wall,P.snow,.50):f.kind==='cheek'?mix(P.wall,P.shade,.24):edge,mix(P.shade,P.stone,.32),Math.max(.45,.08*s))
 for(const rail of rails){
  const pp=rail.map(({base,top,middle})=>[proj(base),proj(top),proj(middle)])
  add(Math.max(...pp.map(p=>p[0][1])),()=>{
   for(const [base,top] of pp)line([base,top],P.dark,Math.max(.65,.105*s))
   line(pp.map(p=>p[1]),P.dark,Math.max(.7,.14*s))
   line(pp.map(p=>p[2]),P.dark,Math.max(.6,.09*s))
  })
 }
}
