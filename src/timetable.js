import {freshGps} from './kordis.js'

// Only a fresh report on the matched service can establish punctuality.
// The traffic animation has its own queue delay and is never a data source.
export function delayReport(run,now=Date.now()){
 const fix=run?.gpsFix
 const fresh=freshGps(fix?.stamp,now)
 if(!fresh||!Number.isFinite(fix.delay))return {seconds:null,label:'Bez hlášení',state:'unknown'}
 const seconds=Math.round(fix.delay*60)
 if(!seconds)return {seconds:0,label:'včas',state:'ontime'}
 const n=Math.abs(seconds),parts=[]
 if(n>=60)parts.push(Math.floor(n/60)+' min')
 if(n%60)parts.push(n%60+' s')
 return {seconds,label:(seconds>0?'+':'−')+parts.join(' '),state:seconds>0?'late':'early'}
}

export function passengerStops(data,id){
 const trip=data.services[id],entry=data.timetables?.trips[id]
 if(!entry)return trip[7]
 const [pattern,start]=entry
 return data.timetables.patterns[pattern].map(([key,a,d])=>[key,a+start,d+start])
}

export function serviceTime(t){
 if(t==null)return '—'
 const day=Math.floor(t/86400),s=t-day*86400
 const two=n=>String(n).padStart(2,'0')
 return two(Math.floor(s/3600))+':'+two(Math.floor(s/60)%60)+(s%60?':'+two(s%60):'')+
  (day?' '+(day>0?'+':'−')+Math.abs(day):'')
}

// Shift only stops still ahead. A report of the current delay is not a
// history of previous arrivals. Show both times at intermediate layovers.
export function timetableRows(marks,seconds,t){
 const last=marks.length-1
 let next=-1
 return marks.map(([id,a,d],i)=>{
  const times=i===last&&last>0?[a]:!i||a===d?[d]:[a,d]
  let nextIndex=-1
  const estimates=times.map((planned,j)=>{
   if(planned+(seconds??0)<t-1)return null
   if(next<0){next=i;nextIndex=j}
   return seconds==null?null:planned+seconds
  })
  return {id,times,estimates,next:i===next,nextIndex}
 })
}
