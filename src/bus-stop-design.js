import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Reference: Aug 2026 Street View, panorama 18eByma9k6lsRtpaGPkrUQ.
// Position/size approximated from both views; GTFS retains its own stop points.
export const albinaShelters=[
 {stop:'U12706Z1',sign:[808.24,111.04],p:[803.9,108.7],buildingId:708044391,front:[.96244,-.27149],benches:1,timetable:2},
 {stop:'U12706Z2',sign:[815.76,95.35],p:[819.3,105.6],buildingId:708044392,openNorth:true,front:[-.96244,.27149],benches:2,timetable:1}
]
export const schoolShelter={stop:'U12732Z1/Z2',sign:[647.8,306.2],p:[646.8,303.3],front:[1,0],benches:1,timetable:2,school:true}
export const isSurveyedShelterBuilding=id=>id===708044391||id===708044392
export const surveyedShelters=[...albinaShelters,schoolShelter]
export const extraSurveyedSigns=[['bus_stop',...schoolShelter.sign,-Math.PI/2]]
export const isSquareStand=stand=>Number.isInteger(stand)&&stand>=1&&stand<=4
export const isFieldSign=(x,y)=>x===-209.51&&y===346.61
export const albinaSign=(x,y)=>albinaShelters.find(q=>q.sign[0]===x&&q.sign[1]===y)
const rect=(c,w,h,color)=>{c.fillStyle=color;c.fillRect(-w,-h,2*w,2*h)}
const oval=(c,x,y,w,h,fill)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fillStyle=fill;c.fill()}
const blue='#244f8e',cream='#f3f5f2',galvanized='#9ba9b0',edge='#656d72'
function busGlyph(c,w,h,offset=0){
 c.fillStyle='#242e36';c.fillRect(-.54*w,offset-.26*h,1.08*w,.45*h)
 c.fillStyle='#e7e9ef';c.fillRect(-.43*w,offset-.19*h,.86*w,.17*h)
 oval(c,-.31*w,offset+.20*h,.12*w,.10*h,'#19252c')
 oval(c,.31*w,offset+.20*h,.12*w,.10*h,'#19252c')
}
function paper(c,w,h,columns){
 rect(c,w,h,'#8b989d');rect(c,w*.89,h*.88,'#f1f0eb')
 c.fillStyle='#828d95'
 if(columns>1)c.fillRect(-.03*w,-.88*h,.06*w,1.76*h)
 for(let row=0;row<5;row++){
  const y=-h*.60+row*.27*h
  if(columns===1)c.fillRect(-.77*w,y,1.54*w,.045*h)
  else for(const i of [-.78,.09])c.fillRect(i*w,y,.67*w,.045*h)
 }
}
export function drawSurveyedSigns(a,{x,y,stand,nx,ny,plate}){
 const {point,line,s,t}=a,sq=isSquareStand(stand),field=isFieldSign(x,y)
 const slat=x===-287.2&&y===-3170.59
 const local=albinaSign(x,y)||(x===schoolShelter.sign[0]&&y===schoolShelter.sign[1]?schoolShelter:null)
 if(!sq&&!local&&!field&&!slat)return false
 const pole=mix(galvanized,a.P.shade,t*.3),ink=mix(edge,a.P.ink,.32)
 line([point(x,y),point(x,y,3.05)],ink,.12*s)
 line([point(x,y,.06),point(x,y,3.02)],pole,.075*s)
 const ticket=(c,w,h)=>paper(c,w,h,local?.timetable||1)
 if(slat){
  const face=(c,w,h)=>{rect(c,w,h,cream);oval(c,0,-.10*h,w*.81,h*.72,blue);busGlyph(c,w*.73,h*.78,-.13*h)}
  plate(2.77,.68,.85,.065,face,(c,w,h)=>rect(c,w,h,'#a5acaf'))
  plate(1.61,.62,.60,.055,ticket,(c,w,h)=>rect(c,w,h,'#97a3a7'))
 }else if(sq||field||local?.school){
  const front=(c,w,h)=>{
   rect(c,w*.77,h*.84,cream)
   oval(c,0,-.72*h,w*.90,h*.27,blue)
   oval(c,0,.33*h,w*.80,h*.27,blue)
   c.fillStyle=blue;c.fillRect(-.73*w,.60*h,1.46*w,.22*h)
   busGlyph(c,w*.77,h*.63,-.23*h)
   if(sq&&s>2.65){c.fillStyle=cream;c.font='bold .28px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(stand),0,.32*h,.31)}
  }
  plate(2.84,.77,1.13,.08,front,(c,w,h)=>rect(c,w*.77,h*.91,'#b0b7bc'))
  plate(1.43,local?.school ? .73 : .47,.54,.055,ticket,(c,w,h)=>rect(c,w,h,'#97a3a7'))
 }else{
  const face=(c,w,h)=>{
   rect(c,w,h,blue);rect(c,w*.84,h*.77,cream);busGlyph(c,w*.84,h*.87,-h*.12)
  }
  plate(2.77,.67,.67,.065,face,(c,w,h)=>rect(c,w,h,'#a5acaf'))
  plate(1.56,local.timetable===2?.74:.53,.60,.055,ticket,(c,w,h)=>rect(c,w,h,'#97a3a7'))
 }
 return true
}

export function albinaShelterFrame(q){
 const [x,y]=q.p,[nx,ny]=q.front
 const at=(u,v)=>[x+ny*u+nx*v,y-nx*u+ny*v]
 const extent=q.school?2.54:2.01
 const back=[at(-extent,-.74),at(extent,-.74)]
 const walls=q.school?[back]:[back,...(q.openNorth?[]:[[back[0],at(-extent,.68)]]),[back[1],at(extent,.68)]]
 return {at,walls}
}
export function drawSurveyedShelters(a){
 const {point,cam,s,P,t,zbuf,poly,line,add,visible}=a
 if(s<.72)return
 for(const q of surveyedShelters){
  if(!visible(...point(...q.p),9*s))continue
  const {at}=albinaShelterFrame(q),base=cam.height(...q.p),elevation=(base-329)*RELIEF*s
  const p=([u,v,z])=>[...point(...at(u,v),z,base),elevation+z*UP*s]
  const stone=mix('#a3a9a7',P.shadow,t*.27),frame=mix('#365847',P.shadow,t*.29),shade=mix('#8c9590',P.shadow,t*.28),wood=mix('#775743',P.shadow,t*.21)
  const W=q.school?2.62:2.05,roofW=W+.11,sideW=W-.05
  const metal=q.school?mix('#a0a9ae',P.shade,t*.32):frame
  const faces=[]
  const face=(coords,fill,detail)=>{
   const ps=coords.map(p),depth=ps.reduce((a,p)=>a+p[1]+p[2],0)/ps.length
   faces.push({ps,fill,detail,depth,key:zbuf?.face(0,ps)})
  }
  const rect=(u,v,w,d,z)=>[[u-w/2,v-d/2,z],[u+w/2,v-d/2,z],[u+w/2,v+d/2,z],[u-w/2,v+d/2,z]]
  const block=(u,v,w,d,z,h,fill)=>{
   const lo=rect(u,v,w,d,z),hi=rect(u,v,w,d,z+h)
   for(let j=0;j<4;j++)face([lo[j],lo[(j+1)%4],hi[(j+1)%4],hi[j]],fill)
   face(hi,fill)
  }
  const floor=rect(0,.01,roofW*2,1.86,.02)
  poly(floor.map(p),mix(P.pave,P.snow,.54),mix(P.edge,P.snow,.68),.10*s)
  const corr=(A,B,h)=>{
   const n=Math.floor(Math.hypot(B[0]-A[0],B[1]-A[1])/.16)
   if(s<2.8)return
   for(let i=1;i<n;i++){
    const u=A[0]+(B[0]-A[0])*i/n,v=A[1]+(B[1]-A[1])*i/n
    line([p([u,v,.19]),p([u,v,h-.10])],i%2?stone:shade,.03*s)
   }
  }
  const h=2.2,sides=[[[sideW,-.74],[-sideW,-.74],h],[[-sideW,-.74],[-sideW,.68],h],[[sideW,.68],[sideW,-.74],h]]
  for(const [i,[A,B,h]] of (q.school?[]:sides).entries()){
   if(q.openNorth&&i===1)continue
   const f=[[...A,.11],[...B,.11],[...B,h],[...A,h]]
   face(f,stone,()=>corr(A,B,h))
  }
  for(const u of [-W,W])for(const v of [-.73,.69])block(u,v,.105,.105,.04,2.28,metal)
  if(q.school){
   // The photographed open sides do not get opaque infill. Rear glass is
   // suggested with spaced mullions and a low rail, never a solid panel.
   for(const u of [-W,-W/2,0,W/2,W])block(u,-.73,.055,.06,.10,2.12,metal)
   block(0,-.73,W*2,.055,.78,.045,metal)
   block(0,-.73,W*2,.060,2.19,.06,metal)
  }
  const tiers=[[-.85,2.27],[-.37,2.37],[.17,2.37],[.86,2.27]]
  for(let i=0;i<tiers.length-1;i++){
   const [v,z]=tiers[i],[V,Z]=tiers[i+1]
   face([[-roofW,v,z],[roofW,v,z],[roofW,V,Z],[-roofW,V,Z]],mix(P.snow,q.school?P.ice:stone,.15+i*.045))
  }
  for(const [v,z] of [tiers[0],tiers.at(-1)])face([[-roofW,v,z-.10],[roofW,v,z-.10],[roofW,v,z],[-roofW,v,z]],metal)
  for(const u of (q.benches===2?[-.89,.89]:[0])){
   const w=q.school?4.12:q.benches===2?1.47:2.27
   for(const v of [-.37,-.23,-.09])block(u,v,w,.115,.45,.07,wood)
   for(const d of [-.37,.37])block(u+w*d,-.22,.11,.14,0,.46,frame)
  }
  const u=q.school?W+.36:q.benches===2?2.54:-2.54
  block(u,.40,.37,.37,0,.70,frame)
  block(u,.40,.40,.40,.68,.07,mix(frame,P.ink,.25))
  faces.sort((a,b)=>a.depth-b.depth)
  add(point(...q.p)[1],()=>{for(const f of faces)a.paint(f.key,()=>{poly(f.ps,f.fill,undefined,0);f.detail?.()})})
 }
}
