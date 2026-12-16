import {activityTime,stableRoll} from './day-rhythm.js'
import {squareParkingId,clamp} from './geo.js'
import {roadPlanner} from './police-fleet.js'
export const bearDaylight=(hour,darkness)=>hour>=8&&hour<20&&darkness<.5
// One simulated car, not real GPS data.
export function beetleLayout(data,parking,reserved=new Set()){
 const bay=parking.filter(p=>p.lot===squareParkingId&&!reserved.has(p)).sort((a,b)=>Math.abs(a.x+149)-Math.abs(b.x+149))[0]
 if(!bay)return null
 const route=roadPlanner(data),outings=[]
 const candidates=parking.filter(p=>!p.heavy&&!p.depot&&!p.truckYard&&!reserved.has(p)&&p.lot!==bay.lot&&Math.hypot(p.x-bay.x,p.y-bay.y)>300&&Math.hypot(p.x-bay.x,p.y-bay.y)<1000)
 const lots=[...new Map(candidates.map(p=>[p.lot,p])).values()].sort((a,b)=>stableRoll(a.lot,'beetle')-stableRoll(b.lot,'beetle'))
 for(const dest of lots.slice(0,12)){
  const out=route(bay,dest),back=route(dest,bay)
  if(out&&back&&out.len+back.len<5000)outings.push({out,back,dest})
  if(outings.length>=3)break
 }
 return {bay,outings}
}
const travel=p=>Math.max(25,p.len/7.5)
export function beetleFrame(layout,ms=Date.now()){
 if(!layout)return null
 const {bay,outings}=layout,a=activityTime(Math.floor(ms/60000)),t=a.hour*3600+Math.floor(ms/1000)%60+ms%1000/1000
 const cycle=Math.floor(t/7200),phase=t%7200,offset=600+stableRoll(a.date,cycle,'beetle-offset')*300
 const o=outings[Math.floor(stableRoll(a.date,cycle,'beetle-route')*outings.length)]
 if(a.hour>=8&&a.hour<20&&o){
  const out=travel(o.out),back=travel(o.back),age=phase-offset
  if(age>=0&&age<out+back){
   const returning=age>=out,path=returning?o.back:o.out,period=returning?back:out,elapsed=returning?age-out:age
   return {bay,dest:o.dest,path,at:clamp(elapsed/period,0,1)*path.len,age:elapsed,period,moving:true,tripId:'christmas-beetle:'+a.date+':'+cycle+':'+(returning?'back':'out')}
  }
 }
 return {bay,path:bay.path,at:bay.at??5,moving:false}
}
