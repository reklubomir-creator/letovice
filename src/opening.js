import {activityTime} from './day-rhythm.js'
import {schoolDay} from './school-calendar.js'
const dayMS=86400000
const mins=t=>Number(t.slice(0,2))*60+Number(t.slice(2))
const time=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
// A missing day in a complete rota is closed. An uncertain day is a barrier:
// never project a next opening through an unknown exception.
function intervals(r,date){
 if((r.validFrom&&date<r.validFrom)||(r.validTo&&date>r.validTo))return null
 const d=new Date(date+'T12:00Z'),weekday=d.getUTCDay(),month=d.getUTCMonth()+1
 if(Object.hasOwn(r.exceptions||{},date))return r.exceptions[date]
 if(r.schedule[0]==='24/7')return [[0,1440]]
 if(schoolDay(date).holiday||r.unknownDays?.includes(weekday))return null
 const plan=month>=4&&month<=10&&r.summer||r.schedule
 const row=plan.find(s=>s.split(' ')[0].includes(weekday))
 return row?row.split(' ').slice(1).map(s=>s.split('-').map(mins)):[]
}
export function opening(r,now=Date.now()){
 if(!r?.schedule||r.status!=='confirmed'||!r.checked)return null
 const {date,hour}=activityTime(Math.floor(now/60000)),t=Date.parse(date),minute=Math.round(hour*60)
 if(date<r.checked&&!r.validFrom||t-Date.parse(r.checked)>90*dayMS)return null
 const today=intervals(r,date)
 if(!today)return null
 const current=today.find(([a,b])=>minute>=a&&minute<b)
 if(current)return {open:true,label:current[1]===1440?'Otevřeno nonstop':'Otevřeno do '+time(current[1])}
 const state={open:false,label:r.appointment?'Pouze po domluvě':'Zavřeno'}
 for(let n=0;n<8;n++){
  const at=t+n*dayMS,day=new Date(at).toISOString().slice(0,10)
  const slots=n?intervals(r,day):today
  if(!slots||at-Date.parse(r.checked)>90*dayMS)break
  const next=slots.find(([a])=>n||a>minute)
  if(next){
   const when=n===0?'dnes':n===1?'zítra':+day.slice(8)+'. '+ +day.slice(5,7)+'.'
   state.label+=' · otevře '+when+' v '+time(next[0]);state.next=day
   break
  }
 }
 return state
}
