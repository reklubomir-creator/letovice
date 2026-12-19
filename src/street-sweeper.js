import {along,distancePath,clamp} from './geo.js'

// A fictional municipal worker, not a reconstruction of any person's
// schedule. Stops and laps use only reviewed public pavements.
const routes=[
 [[8,-6.4],[15,-5.7],[29,-5.4],[35,-4.5]],
 [[-160.6,-21.24],[-146,-16.42],[-134,-12.46]],
 [[-44.8,-5.38],[-32,-4.35],[-18,-3.23]],
 [[23.4,9.30],[32,9.30],[41,9.30]],
]
export const sweeperRadius=.81
export const sweeperDaylight=hour=>hour>=8&&hour<17
export const sweeperProfile={
 type:'adult',height:1.15,coat:'#354759',trousers:'#343c46',scarf:'#ddd3bc',
 skin:'#e0bfa1',hair:'#685448',hat:1,bag:false,speed:.83,streetSweeper:true,
}
export function sweeperRoutes(clearance){
 return routes.map(distancePath).filter(route=>{
  const n=Math.ceil(route.len/.21)
  return Array.from({length:n+1},(_,i)=>along(route,route.len*i/n)).every(([x,y])=>{
   const p=[x,y]
   return clearance.safe(p,sweeperRadius)&&[[0,0],[.73,0],[-.73,0],[0,.73],[0,-.73]].every(([u,v])=>!clearance.inRoad([x+u,y+v]))
  })
 })
}
export function sweeperFrame(routes,time){
 if(!routes.length||!Number.isFinite(time))return null
 const period=85,t=(time%period+period)%period
 const route=routes[(Math.floor(time/period)%routes.length+routes.length)%routes.length]
 const speed=.83,travel=route.len/speed,stop=travel*.55,pause=6.5,end=2*travel+pause+2.2
 if(t>=end)return null
 const back=t>=travel+pause+2.2,sweeping=t>=stop&&t<stop+pause
 const d=back?route.len-(t-travel-pause-2.2)*speed:sweeping?stop*speed:(t-(t>=stop+pause?pause:0))*speed
 const [x,y,dx,dy]=along(route,clamp(d,0,route.len))
 return {p:[x,y],r:sweeperRadius,heading:back?[-dx,-dy]:[dx,dy],sweeping,
  walking:!sweeping&&(back||t<travel+pause),opacity:clamp(Math.min(t/.9,(end-t)/.9),0,1)}
}
