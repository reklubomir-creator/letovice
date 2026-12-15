// Approximate ground positions from the supplied aerial image.
// Platform assignments: https://content.idsjmk.cz/mapa/Uzel-Letovicenamesti.pdf
export const stands=[
 [1,-139.8,-14.2],[2,-152,-18.9],[3,-163.8,-23.45],[4,-175.6,-28],[5,-167.6,-51.7]
]

// Terminal IDs are offset by 100 to avoid collisions with the square.
export const terminalStands=[
 [101,-215.14,-1139.93],[102,-205.16,-1157.14],[103,-195.55,-1173.88],
 [104,-208.77,-1128.36],[105,-199.11,-1144.35],[106,-189.91,-1161.03],
 [107,-221.2,-1153.1],[108,-211.58,-1170.15],[109,-202.38,-1185.93],
 [110,-225,-1123],[111,-221,-1100],[112,-220.81,-1083.37]
]
// Current GTFS stop suffixes differ from public platform numbers.
// Match the actual scheduled line and direction instead of assuming suffix=platform.
export function terminalStandOf(id,line,dest=''){
 const m=/^U12736Z(\d+)$/.exec(id);if(!m)return;
 const z=Number(m[1]);
 if(z>=50||/^[SR]/.test(line))return;
 if(line==='277')return 101;
 if(line==='254')return z===11?107:102;
 if(line==='255')return 103;
 if(line==='271')return z===13?104:111;
 if(line==='273')return 105;
 if(line==='276')return 106;
 if(line==='274')return 108;
 if(line==='275')return 109;
 if(line==='272')return 112;
}

export const number=n=>String(n>=100?n-100:n).padStart(2,'0')
const groups={1:1,2:1,9:1,15:2,8:2,13:3,14:3,16:4,17:4,11:5,12:5,3:5,4:5,5:5,6:5,7:5,18:5,19:5}
export function standOf(id){
 const match=/^U12707Z(\d+)$/.exec(id)
 return match?groups[match[1]]:undefined
}
export function departures(data,stand,day,sec){
 const list=[],start=Date.parse(data.start)/86400000
 if(day<start||day>=Date.parse(data.end)/86400000)return null
 for(const [line,num,dest,calendar,,,,marks,,last] of data.services){
  for(const [i,[id,,time]] of marks.entries()){
   if((stand>=100?terminalStandOf(id,line,dest):standOf(id))!==stand||last&&i===marks.length-1||stand<100&&dest==='Letovice, náměstí')continue
   for(let delta=-1;delta<=1;delta++){
    const wait=delta*86400+time-sec
    if(wait<0||wait>=86400||data.days[calendar][day-start+delta]!=='1')continue
    list.push({line,num,dest,time,wait,tomorrow:sec+wait>=86400})
   }
  }
 }
 return list.sort((a,b)=>a.wait-b.wait).slice(0,6)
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
 const detour=north?[[-137,-39.9],[-144,-44.5],[-153,-46.5],[x,-47.6],[-174,-48.3],[-180,-45.2]]:
 [[-187,-39],bay(-184),bay(x),bay(-136),[-131,-18.8]]
 if(reverse)detour.push([-180,-42],[-174,-43.8],[-160.2,-43.8])
 if(!north&&pts[b][0]===-120.9)detour.push([-126,-20],[-122.5,-25])
 const path=measure([...pts.slice(0,a+1),...detour,...pts.slice(b)])
 const shift=path.len-original.len
 const adjusted=marks.map(m=>[...m.slice(0,3),m===mark?path.d[a+(north?4:3)]:m[3]+(m[3]>=original.d[b]?shift:0),...m.slice(4)])
 const copy=trip.slice();copy[7]=adjusted
 return {path,trip:copy}
}
