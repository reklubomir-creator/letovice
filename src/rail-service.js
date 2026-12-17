// Explicit GTFS mode for new imports, exact known IDS JMK legacy lines only.
export const isRailTrip=trip=>trip[11]?.mode?trip[11].mode==='rail':['S2','S22','R19'].includes(trip[0])

const letoviceStation=/^-SR70ST?-CZ-34725(?:-|$)/
export function nationalRailBoard(data){
 const trips=data.services.filter(trip=>trip[11]?.source==='CZPTT'&&isRailTrip(trip))
 const stationOnPath=new Map()
 for(const trip of trips){
  const stop=trip[7].find(mark=>letoviceStation.test(mark[0]))
  if(stop)stationOnPath.set(trip[4],stop[3])
 }
 const services=[]
 for(const trip of trips){
  const [line,num,dest,calendar,path,,,marks,,,operator,meta]=trip
  const stop=marks.find(mark=>letoviceStation.test(mark[0]))
  let event
  if(stop)event={arrival:stop[1],departure:stop[2],estimated:false}
  else{
   // Interpolate at the station's along-track position between the same
   // timetable marks the map uses. Never publish map entry as station time.
   const distance=stationOnPath.get(path)
   const next=marks.findIndex(mark=>mark[3]>distance)
   if(next<1)continue
   const from=marks[next-1],to=marks[next]
   const passage=Math.round(from[2]+(to[1]-from[2])*(distance-from[3])/(to[3]-from[3]))
   event={arrival:passage,departure:passage,estimated:true}
  }
  services.push({trip,line,num,dest,operator,category:meta.category||line,train:true,scheduleSource:'CZPTT',calendar,event})
 }
 const start=Date.parse(data.start)/86400000
 return (day,sec,active=[])=>{
  const rows=[]
  const now=day*86400+sec
  for(const reference of services){
   for(const serviceDay of [day-1,day,day+1]){
    if(data.days[reference.calendar]?.[serviceDay-start]!=='1')continue
    const time=serviceDay*86400+reference.event.departure
    if(time>=now+86400)continue
    if(time<now&&!active.some(run=>run.trip===reference.trip&&run.serviceDay===serviceDay))continue
    rows.push({...reference,serviceDay,time,tomorrow:time>=(day+1)*86400})
   }
  }
  return rows.sort((a,b)=>a.time-b.time||String(a.num).localeCompare(String(b.num),'cs',{numeric:true}))
 }
}

// Typological approximations, never actual consists; preserve legacy counts.
export function trainComposition(run){
 if(run.line==='R19')return 5
 if(run.line==='S2')return 4
 if(run.line==='S22')return 2
 const category=run.category||run.line
 if(category==='rj')return 7
 if(category==='RJ')return 6
 if(category==='LE')return 5
 if(['EC','IC','Ex','EN','NJ'].includes(category))return 7
 if(category==='R')return 5
 if(category==='Os'||category==='Sp')return 3
 return 4
}
