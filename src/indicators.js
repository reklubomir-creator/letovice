import {along} from './geo.js'
// Local coordinates have y south: positive cross product is a right turn.
// A sustained curved road is not a junction. Only concentrated heading
// changes between relatively straight approaches trigger a signal.
export function indicatorEvents(route){
 const events=[]
 for(let i=1;i<route.d.length-1;i++){
  const d=route.d[i]
  if(d<5||route.len-d<5)continue
  const A=along(route,d-6),B=along(route,d+6)
  const angle=Math.atan2(A[2]*B[3]-A[3]*B[2],A[2]*B[2]+A[3]*B[3])
  if(Math.abs(angle)<.65)continue
  const before=along(route,Math.max(0,d-18)),after=along(route,Math.min(route.len,d+18))
  const change=(a,b)=>Math.abs(Math.atan2(a[2]*b[3]-a[3]*b[2],a[2]*b[2]+a[3]*b[3]))
  // Suppress leftward circulation and gradual bends; identify the right exit
  // from a left-curving roundabout by its opposite change of direction.
  const exit=angle>0&&Math.atan2(before[2]*A[3]-before[3]*A[2],before[2]*A[2]+before[3]*A[3])<-.25
  if(!exit&&(change(before,A)>.36||change(B,after)>.36))continue
  const prev=events.at(-1),side=angle>0?1:-1
  if(prev&&d-prev.d<12&&prev.side===side){if(Math.abs(angle)>prev.angle){prev.d=d;prev.angle=Math.abs(angle)}}
  else events.push({d,side,angle:Math.abs(angle)})
 }
 // Podkostelní náměstí: the four actual OSM arcs form the circulating lane.
 // Match the route to those arcs and detect the transition onto an exit road.
 const arcs=route.roundaboutArcs||[]
 if(!arcs.length)return events
 const on=(d)=>{
  const [x,y]=along(route,d)
  return arcs.some(l=>l.pts.slice(1).some((b,i)=>{
   const a=l.pts[i],dx=b[0]-a[0],dy=b[1]-a[1]
   const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
   return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<1.5
  }))
 }
 // Restrict expensive matching to the neighbourhood of the roundabout.
 const ranges=[]
 for(let i=1;i<route.pts.length;i++){
  const a=route.pts[i-1],b=route.pts[i]
  if(Math.min(a[0],b[0])>215||Math.max(a[0],b[0])<150||Math.min(a[1],b[1])>-5||Math.max(a[1],b[1])<-65)continue
  const lo=route.d[i-1],hi=route.d[i]
  for(let d=lo;d<hi;d+=.75){
   if(!on(d))continue
   const last=ranges.at(-1)
   if(last&&d-last[1]<2)last[1]=d
   else ranges.push([d,d])
  }
 }
 const valid=ranges.filter(([a,b])=>b-a>=4)
 const outside=events.filter(e=>!valid.some(([a,b])=>e.d>=a-12&&e.d<=b+10))
 for(const [a,b] of valid)if(b<route.len-3)outside.push({d:b,side:1,angle:1,lead:Math.min(10,Math.max(3,(b-a)*.65)),roundabout:true})
 return outside.sort((a,b)=>a.d-b.d)
}
const cache=new WeakMap()
export function turnIndicator(route,at,now=0,speed=10){
 if(!cache.has(route))cache.set(route,indicatorEvents(route))
 const lead=Math.max(12,Math.min(45,speed*3))
 const e=cache.get(route).find(e=>at>=e.d-(e.lead??lead)&&at<=e.d+(e.roundabout?3:5))
 return e&&Math.floor(now/375)%2===0?e.side:0
}

// An explicit lateral maneuver takes precedence over geometric junction
// signals, including the dark phase of the flasher.
export function vehicleIndicator(route,at,now=0,speed=10,maneuver=0){
 return maneuver?Math.floor(now/375)%2===0?maneuver:0:turnIndicator(route,at,now,speed)
}
