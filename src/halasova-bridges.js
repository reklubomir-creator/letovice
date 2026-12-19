import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// July 2026 Street View + ČÚZK: a concrete road deck with blue pickets,
// beside an independent narrow footbridge. Distances are model metres.
export const halasovaRoad={id:360005753,p:[-326.25,455.86],q:[-306.35,449.93],half:3.74,road:3.20,depth:.70,post:1.04,picket:.195,metal:'#3d73a3'}
export const halasovaFoot={id:299638906,p:[-331.2,439.2],q:[-310.9,435.7],half:.92,road:0,depth:.31,post:.98,picket:.265,metal:'#59645a'}
export const halasovaSpans=[halasovaRoad,halasovaFoot]
export const halasovaBankTrees=[
 [-321.30,445.09,7,false],[-312.5,442.1,5.9,false],[-319.9,462.5,7.2,false],[-327.2,430.2,6.1,false]
]
export function halasovaPoint(g,u,v=0){
 const dx=g.q[0]-g.p[0],dy=g.q[1]-g.p[1],L=Math.hypot(dx,dy)
 return [g.p[0]+u*dx-dy/L*v,g.p[1]+u*dy+dx/L*v]
}
// The DTM is the river bed, not a road survey. Use the existing tarmac
// on the two banks to set the deck grade and ease back before the rail crossing.
const roadRun=Math.hypot(halasovaRoad.q[0]-halasovaRoad.p[0],halasovaRoad.q[1]-halasovaRoad.p[1])
const ramp=3.35/roadRun
const roadBanks=new WeakMap()
function roadDeckLevel(height,u){
 if(!roadBanks.has(height))roadBanks.set(height,[-ramp,1+ramp].map(t=>height(...halasovaPoint(halasovaRoad,t))))
 const [a,b]=roadBanks.get(height)
 return a+(b-a)*Math.max(0,Math.min(1,u))+.04
}
export function halasovaRoadLevel(height,x,y){
 const g=halasovaRoad,dx=(g.q[0]-g.p[0])/roadRun,dy=(g.q[1]-g.p[1])/roadRun
 const X=x-g.p[0],Y=y-g.p[1],u=(X*dx+Y*dy)/roadRun
 if(u<=-ramp||u>=1+ramp||Math.abs(-X*dy+Y*dx)>g.half+.14)return null
 const t=Math.max(0,Math.min(1,1+Math.min(u,1-u)/ramp)),f=t*t*(3-2*t)
 const h=roadDeckLevel(height,u)
 return f===1?h:height(x,y)*(1-f)+h*f
}
export function drawHalasovaBridges(a,lines){
 const {s,P,point,visible,cam,poly,line}=a
 if(s<.47||!visible(...point(-318,446),34*s))return
 for(const g of halasovaSpans){
  if(!lines.some(l=>l.id===g.id))continue
  const road=g===halasovaRoad,top=road?.036:.008,h0=cam.height(...g.p),h1=cam.height(...g.q)
  const p=(u,v,z=0)=>{const B=road?roadDeckLevel(cam.height,u):h0+(h1-h0)*u;return [...point(...halasovaPoint(g,u,v),z,B),((B-329)*RELIEF+z*UP)*s]}
  const stone=mix('#9da4a5',P.shadow,.16+a.t*.38),edge=mix(stone,P.dark,.34),paint=mix(g.metal,P.shadow,.14+a.t*.28)
  const walkway=mix(road?'#bdbbb2':'#918d83',P.snow,road?.42:.28)
  const steel=[]
  const face=(u,v,w,z,h)=>[p(u,w,z),p(v,w,z),p(v,w,h),p(u,w,h)]
  const deck=(u,v,w,k,h)=>[p(u,w,h),p(v,w,h),p(v,k,h),p(u,k,h)]
  const sides=[-g.half,g.half].sort((a,b)=>p(.5,a)[1]-p(.5,b)[1])
  for(const w of sides){
   const f=face(0,1,w,-g.depth,top)
   poly(f,stone,edge,.095*s);steel.push(f)
   for(const [a,b] of [[-.015,.057],[.943,1.015]]){
    const support=face(a,b,w,-g.depth-.58,-.06)
    poly(support,stone,edge,.065*s);steel.push(support)
   }
  }
  if(road){
   // Cover the full rectangular deck between the kerbs; leaving the
   // generic stroke exposed produces triangular gaps below the railings.
   poly(deck(-.012,1.012,-g.road-.04,g.road+.04,.003),P.road)
   for(const u of [.019,.981])line([p(u,-g.road,.007),p(u,g.road,.007)],mix(P.road,P.edge,.34),.060*s)
   for(const w of [-g.half,g.half]){
    const kerb=Math.sign(w)*g.road
    poly(deck(0,1,kerb,w,top+.035),walkway)
    poly(face(0,1,kerb,0,top+.022),edge)
    line([p(0,kerb,top+.041),p(1,kerb,top+.041)],walkway,.090*s)
   }
  }else poly(deck(-.015,1.015,-g.half,g.half,top),walkway,edge,.10*s)
  if(s>.72){
   for(const w of sides){
    const start=.012,end=.988
    const L=Math.hypot(g.q[0]-g.p[0],g.q[1]-g.p[1]),n=Math.max(2,Math.round((end-start)*L/g.picket))
    for(const z of [.118,g.post]){
     line([p(start,w,z),p(end,w,z)],paint,.080*s)
     steel.push(face(start,end,w,z-.03,z+.03))
    }
    for(let i=0;i<=n;i++){
     if(s<1.6&&i%3)continue
     const u=start+(end-start)*i/n,post=i%12===0
     line([p(u,w,post?.03:.12),p(u,w,g.post)],paint,(post?.095:.041)*s)
     steel.push(face(u-.018/L,u+.018/L,w,.12,g.post))
    }
   }
  }
  const pick=deck(0,1,-g.half,g.half,top+.01)
  if(road)steel.push(deck(0,1,-g.road,g.road,.003))
  if(s>=1.15){
   ;(a.staticDepthFaces??=[]).push(...steel)
   ;(a.surfacePicks??=[]).push({id:g.id,faces:[pick]})
  }
  a.hits.push([g.id,pick,Math.max(...pick.map(q=>q[1]))])
 }
}
