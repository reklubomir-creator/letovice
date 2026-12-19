// Approximate ground positions from the supplied aerial image.
import {isRailTrip} from './rail-service.js'
// Platform assignments: https://content.idsjmk.cz/mapa/Uzel-Letovicenamesti.pdf
export const stands=[
 [1,-139.8,-14.2],[2,-152,-18.9],[3,-163.8,-23.45],[4,-175.6,-28],[5,-167.6,-51.7]
]

// Terminal IDs are offset by 100 to avoid collisions with the square.
export const terminalStands=[
 // Rows run from the station side to the river, as in Uzel-Letovicezelst.pdf.
 [101,-221.2,-1153.1],[102,-211.58,-1170.15],[103,-202.38,-1185.93],
 [104,-215.14,-1139.93],[105,-205.16,-1157.14],[106,-195.55,-1173.88],
 [107,-208.77,-1128.36],[108,-199.11,-1144.35],[109,-189.91,-1161.03],
 // 10 is drop-off only on the river side. GTFS has no point for it.
 // 11 (east kerb) and 12 (station side) use GTFS chainage along Nádražní.
 [110,-200.1,-1122.5],[111,-214.35,-1079.93],[112,-216.57,-1017.64]
]
// The three passenger aisles (ways 1132297005/6/3). Set the posts back
// along the edge of each island and leave the crosswalk between shelters.
export const terminalShelters=[
 [-215.9,-1138.4,-189.4,-1184.7],[-209.3,-1126.7,-183.8,-1171.2],[-223.3,-1150.6,-195.6,-1197.7]
].flatMap(([x,y,u,v])=>{
 const L=Math.hypot(u-x,v-y),dx=(u-x)/L,dy=(v-y)/L
 const at=(d,w)=>[x+dx*d-dy*w,y+dy*d+dx*w]
 return [5.5,26.5].map(d=>({
  posts:[0,3.9,7.8].map(t=>at(d+t,-1.3)),
  roof:[at(d-.25,-2.35),at(d+8.05,-2.35),at(d+8.05,-.25),at(d-.25,-.25)]
 }))
})
// IDS JMK stops.txt, platform_code. The suffix is not the platform number.
const terminalCodes={1:2,2:3,3:11,4:11,5:11,6:8,7:9,8:6,9:1,11:7,13:4,14:12,15:5,21:11,31:11}
export function terminalStandOf(id){
 const m=/^U12736Z(\d+)$/.exec(id)
 if(m&&terminalCodes[m[1]])return 100+terminalCodes[m[1]]
}

export const number=n=>String(n>=100?n-100:n).padStart(2,'0')
const groups={1:1,2:1,9:1,15:2,8:2,13:3,14:3,16:4,17:4,11:5,12:5,3:5,4:5,5:5,6:5,7:5,18:5,19:5}
export function standOf(id){
 const match=/^U12707Z(\d+)$/.exec(id)
 return match?groups[match[1]]:undefined
}
export function departures(data,stand,day,sec,delayFor=()=>null){
 const area=stand==='center'||stand==='terminal',terminal=stand==='terminal'||stand>=100
 const list=[],start=Date.parse(data.start)/86400000
 if(day<start||day>=Date.parse(data.end)/86400000)return null
 for(const trip of data.services){
  if(area&&isRailTrip(trip))continue
  const [line,num,dest,calendar,,,,marks,,last]=trip
  for(const [i,[id,,time]] of marks.entries()){
   const platform=terminal?terminalStandOf(id):standOf(id)
   if((area?!platform:platform!==stand)||last&&i===marks.length-1||!terminal&&dest==='Letovice, náměstí')continue
   for(let delta=-1;delta<=1;delta++){
    if(data.days[calendar][day-start+delta]!=='1')continue
    const serviceDay=day+delta,delay=delayFor(trip,serviceDay),wait=delta*86400+time+(delay??0)-sec
    if(wait<0||wait>=86400)continue
    list.push({trip,serviceDay,line,num,dest,time,wait,tomorrow:sec+wait>=86400,...(area?{platform,delay}:{})})
   }
  }
 }
 list.sort((a,b)=>a.wait-b.wait)
 if(!area)return list.slice(0,6)
 const seen=new Map()
 return list.filter(r=>{let ds=seen.get(r.trip);if(!ds)seen.set(r.trip,ds=new Set());if(ds.has(r.serviceDay))return false;ds.add(r.serviceDay);return true}).slice(0,8)
}
// Divert only the bus serving this stop. Keep the timetable distances of
// the rest of the route aligned with the modified polyline.
export function bayRoute(trip,original,measure){
 const marks=trip[7],mark=marks.find(m=>standOf(m[0]))
 if(!mark)return null
 const pts=original.pts
 let n=standOf(mark[0])
 // An eastbound terminating service can finish on the south curb.
 if(n===5&&trip[9]&&trip[7].at(-1)===mark&&trip[0]==='271')n=3
 const north=n===5
 const west=([x,y])=>x===-191.1&&y===-43.8
 const east=([x,y])=>x===-120.9&&y===-37.2||!north&&x===-123.7&&y===-19.3
 const begin=north?east:west,finish=north?west:east
 let a=-1,b=-1
 for(let i=0;i<pts.length;i++){
  if(begin(pts[i]))a=i
  if(a>=0&&finish(pts[i])){
   if(original.d[a]<=mark[3]+.1&&original.d[i]>=mark[3]-.1){b=i;break}
   a=-1
  }
 }
 let reverse=false
 if(north&&b<0){
  a=pts.findIndex((p,i)=>east(p)&&original.d[i]<mark[3]&&mark[3]-original.d[i]<60)
  b=pts.findIndex((p,i)=>east(p)&&original.d[i]>mark[3]&&original.d[i]-mark[3]<60)
  reverse=true
 }
 if(a<0||b<0||original.d[b]-original.d[a]>105)return null
 const x=stands[n-1][1]+(north?4:-3)
 const bay=u=>[u,-36.6+(u+183.7)*.385]
 const detour=north?[[-137,-39.9],[-144,-42.25],[-153,-45.30],[x,-47.6],[-174,-48.3],[-180,-45.2]]:
 [[-187,-39],bay(-184),bay(x),bay(-136),[-131,-18.8]]
 if(reverse)detour.push([-180,-42],[-174,-43.8],[-160.2,-43.8])
 if(!north&&pts[b][0]===-120.9)detour.push([-126,-20],[-122.5,-25])
 const path=measure([...pts.slice(0,a+1),...detour,...pts.slice(b)])
 const shift=path.len-original.len
 const adjusted=marks.map(m=>[...m.slice(0,3),m===mark?path.d[a+(north?4:3)]:m[3]+(m[3]>=original.d[b]?shift:0),...m.slice(4)])
 const copy=trip.slice();copy[7]=adjusted
 return {path,trip:copy}
}
