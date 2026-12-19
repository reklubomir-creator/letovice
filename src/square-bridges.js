import {mix} from './palette.js'
import {RELIEF,UP} from './geo.js'
import {squareBridges,squareBridgePoint,squareWestBankRail,squareRoadBridge,squareRoadBridgeLamps,squareBridgeCurtain,squareApproaches,bridgeWalkSeam} from './square-bridge-layout.js'

// Both spans keep their surveyed-map route axes. New faces add visible
// deck thickness, abutments and the individually documented guardrails.
export function drawSquareBridges(a,lines,rails){
 const {s,P,point,cam,poly,line,visible}=a
 for(const g of squareBridges){
  if(!lines.some(l=>l.id===g.id)||!visible(...point(...squareBridgePoint(g,.5)),25*s))continue
  const road=g.kind==='road',w=g.half,h0=cam.height(...g.p),h1=cam.height(...g.q)
  const length=Math.hypot(g.q[0]-g.p[0],g.q[1]-g.p[1])
  const p=(u,v,h=0)=>{const B=h0+(h1-h0)*u;return [...point(...squareBridgePoint(g,u,v),h,B),((B-329)*RELIEF+h*UP)*s]}
  const surface=(a,b,c,d,z)=>[p(a,c,z),p(b,c,z),p(b,d,z),p(a,d,z)]
  const face=(u,v,d,l,h)=>[p(u,d,l),p(v,d,l),p(v,d,h),p(u,d,h)]
  const stone=mix('#b6b5ad',P.shade,.24+.26*a.t)
  const gray=mix('#7a858c',P.shade,.23+.24*a.t)
  const top=mix(road?'#d9d4c8':'#a9acad',P.snow,.40)
  const steel=mix(road?'#33424a':'#3e3a37',P.shadow,.16+.16*a.t)
  const noteBridgeDepth=q=>{if(road&&s>=1.15)(a.roadBridgeOccluders??=[]).push(q)}
  if(!rails){
   const sides=[-w,w].sort((a,b)=>p(.5,a)[1]-p(.5,b)[1])
   for(const v of sides){
    const deck=face(0,1,v,road?-.70:-.33,-.03)
    poly(deck,road?stone:gray,gray,.075*s)
    noteBridgeDepth(deck)
    line([p(.03,v,road?-.62:-.28),p(.97,v,road?-.62:-.28)],gray,.11*s)
    for(const [lo,hi] of [[-.085,.085],[.915,1.065]])poly(face(lo,hi,v,road?-1.27:-.80,-.04),stone,gray,.055*s)
   }
   noteBridgeDepth(surface(0,1,-w,w,.02))
   for(const [lo,hi] of (road?[[-w,-g.road],[g.road,w]]:[[-w,w]]))poly(surface(0,1,lo,hi,-.018),top)
   for(const {side,end,line:id} of squareApproaches.filter(f=>f.bridge===g.id)){
    const link=lines.find(l=>l.id===id)
    if(!link)continue
    const seam=bridgeWalkSeam(g,side,end)
    const [u,v]=seam,mid=[(u[0]+v[0])/2,(u[1]+v[1])/2]
    const len=Math.hypot(v[0]-u[0],v[1]-u[1]),nx=(v[0]-u[0])/len,ny=(v[1]-u[1])/len
    const [,...rest]=link.pts.slice().sort((a,b)=>Math.hypot(a[0]-mid[0],a[1]-mid[1])-Math.hypot(b[0]-mid[0],b[1]-mid[1]))
    const pts=id===-69728057?[link.pts[end?link.pts.length-1:0]]:rest
    if(!pts.length)continue
    const base=end?h1:h0
    const halves=seam.map(q=>[point(...q,-.018,base)])
    for(const [x,y] of pts)for(const [i,sign] of [-1,1].entries()){
     halves[i].push(point(x+sign*nx*link.w/2,y+sign*ny*link.w/2))
    }
    const bank=mix(P.pave,P.snow,.66)
    poly([...halves[0],...halves[1].slice().reverse()],bank)
    // Keep no dark stroke on the cross-section where paving meets the deck.
   }

   if(s>=1.15&&typeof Path2D==='function'){
    ;(a.surfacePicks??=[]).push({id:g.id,faces:[surface(0,1,-w,w,.02),...sides.map(v=>face(0,1,v,road?-.70:-.33,-.03))]})
   }else if(s>=.62){
    const q=surface(0,1,-w,w,0)
    a.hits.push([g.id,q,Math.max(...q.map(p=>p[1]))])
   }
   continue
  }
  if(s<.75)continue
  const edges=[-w,w].sort((a,b)=>p(.5,a)[1]-p(.5,b)[1])
  const H=road?.91:.94
  for(const v of edges){
   if(road)line([p(0,Math.sign(v)*g.road,.065),p(1,Math.sign(v)*g.road,.065)],top,.15*s)
   const start=road?.05:.01,end=1-start
   for(const z of [.18,H]){
    const q=face(start,end,v,z-.037,z+.035)
    noteBridgeDepth(q)
    line([p(start,v,z),p(end,v,z)],steel,(road?.104:.095)*s)
    if(s>=1.15)(a.staticDepthFaces??=[]).push(q)
   }
   const n=Math.round(length/(road?.62:.395))
   for(let j=0;j<=n;j++){
    const u=start+(end-start)*j/n
    noteBridgeDepth(face(u-.035/length,u+.035/length,v,.12,H))
    line([p(u,v,.12),p(u,v,H)],steel,(road?.070:.059)*s)
   }
   if(road)for(const u of [.035,.34,.66,.965]){
    const d=(u===.035||u===.965 ? .47 : .30)/length
    const front=face(u-d,u+d,v,0,H+.075)
    noteBridgeDepth(front)
    poly(front,top,stone,.075*s)
    line([p(u-d,v,H+.08),p(u+d,v,H+.08)],P.snow,.095*s)
    if(s>=1.15)(a.staticDepthFaces??=[]).push(front)
   }
  }
 }
}

