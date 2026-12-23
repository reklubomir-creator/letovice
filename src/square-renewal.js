import {pointIn,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Park poles inside the paved square differ from lights on road II/365.
// Existing Christmas anchor positions and street-lamp policy are untouched.
export const isSquareParkAnchor=(p,source,ring)=>source==='decoration'&&!!ring&&pointIn(p,ring)
export const isSquareRoadAnchor=([x],source,id)=>source==='decoration'&&id===69728072&&x>-60&&x<65
// Two representative bins beside the photographed bench bands; not a survey.
export const squareRenewalBins=[[30.75,4.20],[-54.55,-8.36]]

export function squareRingLamp(a,x,y,H){
 const {line,glow,t}=a
 const dark='#323b41',Y=y-H,R=H*.105,h=R*.32
 line([[x,y],[x,Y+H*.11]],dark,H*.032)
 line([[x,Y+H*.11],[x-R*.63,Y],[x+R*.63,Y],[x,Y+H*.11]],dark,H*.022)
 const trace=Array.from({length:21},(_,i)=>[x+R*Math.cos(i*Math.PI/10),Y+h*Math.sin(i*Math.PI/10)])
 if(t>.18){
  line(trace.slice(0,11).map(([X,V])=>[X,V+H*.016]),'#e8cf99',H*.022)
  glow(x,Y+H*.025,H*.32,'#dfbb80',.13*t)
 }
 line(trace,dark,H*.026)
 if(t>.18)line(trace,'#ffe6b4',Math.max(.7,H*.019))
}

// The tall stepped road arm appears in the 2026 views of II/365, not
// among the circular pedestrian fixtures. Keep the garland attachment height.
export function squareRoadLamp(a,x,y,H){
 const {line,glow,t}=a,dark='#374047',Y=y-H
 line([[x,y],[x,Y+H*.085],[x+H*.05,Y+H*.015],[x+H*.155,Y-H*.01]],dark,H*.032)
 line([[x,Y+H*.25],[x-H*.055,Y+H*.198],[x-H*.105,Y+H*.196]],dark,H*.025)
 line([[x+H*.102,Y],[x+H*.167,Y-H*.016]],t>.18?'#ffe0a2':'#505960',Math.max(.8,H*.034))
 if(t>.18)glow(x+H*.132,Y,H*.31,'#ffb850',.24*t)
}

export function paintSquareBin(a,X,Y){
 const {point,poly,line,s,P}=a
 const p=(u,v,z)=>point(X+u,Y+v,z)
 const q=[p(-.26,-.21,0),p(.26,-.21,0),p(.26,.21,0),p(-.26,.21,0)]
 const top=[p(-.26,-.21,1.02),p(.26,-.21,1.02),p(.26,.21,1.02),p(-.26,.21,1.02)]
 const faces=q.map((u,i)=>{const j=(i+1)%4;return {i,y:(u[1]+q[j][1])/2,v:[u,q[j],top[j],top[i]]}}).sort((a,b)=>a.y-b.y)
 a.add(point(X,Y)[1],()=>{
  for(const {i,v} of faces)poly(v,mix(i%2?'#4b4945':'#3a3f45',P.shadow,.16))
  poly(top,mix('#474b50',P.snow,.13))
  line([p(-.13,0,1.03),p(.13,0,1.03)],'#202529',.076*s)
 })
}

const center=ring=>ring.reduce(([u,v],[x,y])=>[u+x/ring.length,v+y/ring.length],[0,0])
const vec=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
export function squarePlanterLayout(ring){
 const c=center(ring),inner=ring.map(p=>vec(p,c,.16))
 const seats=[0,2].filter(i=>i<ring.length).map(i=>{
  const j=(i+1)%ring.length
  return [vec(ring[i],ring[j],.23),vec(ring[i],ring[j],.72),vec(inner[i],inner[j],.72),vec(inner[i],inner[j],.23)]
 })
 return {outer:ring,inner,seats}
}

export const isConeGrassPlot=ring=>pointIn([-12,-5.7],ring)

export function paintSquarePlanters(a,bedRings){
 const {point,poly,P,s,cam}=a
 for(const ring of bedRings){
  if(isConeGrassPlot(ring)){
   // This particular grass island is level with the paving, not a raised planter.
   poly(ring.map(p=>point(...p)),mix('#617d55',P.snow,.13),mix('#8b907e',P.snow,.25),.095*s)
   continue
  }
  const {outer,inner,seats}=squarePlanterLayout(ring),base=cam.height(...center(ring)),z=.55
  const p=(pt,h)=>point(...pt,h,base),zv=(pt,h)=>[...p(pt,h),((base-329)*RELIEF+h*UP)*s]
  const stone=mix('#adb0aa',P.snow,.33),topStone=mix('#d6d5ca',P.snow,.48),edge=mix('#9da4ac',P.snow,.34)
  const faces=outer.map((q,i)=>{
   const j=(i+1)%outer.length,r=outer[j],x=p(q,0),y=p(r,0)
   return {i,j,z:(x[1]+y[1])*.5,face:[zv(q,0),zv(r,0),zv(r,z),zv(q,z)]}
  }).sort((u,v)=>u.z-v.z)
  poly(inner.map(pt=>p(pt,.40)),mix(P.park,P.snow,.13))
  for(const {i,j,face} of faces){
   poly(face,i%2?edge:stone,P.shade,.055*s)
   const top=[zv(outer[i],z),zv(outer[j],z),zv(inner[j],z),zv(inner[i],z)]
   poly(top,topStone,P.snow,.10*s)
   if(s>1.15)(a.staticDepthFaces??=[]).push(face,top)
  }
  for(const q of seats)poly(q.map(pt=>p(pt,z+.035)),mix('#947355',P.snow,.17),mix('#695340',P.shade,.24),.07*s)
 }
}

// NISHA-style wood slats on narrow dark side supports. Keep the existing
// mapped bench envelope, also used by the pedestrian clearance index.
export function squareSlatBench(a,X,Y){
 const {point,poly,line,s,P}=a
 const at=(u,v,z)=>point(X+u,Y+.11*u+v,z)
 const wood=mix('#8e6247',P.snow,.16),end=mix('#434c52',P.shadow,.16)
 const [,depth]=at(.9,0,0)
 a.shadow(...at(.9,0,0),s,.33*s)
 a.add(depth,()=>{
  for(const u of [.21,1.58]){
   line([at(u,-.28,0),at(u,-.23,.43),at(u,.27,.43),at(u,.36,.83)],end,.09*s)
   line([at(u,.24,.43),at(u,.30,0)],end,.09*s)
  }
  poly([at(0,-.26,.46),at(1.8,-.26,.46),at(1.8,.26,.46),at(0,.26,.46)],wood)
  for(const z of [.59,.72,.83])line([at(.025,.34,z),at(1.775,.34,z)],wood,.095*s)
  line([at(.02,-.25,.48),at(1.78,-.25,.48)],mix(wood,P.snow,.42),.075*s)
 })
}

// Smooth stone bands across the finer granite paving, aligned to the
// existing plaza axis without moving the border or traffic geometry.
export function squarePavingBands(a,ring){
 const {s,c,point,line,P}=a
 if(s<=1)return
 a.path(ring.map(q=>point(...q)))
 c.save();c.clip()
 const joint=mix(P.pave,P.shade,.21)+'6a',strip=mix(P.pave,P.snow,.75)
 for(let y=-26;y<27;y+=1.38)line([point(-70,y),point(51,y+10)],joint,.065*s)
 for(let x=-70;x<54;x+=4.75)line([point(x,-29),point(x-4,25)],joint,.053*s)
 for(let x=-57;x<=45;x+=8.7)line([point(x,-29),point(x-4,25)],strip,.43*s)
 c.restore()
}

// Dry-deck jets are flush with the walking surface. They stay off in winter.
export function paintSquareDryJets(a,ring){
 const {poly,line,ellipse,point,P,s}=a
 if(ring?.length!==4)return
 const top=ring.map(q=>point(...q))
 poly(top,mix(P.pave,P.snow,.49),mix(P.shade,P.snow,.65),.14*s)
 const at=(u,v)=>point(...vec(vec(ring[0],ring[1],u),vec(ring[3],ring[2],u),v))
 if(s>1.2){
  for(const u of [.11,.24,.37,.50,.63,.76,.89])line([at(u,.04),at(u,.96)],mix(P.pave,P.shade,.24),.060*s)
  for(const u of [.18,.39,.61,.82])for(const v of [.22,.50,.78]){
   const [x,y]=at(u,v)
   ellipse(x,y,.105*s,.054*s,mix('#7a9196',P.snow,.28))
  }
 }
}
