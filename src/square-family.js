import {along,distancePath,pointIn} from './geo.js'

// Fictional pedestrians only. The route endpoints are points on the public
// square, not addresses, household itineraries, or a location feed.
const candidates=[
 [[-42,-4],[-33,-5],[-32,-5]],
 [[19,-6],[35,-4]],
 [[26,12],[32,11],[37,10]],
 [[-43,-14],[-27.3,-14]]
]
const common={trousers:'#303640',skin:'#e3ae89',hair:'#58504a',speed:1,bag:false,hat:2}
export const familyProfiles=[
 {...common,type:'adult',height:1.04,coat:'#22242a',scarf:'#596474',winterCoat:true},
 {...common,type:'child',height:.66,coat:'#527c82',scarf:'#dce4df',hat:1},
 {...common,type:'child',height:.76,coat:'#b48343',scarf:'#6f403f',hat:3},
 {...common,type:'adult',height:.97,coat:'#85888b',scarf:'#63616d',hair:'#685243',hatHair:true,winterCoat:true}
]
export const familyPeriod=92
export const familyDaylight=hour=>hour>=9&&hour<18
const r=.49,extent=1.57
// One grown-up and one child per loose pair, with a small stagger.
const formation=[[1.50,-.69],[1.33,.63],[0,-.61],[.10,.71]]
function position(route,at,left=0){
 const d=Math.min(route.len,Math.max(0,at)),[x,y]=along(route,d)
 const u=along(route,Math.max(0,d-.5)),v=along(route,Math.min(route.len,d+.5))
 const L=Math.hypot(v[0]-u[0],v[1]-u[1])||1,dx=(v[0]-u[0])/L,dy=(v[1]-u[1])/L
 return {p:[x-dy*left,y+dx*left],heading:[dx,dy]}
}
export function squareFamilyRoutes(square,clearance){
 if(!square?.square)return []
 return candidates.map(distancePath).filter(route=>{
  const n=Math.ceil(route.len/.21)
  for(let i=0;i<=n;i++)for(const offset of [-.78,0,.78]){
   const {p}=position(route,route.len*i/n,offset)
   if(!pointIn(p,square.square)||!clearance.safe(p,r+.10)||clearance.inRoad(p))return false
  }
  return true
 })
}
function routeFrame(route,time,spacing=formation,profiles=familyProfiles,leadMax=extent,continuous=false){
 const len=route.len-leadMax,speed=.78,pause=2.2
 if(len<=0)return []
 const travel=len/speed,period=continuous?2*travel+pause:familyPeriod
 const phase=(time%period+period)%period,back=phase>=travel+pause
 const t=back?phase-travel-pause:phase
 if(phase>=2*travel+pause||len<=0)return []
 const front=back?len-Math.min(len,t*speed):Math.min(len,t*speed)
 const fade=continuous?1:Math.min(1,phase/.8,(2*travel+pause-phase)/.8)
 return profiles.map((profile,i)=>{
  const [lead,side]=spacing[i],sway=.045*Math.sin(phase*1.35+i*2.7)
  const {p,heading}=position(route,front+lead,side+sway)
  return {p,r,profile,opacity:fade,walking:t<travel,heading:back?heading.map(n=>-n):heading}
 })
}
export function familyFrame(routes,time){
 if(!routes.length||!Number.isFinite(time))return []
 const route=routes[(Math.floor(time/familyPeriod)%routes.length+routes.length)%routes.length]
 return routeFrame(route,time)
}

// Several independent fictional family groups follow checked square paths and
// existing public footway centrelines. Narrow routes use single-file formation.
const narrowFormation=[[3.54,0],[2.36,0],[1.18,0],[0,0]]
const anchors=[[-160,-70],[0,-320],[180,240],[410,240],[-150,270],[-220,-480],[25,545],[-380,120]]
export function christmasFamilyRoutes(data,clearance){
 const routes=squareFamilyRoutes(data.square,clearance).map(path=>({path,narrow:false}))
 for(const anchor of anchors){
  const nearby=(data.lines||[]).filter(l=>['footway','pedestrian'].includes(l.k)&&!l.bridge&&l.len>=19&&l.b[0]<anchor[0]+120&&l.b[2]>anchor[0]-120&&l.b[1]<anchor[1]+120&&l.b[3]>anchor[1]-120)
  let best=null,dd=120
  for(const l of nearby)for(let start=1;start+18<l.len;start+=5){
   const middle=along(l,start+9).slice(0,2),d=Math.hypot(middle[0]-anchor[0],middle[1]-anchor[1])
   if(d>=dd||routes.some(o=>Math.hypot(...along(o.path,o.path.len/2).slice(0,2).map((v,i)=>v-middle[i]))<42))continue
   const pts=Array.from({length:37},(_,i)=>along(l,start+i*.5).slice(0,2))
   if(pts.some(p=>!clearance.safe(p,.67)||clearance.inRoad(p)||clearance.inRail(p)))continue
   // Avoid sharp corners and obstructed segments between samples.
   if(pts.some((p,i)=>i>=2&&Math.hypot(p[0]-pts[i-2][0],p[1]-pts[i-2][1])<.91))continue
   dd=d;best={path:distancePath(pts),narrow:true,source:l.id}
  }
  if(best)routes.push(best)
 }
 return routes
}
const familyColors=[['#26333e','#ad674d','#376b72','#6e6c63'],['#535763','#8d7555','#794363','#333d49'],['#3e594d','#ba8151','#4c7484','#63585e']]
export function christmasFamilyFrame(route,time,index){
 const colors=familyColors[index%familyColors.length],profiles=familyProfiles.map((p,i)=>({...p,coat:colors[i],winterCoat:true}))
 return routeFrame(route.path,time,route.narrow?narrowFormation:formation,profiles,route.narrow?3.54:extent,true)
}
