import {along,distancePath,pointIn} from './geo.js'

// Fictional pedestrians only. The route endpoints are points on the public
// square, not addresses, household itineraries, or a location feed.
const candidates=[
 [[-42,-4],[-33,-5],[-29,-5]],
 [[19,-6],[35,-4]],
 [[26,12],[32,11],[37,10]],
 [[-43,-14],[-22,-14]]
]
const common={trousers:'#303640',skin:'#e3ae89',hair:'#58504a',speed:1,bag:false,hat:2}
export const familyProfiles=[
 {...common,type:'adult',height:1.04,coat:'#22242a',scarf:'#596474',winterCoat:true},
 {...common,type:'child',height:.66,coat:'#527c82',scarf:'#dce4df',hat:1},
 {...common,type:'child',height:.76,coat:'#b48343',scarf:'#6f403f',hat:3},
 {...common,type:'adult',height:.97,coat:'#85888b',scarf:'#63616d',winterCoat:true}
]
export const familyPeriod=92
export const familyDaylight=hour=>hour>=9&&hour<18
const r=.49,spacing=1.16,extent=(familyProfiles.length-1)*spacing
export function squareFamilyRoutes(square,clearance){
 if(!square?.square)return []
 return candidates.map(distancePath).filter(route=>{
  const n=Math.ceil(route.len/.21)
  return Array.from({length:n+1},(_,i)=>along(route,route.len*i/n).slice(0,2))
   .every(p=>pointIn(p,square.square)&&clearance.safe(p,r+.10)&&!clearance.inRoad(p))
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
  const [x,y,dx,dy]=along(route,front+extent-i*spacing)
  return {p:[x,y],r,profile,opacity:fade,walking:t<travel,heading:back?[-dx,-dy]:[dx,dy]}
 })
}
