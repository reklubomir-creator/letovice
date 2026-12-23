import {mix} from './palette.js'
// Orthophoto ČÚZK, with ground-level checks (Street View, 08/2026).
// The turning apron is a contiguous surfaced area, not a fictional road loop.
export const pozaruTurningRing=[[-216,-210],[-210,-208],[-205,-207],[-200,-207],[-197,-206],[-198,-202],[-199,-197],[-201,-192],[-205,-190],[-208,-197],[-212,-201],[-216,-204]]
// Surveyed wide junction envelope; the carriageway's routes are unchanged.
export const pleseJunctionRing=[[-154,358],[-144,362],[-132,371],[-123,378],[-116,380.5],[-109,381],[-102,379.5],[-95,374],[-86,366],[-78,357],[-68,350],[-66,354],[-78,366],[-84,375],[-93,387],[-102,400],[-106,410],[-108,417],[-109,420],[-110.5,418],[-111.5,414],[-113.5,410],[-116,403],[-119,395],[-128,387],[-139,376],[-149,367]]
export const pleseGore=[[-116,391],[-95,383],[-104,399.8]]
const interpolate=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export const centerUnderpass={id:-1709801,k:'cycleway',width:3.0,pts:[[179.6,-9.4],[200.6,-11.8]]}
// The underground span is not a pedestrian conflict with traffic at grade.
export function centerUnderpassInterior([x,y]) {
 const [a,b]=centerUnderpass.pts,t=(x-a[0])/(b[0]-a[0])
 return x>180.65&&x<199.65&&Math.abs(y-interpolate(a,b,t)[1])<1.53
}
// The western ramp follows OSM 259130853 and the eastern ramp follows
// 259130857. The railing and solid mesh/panel were checked in August 2026
// Street View; the ČÚZK terrain gives the deck/approach relief. The passage
// floor depth (327.3 m) is a modelling estimate, not a surveyed clearance.
const portalFloor=327.3
export const centerUnderpassRamps=[
 // West parapet visibly sweeps around the outside of the roundabout and
 // continues south alongside the outer highway shoulder.
 {axis:[[159,-9.54],[179.6,-9.4],[180.65,-9.5]],rail:[[179.15,-13.1],[182,-5.7]],
  railPath:[[164.5,-21.5],[169.2,-20.7],[173.8,-18.4],[176.9,-15.5],[179.15,-13.1],[180.575,-9.4],[182,-5.7],[182.4,-3.9]]},
 // On the east the parapet bends along the bank towards Bártova.
 {axis:[[212.5,-32.1],[202.8,-12.2],[200.6,-11.8],[199.65,-11.7]],rail:[[200.3,-16.2],[199.2,-7.3]],
  railPath:[[208.2,-30.7],[205.4,-25.5],[202.8,-21],[200.9,-18.2],[200.3,-16.2],[199.75,-11.75],[199.2,-7.3],[200.1,-5.6]]}
]
function rampSamples(r){
 const A=r.axis,pts=[]
 let d=0
 for(let j=1;j<A.length;j++){
  const L=Math.hypot(A[j][0]-A[j-1][0],A[j][1]-A[j-1][1]),n=Math.max(1,Math.ceil(L/1.2))
  for(let i=0;i<n;i++)pts.push({p:interpolate(A[j-1],A[j],i/n),d:d+i*L/n})
  d+=L
 }
 pts.push({p:A.at(-1),d})
 return pts.map((e,i)=>{
  const P=pts[Math.max(0,i-1)].p,Q=pts[Math.min(pts.length-1,i+1)].p,dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)
  return {...e,n:[-dy/L,dx/L],t:e.d/d}
 })
}
const centerRamps=centerUnderpassRamps.map(r=>({...r,samples:rampSamples(r)}))
const rampLevel=(r,s,height)=>Math.min(height(...s.p),height(...r.samples[0].p)*(1-s.t)+portalFloor*s.t)
export function centerUnderpassRampHeight(p,height){
 if(p[0]<157||p[0]>215||p[1]<-35||p[1]>-6)return null
 for(const r of centerRamps){
  for(let i=1;i<r.samples.length;i++){
   const A=r.samples[i-1],B=r.samples[i],dx=B.p[0]-A.p[0],dy=B.p[1]-A.p[1],d=dx*dx+dy*dy
   const t=Math.max(0,Math.min(1,((p[0]-A.p[0])*dx+(p[1]-A.p[1])*dy)/d)),q=interpolate(A.p,B.p,t)
   if(Math.hypot(p[0]-q[0],p[1]-q[1])<=1.55)
    return rampLevel(r,{p:q,t:A.t+(B.t-A.t)*t},height)
  }
 }
 return null
}
// Surveyed railing spans a wider concrete headwall than the 3m ramp.
 // Use its actual transverse plane for both the lintel and the dark mouth:
 // this keeps the railing mechanically supported when viewed across the road.
