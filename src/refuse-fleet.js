import {along,distancePath,clamp} from './geo.js'
import {yardPoint} from './yard.js'
import {roadPlanner} from './police-fleet.js'
import {activityTime} from './day-rhythm.js'

// Seven illustrative vehicles; not real TS Malá Haná fleet or GPS data.
// The west apron is clear of the container rows and public turning loop.
export const refuseBays=Array.from({length:7},(_,i)=>[-104+i*4.8,-28])
export const refuseShift=a=>!a.weekend&&!a.holiday&&a.hour>=5.5&&a.hour<14.5
export const refuseBeacon=(active,ms,seed=0)=>active&&(Math.floor(ms/160)+seed)%6<3
const gate=yardPoint(58,-5.7),gateBay={x:gate[0],y:gate[1]}
const via=[[ -59,-13],[-46,-12],[-21,-11],[-16,-9],[-13,-6],[-10,-3],[-6,-2.36],[3,-1.7],[12,-2.5],[26,-4],[58,-5.7]]
const join=(...paths)=>{
 const pts=[],lanes=[];let offset=0
 for(const p of paths){
  for(const q of p.pts)if(!pts.length||Math.hypot(q[0]-pts.at(-1)[0],q[1]-pts.at(-1)[1])>.001)pts.push(q)
  for(const [a,b,n] of p.lanes??[[0,p.len,0]])lanes.push([a+offset,b+offset,n])
  offset+=p.len
 }
 return {...distancePath(pts),lanes}
}
export function refuseFleetLayout(data){
 const route=roadPlanner(data,false,3500),roadTargets=[]
 // Pick connected street nodes across the town, rather than inventing shortcuts.
 const desired=[[100,-1000],[0,0],[-300,300],[300,100],[500,550],[250,-400],[-200,-300]]
 const roads=data.lines.filter(l=>['secondary','tertiary','residential','unclassified'].includes(l.k)&&!l.policeOnly)
 for(const p of desired){
  const candidates=roads.flatMap(l=>[l.pts[0],l.pts.at(-1)]).sort((a,b)=>Math.hypot(a[0]-p[0],a[1]-p[1])-Math.hypot(b[0]-p[0],b[1]-p[1]))
  for(const q of candidates.slice(0,12)){
   const dest={x:q[0],y:q[1]},out=route(gateBay,dest),back=route(dest,gateBay)
   if(out&&back&&out.len+back.len<12000){roadTargets.push({out,back});break}
  }
 }
 return refuseBays.map(([u,v],i)=>{
  const p=yardPoint(u,v),park=distancePath([yardPoint(u,v-5),yardPoint(u,v+5)])
  const exit=distancePath([[u,v],[u,-17],[u+2,-14],[u+5,-13],...via].map(q=>yardPoint(...q)))
  const enter=distancePath([...exit.pts].reverse())
  const target=roadTargets[i%roadTargets.length]
  return {id:i,p,park,path:target?join(exit,target.out,target.back,enter):null}
 })
}
export function refuseFleetFrame(layout,ms=Date.now()){
 const a=activityTime(Math.floor(ms/60000)),t=a.hour*3600+ms%60000/1000,start=19800,end=52200
 return layout.map(v=>{
  const duration=v.path?v.path.len/6.5:0,cycle=duration+320+v.id*57,first=start+v.id*90
  const n=Math.floor((t-first)/cycle),depart=first+n*cycle,age=t-depart
  if(refuseShift(a)&&duration&&n>=0&&age>=0&&age<duration&&depart+duration<=end)
   return {...v,moving:true,active:true,at:clamp(age/duration,0,1)*v.path.len,age,period:duration,tripId:'refuse:'+a.date+':'+v.id+':'+n}
  // Temporary preview, only on the morning of the requested check.
  return {...v,path:v.park,at:5,moving:false,active:v.id===0&&a.date==='2026-12-17'&&a.hour<5.5}
 })
}
