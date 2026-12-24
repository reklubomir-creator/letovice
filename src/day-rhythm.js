// Illustrative daily activity, in local Prague time, not measured occupancy.
import {schoolDay} from './school-calendar.js'
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',hour:'2-digit',minute:'2-digit',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23'})
export function activityTime(epochMinute=Math.floor(Date.now()/60000),mode='auto'){
 const p=Object.fromEntries(clock.formatToParts(new Date(epochMinute*60000)).map(x=>[x.type,x.value]))
 return {...schoolDay(p.year+'-'+p.month+'-'+p.day),hour:({den:12,vecer:18,noc:2})[mode]??(+p.hour+ +p.minute/60)}
}
// One-off, user-directed illustrative Christmas Eve 2026 scene, based on actual Prague time.
export const isChristmasEve=a=>a?.date==='2026-12-24'
export const christmasEveAtHome=a=>isChristmasEve(a)&&a.hour>=19.75
export const christmasEveFamilyTime=a=>isChristmasEve(a)&&a.hour>=16&&!christmasEveAtHome(a)
export function simulatedRoadRate(calendar,hour,group){
 if(isChristmasEve(calendar))return hour>=16?(group===2?.12:.07):hour>=14?.25:.55
 return calendar.holiday?.55:calendar.vacation&&!calendar.weekend&&((hour>=6&&hour<=8)||(hour>=12&&hour<=16))?.78:1
}
export function lateThroughTrafficMinimum(calendar,hour){
 return hour>=22||hour<5?(isChristmasEve(calendar)&&hour>=16?8:60):0
}
export function dailyCurve(hour,points){
 const h=((hour%24)+24)%24
 for(let i=1;i<points.length;i++){
  const [a,x]=points[i-1],[b,y]=points[i]
  if(h<=b){const f=(h-a)/(b-a);return x+(y-x)*f}
 }
 return points.at(-1)[1]
}
export function stableRoll(...keys){
 let h=2166136261
 for(const key of keys)for(const ch of String(key)+'|')h=Math.imul(h^ch.charCodeAt(0),16777619)
 h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);h^=h>>>16
 return (h>>>0)/4294967296
}
const home=[[0,.055],[1,.018],[4,.018],[5,.025],[6,.23],[7,.48],[8,.25],[9,.10],[13,.08],[15,.17],[16,.36],[18,.72],[20,.82],[21,.64],[22,.36],[23,.13],[24,.055]]
const shop=[[0,.005],[5,.005],[6,.22],[8,.92],[18,.92],[20,.55],[21,.05],[22,.005],[24,.005]]
const work=[[0,.005],[5,.005],[7,.48],[8,.88],[15,.88],[17,.20],[19,.02],[24,.005]]
const always=[[0,.32],[5,.32],[8,.85],[17,.85],[23,.32],[24,.32]]
export function windowRate(kind,hour,weekend=false,level=0){
 if(['garage','utility','shed','barn','industrial','warehouse'].includes(kind))return 0
 if(['church','chapel','small-sacred','castle'].includes(kind))return .015
 if(['hospital','station','bus','firestation','monastery'].includes(kind))return dailyCurve(hour,always)
 if(['school','primary','arts','library','town','capkova','nursery-komenskeho','nursery-trebetinska','letokruh','office','civic','commercial'].includes(kind))return dailyCurve(hour,work)*(weekend?.18:1)
 if(['albert','penny','coop','retail','supermarket','shop'].includes(kind)||level===0&&['arcade','wine','bread','cake','ice','mas7','mas9','mas11'].includes(kind))return dailyCurve(hour,shop)
 return dailyCurve(hour,home)
}
export function deepNight(hour){return hour>=0&&hour<5}
export function pickNightWindows(id,keys){
 const n=1+Math.floor(stableRoll(id,'night-count')*3)
 return new Set(keys.slice().sort((a,b)=>stableRoll(id,a,'night')-stableRoll(id,b,'night')).slice(0,n))
}
export function litWindow(id,kind,edge,column,level,activity,light,nightSet){
 const h=activity.hour,key=edge+':'+column+':'+level
 if(kind==='apartments'&&deepNight(h))return !!nightSet?.has(key)
 const closed=activity.holiday||activity.weekend||!!activity.vacation&&['school','primary','arts'].includes(kind)
 const rate=windowRate(kind,h,closed,level)
 return stableRoll(id,key,'window')<rate*(light<.1?.18:Math.min(1,.32+light))
}
const curves={
 residential:[[0,.96],[5,.96],[6,.84],[8,.46],[10,.42],[14,.48],[16,.68],[18,.88],[21,.98],[24,.96]],
 station:[[0,.08],[4,.09],[6,.65],[8,.96],[14,.93],[16,.77],[18,.40],[21,.13],[24,.08]],
 retail:[[0,.025],[5,.025],[7,.22],[9,.57],[12,.72],[14,.81],[16,.97],[18,.90],[20,.35],[22,.025],[24,.025]],
 centre:[[0,.10],[5,.10],[7,.38],[9,.65],[12,.75],[15,.89],[17,.95],[19,.58],[22,.17],[24,.10]],
 work:[[0,.07],[5,.09],[7,.55],[9,.87],[14,.83],[16,.50],[18,.16],[21,.07],[24,.07]],
 pool:[[0,.02],[8,.04],[12,.10],[16,.17],[20,.04],[24,.02]],
 cemetery:[[0,.02],[7,.05],[10,.28],[15,.38],[18,.10],[21,.02],[24,.02]],
 depot:[[0,.98],[5,.95],[7,.35],[10,.52],[15,.40],[19,.75],[22,.98],[24,.98]],
 truck:[[0,.97],[5,.95],[8,.65],[15,.65],[19,.87],[22,.97],[24,.97]],
 general:[[0,.22],[5,.22],[8,.52],[12,.66],[16,.73],[19,.48],[22,.25],[24,.22]]
}
export function parkingRate(kind,hour,weekend=false){
 let rate=dailyCurve(hour,curves[kind]||curves.general)
 if(weekend){
  if(kind==='residential'&&hour>=8&&hour<17)rate=Math.min(.94,rate+.22)
  if(kind==='station'||kind==='work')rate*=.50
  if(kind==='retail'&&hour>=8&&hour<15)rate=Math.min(.98,rate+.13)
 }
 return rate
}