export function centerUnderpassHeadwall(r){
 const A=r.rail[0],B=r.rail[1],M=r.axis.at(-1),Q=r.axis.at(-2)
 const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
 const ux=(Q[0]-M[0]),uy=(Q[1]-M[1]),U=Math.hypot(ux,uy)
 const mid=((M[0]-A[0])*dx+(M[1]-A[1])*dy)/(L*L)
 const outward=[ux/U,uy/U],at=(t,d=0)=>{const p=interpolate(A,B,t);return [p[0]+outward[0]*d,p[1]+outward[1]*d]}
 return {at,mid,L,front:.23,back:-.42,opening:1.28,jamb:1.66}
}
// Join a surveyed verge to the real mapped carriageway, not a fictional
// asphalt polygon. Each strip shares its outside edge with the railing and
// extends to the actual roadway axis, whose regular renderer finishes it.
// Smooth the surveyed control polyline without shifting its endpoints.
 // Consecutive collinear points around the mouth keep the portal plane exact.
export function centerUnderpassRailPath(r){
 let pts=r.railPath
 for(let k=0;k<2;k++)pts=[pts[0],...pts.slice(1).flatMap((b,i)=>[interpolate(pts[i],b,.22),interpolate(pts[i],b,.78)]),pts.at(-1)]
 return pts
}
export function centerUnderpassShoulder(r,roads){
 const out=[]
 for(const p of centerUnderpassRailPath(r)){
  let q=null,best=Infinity
  for(const l of roads)for(let i=1;i<l.pts.length;i++){
   const A=l.pts[i-1],B=l.pts[i],dx=B[0]-A[0],dy=B[1]-A[1],d=dx*dx+dy*dy
   if(d<1e-8)continue
   const t=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/d)),v=interpolate(A,B,t)
   const gap=Math.hypot(p[0]-v[0],p[1]-v[1])
   if(gap<best){q=v;best=gap}
  }
  if(!q||best>12)continue
  out.push({outer:p,inner:q})
 }
 return out
}
function paintCenterUnderpass(a,roads){
 const {point,s,P,poly,line,cam}=a
 const depth=p=>-cam.S*p[0]+cam.C*p[1]
 const offset=(v,n)=>[v.p[0]+v.n[0]*n,v.p[1]+v.n[1]*n]
 // The mouth of either ramp is part of the continuous raised road bank.
 // Use the body of the real road to occlude the below-grade excavation.
 for(const r of [...centerRamps].sort((a,b)=>depth(a.axis.at(-1))-depth(b.axis.at(-1)))){
  const pts=r.samples,first=pts[0],last=pts.at(-1),near=depth(first.p)>depth(last.p)
  const base=(v,n)=>point(...offset(v,n),0,rampLevel(r,v,cam.height))
  const top=(v,n)=>point(...offset(v,n),.025)
  const curb=mix('#9da4a2',P.snow,.42),floor=mix('#808587',P.pave,.25)
  // Paint the whole cut floor, then the earth-supported concrete sidewalls.
  // The cut follows the existing footway and is never a separate platform.
  for(let i=1;i<pts.length;i++){
   const A=pts[i-1],B=pts[i],tone=mix(P.pave,floor,Math.min(1,B.t*2.7))
   poly([top(A,-1.7),top(A,1.7),top(B,1.7),top(B,-1.7)],tone)
   poly([base(A,-1.35),base(A,1.35),base(B,1.35),base(B,-1.35)],tone)
  }
  const sides=[-1,1].sort((n,m)=>depth(offset(last,1.65*n))-depth(offset(last,1.65*m)))
  for(const n of sides){
   const tone=n===sides[0]?'#b4b8b4':'#848b8e'
   for(let i=1;i<pts.length;i++){
    const A=pts[i-1],B=pts[i]
    poly([top(A,n*1.65),top(B,n*1.65),base(B,n*1.35),base(A,n*1.35)],tone)
    line([top(A,n*1.65),top(B,n*1.65)],curb,Math.max(.7,.19*s))
   }
  }
  // The road-side ground cap is a full grassy verge resting over the
  // tunnel, not a lintel drawn in isolation. Its true inner edge disappears
  // beneath the existing road pavement and its outer edge carries the rail.
  const shoulder=centerUnderpassShoulder(r,roads)
  const bank=mix(P.park,P.snow,.12)
  for(let i=1;i<shoulder.length;i++){
   const A=shoulder[i-1],B=shoulder[i]
   poly([point(...A.outer),point(...A.inner),point(...B.inner),point(...B.outer)],bank)
  }
  // Opening under the bank at the exact intersection with the ramp.
  const g=centerUnderpassHeadwall(r),at=(t,z,d=0)=>point(...g.at(t,d),z)
  const p=(n,z,d=g.front)=>at(g.mid+n/g.L,z,d)
  const low=n=>point(...g.at(g.mid+n/g.L,g.front),0,portalFloor)
  if(near){
   const j=g.jamb,opening=g.opening
   const railNormal=g.at(1).map((v,i)=>v-g.at(0)[i])
   const sign=last.n[0]*railNormal[0]+last.n[1]*railNormal[1]>=0?1:-1
   poly([base(last,-1.35),base(last,1.35),low(sign*opening),low(-sign*opening)],floor)
   // Concrete abutment meets grade outside the opening and the lowered
   // approach floor at the jambs. No unsupported wall runs over the grass.
   poly([p(-j-.47,0),p(j+.47,0),p(j+.47,-.25),low(j),low(-j),p(-j-.47,-.25)],'#8b9494')
   poly([p(-opening,-.3),p(opening,-.3),low(opening),low(-opening)],'#202832')
   // The top of the bridge shoulder and the dark doorway share an edge.
   line([p(-j-.47,.04),p(j+.47,.04)],'#c4cbc6',.18*s)
  }
  // Street View shows a low hedge above the southern wall of the western
  // approach. A snowy planted strip anchors that bank; it stops short of
  // the entrance and never fills the pedestrian corridor.
  if(r.axis[0][0]<180){
   const hedge=[[156.5,-6.9],[160,-6.75],[169,-6.7],[174.3,-6.6],[176,-6.8]]
   for(let i=1;i<hedge.length;i++){
    const A=hedge[i-1],B=hedge[i]
    const b=(p,n,z)=>point(p[0],p[1]+n,z)
    poly([b(A,-.5,0),b(B,-.5,0),b(B,.5,0),b(A,.5,0)],mix(P.leaf,P.snow,.62))
    poly([b(A,-.35,.35),b(B,-.35,.35),b(B,.35,.35),b(A,.35,.35)],mix(P.leaf,P.snow,.76))
   }
  }
  // Continuous blue roadside parapet following the curved ČÚZK trace.
  // Slight grey infill corresponds to the observed solid grey panels.
  // Every post is seated on the outside edge of the continuous verge.
  const railPath=centerUnderpassRailPath(r)
  for(let i=1;i<railPath.length;i++){
   const A=railPath[i-1],B=railPath[i],L=Math.hypot(B[0]-A[0],B[1]-A[1])
   const v=(t,z)=>point(...interpolate(A,B,t),z)
   const n=Math.max(2,Math.ceil(L/.32))
   poly([v(0,.1),v(1,.1),v(1,.83),v(0,.83)],'#9ea7a9')
   line([v(0,0),v(1,0)],'#afb7b4',.17*s)
   line([v(0,.12),v(1,.12)],'#365d99',.12*s)
   line([v(0,.92),v(1,.92)],'#31568e',.17*s)
   for(let j=0;j<=n;j++)line([v(j/n,.07),v(j/n,.92)],'#385c95',(j===0||j===n?.12:.055)*s)
  }
 }
}
export function paintCenterRoadFixes(a,stage,roads=[]){
 const {point,s,P,poly,line,bounds}=a,pr=r=>r.map(([x,y])=>point(x,y))
 const inside=([x,y,X,Y])=>bounds[2]>=x&&bounds[0]<=X&&bounds[3]>=y&&bounds[1]<=Y
 const soften=r=>r.flatMap((p,i)=>{const prev=r[(i+r.length-1)%r.length],next=r[(i+1)%r.length];return [interpolate(p,prev,.23),interpolate(p,next,.23)]})
 if(stage==='surfaces'){
  if(inside([-220,-214,-190,-187]))poly(pr(soften(soften(pozaruTurningRing))),P.road)
  if(inside([-156,347,-67,425]))poly(pr(soften(soften(pleseJunctionRing))),P.road)

 }else if(stage==='underpass'){
  if(s>=.9&&inside([155,-34,216,-3]))paintCenterUnderpass(a,roads)
 }else if(stage==='markings'){
  if(s<.9)return
  if(inside([-120,380,-87,411])){
  poly(pr(pleseGore),P.road,P.snow,.20*s)
  for(let i=1;i<13;i++){
   const t=i/13
   line(pr([interpolate(pleseGore[0],pleseGore[1],t),interpolate(pleseGore[0],pleseGore[2],t)]),P.snow,.27*s)
  }
  const minor=[[-114.5,406],[-111.5,408],[-113,412]]
  poly(pr(minor),P.road,P.snow,.15*s)
  for(let i=1;i<4;i++){const t=i/4;line(pr([interpolate(minor[0],minor[1],t),interpolate(minor[0],minor[2],t)]),P.snow,.17*s)}
  }
 }
}