// High objects: paint after the plaza and terrace surfaces, or a head
// projected into those polygons is overpainted from some bearings.
export function drawSquareBridgeLights(a,lines){
 const {s,P,cam,point,line,visible,ellipse,glow}=a,g=squareRoadBridge
 if(s<.75||!lines.some(l=>l.id===g.id))return
 const h0=cam.height(...g.p),h1=cam.height(...g.q)
 const p=(u,v,h=0)=>point(...squareBridgePoint(g,u,v),h,h0+(h1-h0)*u)
 for(const {u,v,side} of squareRoadBridgeLamps){
  const H=5.28,head=v-side*.80
  if(!visible(...p(u,v,H*.5),H*s))continue
  const color=mix('#46545c',P.shadow,.16+.15*a.t),blade=mix('#252f36',P.shadow,.18)
  line([p(u,v,0),p(u,v,H-.22)],color,.114*s)
  line([p(u,v,H-.22),p(u,v-side*.28,H+.04),p(u,head,H+.12)],color,.096*s)
  line([p(u,head+side*.11,H+.12),p(u,head-side*.25,H+.08)],blade,.134*s)
  if(a.t>.18){
   const [X,Y]=p(u,head-side*.09,H+.04)
   glow(X,Y,1.3*s,'#f1e7c9',.18*a.t)
  }
 }
 if(s<1.10)return
 for(const side of [-1,1]){
  const span=squareBridgeCurtain(side)
  if(!visible(...p(.5,side*6.16,4.35),12*s))continue
  const wire=mix('#495454',P.shadow,.33+.17*a.t),warm=a.t>.18?'#fff1c8':'#e5e2cf'
  line(span.map(({u,v,h})=>p(u,v,h)),wire,.060*s)
  for(const [i,{u,v,h,drop}] of span.entries()){
   if(!drop)continue
   line([p(u,v,h),p(u,v,h-drop)],wire,.035*s)
   for(let z=.10;z<drop+.03;z+=.18){
    const [x,y]=p(u,v,h-z)
    ellipse(x,y,Math.max(.45,.082*s),Math.max(.40,.073*s),warm)
    if(a.t>.18&&(i+Math.round(z*10))%4===0)glow(x,y,.44*s,'#ffdea4',.16*a.t)
   }
  }
 }
}

export function drawSquareBankRail(a){
 const {s,cam,point,line,P}=a
 if(s<.75||!a.visible(...point(-79.4,-10),21*s))return
 const gray=mix('#879397',P.shade,.24+.26*a.t),metal=mix('#5b6d72',P.shade,.18+.20*a.t)
 const v=(x,y,z)=>[...point(x,y,z),((cam.height(x,y)-329)*RELIEF+z*UP)*s]
 for(const [i,B] of squareWestBankRail.slice(1).entries()){
  const A=squareWestBankRail[i],d=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(d/1.26))
  const p=(u,z)=>v(A[0]+u*(B[0]-A[0]),A[1]+u*(B[1]-A[1]),z)
  for(const z of [.22,.91]){
   line([p(0,z),p(1,z)],metal,.086*s)
   if(s>=1.15)(a.staticDepthFaces??=[]).push([p(0,z-.032),p(1,z-.032),p(1,z+.032),p(0,z+.032)])
  }
  for(let j=0;j<=n;j++){
   const u=j/n;line([p(u,0),p(u,.95)],metal,.104*s)
   if(s>2.6&&j<n)for(let k=0;k<3;k++){
    const f=(j+k/3)/n,g=Math.min(1,f+.27/n)
    line([p(f,.27),p(g,.87)],gray,.046*s)
    line([p(f,.87),p(g,.27)],gray,.046*s)
   }
  }
 }
}