export function schoolRush(activity,kind='school'){
 const {hour:h,schoolOpen,preschoolOpen,vacation}=activity
 if(kind==='preschool'){
  if(!preschoolOpen)return 0
  return dailyCurve(h,[[0,0],[6,0],[6.5,.65],[7.5,1],[8.5,.08],[11,.02],[12,.55],[13,.12],[14,.35],[15,1],[16,.95],[17,0],[24,0]])*(vacation?.35:1)
 }
 if(!schoolOpen)return 0
 if(kind==='arts')return dailyCurve(h,[[0,0],[12,0],[13,.35],[15,1],[17,.85],[19,0],[24,0]])
 return dailyCurve(h,[[0,0],[6.25,0],[7,.65],[7.75,1],[8.25,.04],[11.3,.04],[12,.65],[13,1],[14.5,.9],[15.5,.65],[16.5,.15],[17.5,0],[24,0]])
}
export function pedestrianActivity(activity,kind=null){
 const h=activity.hour,off=activity.weekend||activity.holiday
 if(christmasEveAtHome(activity))return {rate:0,rush:0,extra:0,childChance:0}
 const general=christmasEveFamilyTime(activity)?.16:isChristmasEve(activity)&&h>=21?.025:dailyCurve(h,off?[[0,.015],[6,.015],[8,.17],[10,.65],[12,.78],[16,.95],[19,.5],[22,.08],[24,.015]]:[[0,.015],[4,.015],[5.5,.18],[6.5,.72],[7.5,1],[9,.53],[12,.65],[14,.88],[16,1],[18,.7],[20,.35],[22,.08],[24,.015]])
 const rush=kind?schoolRush(activity,kind):0
 return {rate:Math.min(1,general+ rush*.75),rush,extra:Math.ceil(rush*5),childChance:kind==='preschool'?.45:.76}
}
export function playActivity(activity){
 const h=activity.hour
 // Outdoor children's games never run at night or during morning school rush.
 if(h<8||h>=18||isChristmasEve(activity)&&h>=16)return 0
 if(activity.schoolOpen)return dailyCurve(h,[[0,0],[12,0],[13,.2],[14,.65],[15,1],[16.5,.75],[17.5,.1],[18,0],[24,0]])
 return dailyCurve(h,[[0,0],[8,0],[9,.4],[10,.9],[12,.7],[14,1],[16.5,.85],[17.5,.1],[18,0],[24,0]])
}
