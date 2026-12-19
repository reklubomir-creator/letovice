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
export function familyFrame(routes,time){
 if(!routes.length||!Number.isFinite(time))return []
 const phase=(time%familyPeriod+familyPeriod)%familyPeriod
 const route=routes[(Math.floor(time/familyPeriod)%routes.length+routes.length)%routes.length]
 const len=route.len-extent,speed=.78,pause=2.2
 const travel=len/speed,back=phase>=travel+pause
 const t=back?phase-travel-pause:phase
 if(phase>=2*travel+pause||len<=0)return []
 const front=back?len-Math.min(len,t*speed):Math.min(len,t*speed)
 const fade=Math.min(1,phase/.8,(2*travel+pause-phase)/.8)
 return familyProfiles.map((profile,i)=>{
  const [lead,side]=formation[i],sway=.045*Math.sin(phase*1.35+i*2.7)
  const {p,heading}=position(route,front+lead,side+sway)
  return {p,r,profile,opacity:fade,walking:t<travel,heading:back?heading.map(n=>-n):heading}
 })
}
