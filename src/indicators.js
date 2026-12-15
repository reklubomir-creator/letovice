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
 return events
}
const cache=new WeakMap()
export function turnIndicator(route,at,now=0,speed=10){
 if(!cache.has(route))cache.set(route,indicatorEvents(route))
 const lead=Math.max(12,Math.min(45,speed*3))
 const e=cache.get(route).find(e=>at>=e.d-lead&&at<=e.d+5)
 return e&&Math.floor(now/375)%2===0?e.side:0
}
