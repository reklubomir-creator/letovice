import {ownVisualOpacity} from './own-gps-motion.js'
import {isRailTrip,nationalRailBoard,trainComposition} from './rail-service.js'
import {trafficStep} from './performance.js'
import {networkMatcher,routeRules,routeSpeed,railSpeedProfile,sharedSwitches,switchLimit,switchSpawnClear} from './osm-traffic.js'
import {loadRailSignals,signalAspect,drawRailSignal} from './rail-signals.js'
import {bayRoute,departures} from './square-stops.js'
import {alignment,coach} from './rail.js'
import {roadPose,vehiclePose,roadIndex,walkerBox,laneMatcher} from './road-collision.js'
import {chooseTrack,advanceTrain,timeAtPosition,trainLength,forecastConflict} from './rail-dispatch.js'
import {crossingGateSigns,gateGeometry} from './topology.js'
import {panel,faceView,approachNormal} from './oriented-props.js'
import {crossingTrackRange,crossingTrainWindow,crossingStates,crossingLights} from './crossing.js'
import {routeGates,advanceRoad} from './road-traffic.js'
import {emergencyTrips} from './vehicle-life.js'
import {isEmergency,emergencyApproach} from './emergency-priority.js'
import {along,coords,distancePath,clamp,random} from './geo.js'
import {passengerStops,delayReport} from './timetable.js'
import {connectKordis} from './kordis.js'
import {updateGpsMotion,playbackLag} from './gps-motion.js'
import {observeQueue,stepQueue,queueSpeedCap} from './gps-queue.js'
import {schoolDay} from './school-calendar.js'
import {simulatedRoadRate,lateThroughTrafficMinimum} from './day-rhythm.js'
const prague=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
export function clockAt(ms){
 const [date,t]=prague.format(ms).split(' ')
 const [h,m,s]=t.split(':').map(Number)
 return [Date.parse(date)/86400000,h*3600+m*60+s+ms%1000/1000]
}
export const hm=t=>[Math.floor(t/3600)%24,Math.floor(t/60)%60].map(x=>String(x).padStart(2,'0')).join(':')
const week=[.18,.12,.1,.12,.27,.87,1.67,1.93,1.51,1.31,1.36,1.39,1.37,1.45,1.65,1.84,1.87,1.66,1.28,.96,.72,.56,.4,.26]
export function intensity(day,h){
 return (day+4)%7%6===0?(.16+1.12*Math.exp(-((h-14)**2)/42)):week[h]
}
export function scheduled(data,day,sec,lookahead=0,grace=0,trainGrace=0){
 let out=[]
 for(let a=-1;a<=1;a++){
  const t=sec-a*86400,i=day+a-Date.parse(data.start)/86400000
  for(const trip of data.services){
   if(data.days[trip[3]][i]!=='1')continue
   const [line,num,dest,,,,,marks,first,last]=trip
   const train=isRailTrip(trip),meta=trip[11]||{}
   // GTFS may include a lengthy layover after the last passenger arrival.
   const start=marks.length>1&&first?marks[0][2]:marks[0][1]
   const end=marks.length>1&&last?marks.at(-1)[1]:marks.at(-1)[2]
   const enter=trip[5]+start-marks[0][1],exit=trip[6]+end-marks.at(-1)[2]
   if(t<enter-lookahead||t>exit+16+(train?trainGrace:grace))continue
   const empty=first&&t<start-90||last&&t>end+90
   out.push({trip,t,line,num,dest,train,empty,enter,exit,next:marks.find(m=>m[2]>=t),start,end,operator:trip[10]||'',category:meta.category||line,scheduleSource:meta.source||'IDS JMK',estimatedPassage:!!meta.estimatedPassage,serviceDay:day+a})
  }
 }
 return out
}
export function position(run,len){
 const {trip,t}=run,stops=trip[7]
 let last=0,departure=run.enter
 for(const [,arr,dep,d]of stops){
  const arrival=trip[8]&&last===0?run.start-90:arr
  if(t<arrival)return last+(d-last)*clamp((t-departure)/Math.max(1,arrival-departure),0,1)
  if(t<=Math.min(dep,run.end))return d
  last=d;departure=dep
 }
 if(trip[9])departure=run.end+90
 if(t>run.exit)return len+(t-run.exit)*14
 return last+(len-last)*clamp((t-departure)/Math.max(1,run.exit-departure),0,1)
}
// A timetable row can outlive a simulation frame. Resolve its exact service
// against the current frame, never another vehicle on the same line.
export function findLiveRun(live,reference){
 return (live||[]).find(v=>v.trip===reference.trip&&v.serviceDay===reference.serviceDay&&Array.isArray(v.xy)&&v.xy.slice(0,2).every(Number.isFinite))||null
}
const stopNumber=mark=>Number(/^U(\d+)/.exec(mark[0])?.[1])
export function matchKordis(runs,fixes,routeFor,now){
 const candidates=[]
 for(const run of runs){
  if(run.scheduleSource==='CZPTT')continue
  for(const f of fixes){
   if(f.train!==run.train||f.line!==String(run.line).toUpperCase())continue
   // The simulation retains completed trips for traffic queues. Do not assign
   // a new report to a previous run simply because it shared this road.
   const late=(f.delay??0)*60
   const observed=run.t-(now-f.stamp)/1000-late
   // The scheduled terminus may already have passed while a delayed service
   // is still carrying passengers. Never match an actual deadhead movement.
   if(run.empty&&!(run.trip[9]&&run.t>run.end+90&&late>0&&observed<=run.end+90))continue
   if(observed<run.enter-90||observed>run.exit+90)continue
   const {path,trip}=routeFor(run)
   const expected=position({...run,trip,t:observed},path.len)
   const marks=trip[7]
   const stopPenalty=(f.finalStop>0&&trip[9]&&f.finalStop!==stopNumber(marks.at(-1))?60:0)
    +(f.lastStop>0&&!marks.some(m=>stopNumber(m)===f.lastStop)?15:0)
   let best=null
   for(let i=1;i<path.pts.length;i++){
    const a=path.pts[i-1],b=path.pts[i],dx=b[0]-a[0],dy=b[1]-a[1]
    const len2=dx*dx+dy*dy
    if(!len2)continue
    const t=clamp(((f.xy[0]-a[0])*dx+(f.xy[1]-a[1])*dy)/len2,0,1)
    const dist=Math.hypot(f.xy[0]-a[0]-t*dx,f.xy[1]-a[1]-t*dy)
    if(dist>(run.train?65:45))continue
    const bearing=Math.atan2(dx,-dy)*180/Math.PI
    const angle=Number.isFinite(f.bearing)?Math.abs(((bearing-f.bearing+540)%360)-180):0
    if(angle>100)continue
    const at=path.d[i-1]+t*(path.d[i]-path.d[i-1])
    const score=dist+angle*.2+Math.abs(at-expected)*.025+stopPenalty
    if(!best||score<best.score)best={run,f,score,at,offset:at-expected,late}
   }
   if(best)candidates.push(best)
  }
 }
 const used=new Set(),matched=new Map()
 for(const c of candidates.sort((a,b)=>a.score-b.score)){
  if(used.has(c.f.id)||matched.has(c.run.trip))continue
  used.add(c.f.id)
  matched.set(c.run.trip,c)
 }
 return matched
}

// Advance from the time of the observation, not the current frame. Otherwise
// subtracting the current timetable distance on every frame freezes the vehicle.
export function correctedPosition(run,len,time,fix){
 const at=position({...run,t:time-(fix?.late??0)},len)
 return fix?Math.max(0,at+fix.offset):at
}

export function movement(M,data,vehicle,gps=connectKordis(M)){
 let fixes=new Map(),railSignals=[]
 M.railSignalInfo={source:'loading',count:0}
 loadRailSignals(M.data.tracks,(signals,source,meta={})=>{railSignals=signals;M.railSignalInfo={source,count:signals.length,...meta}},M.osmRailData)
 const transport=M.osmTransport||{},applyRoadRules=routeRules(transport.roads,transport.restrictions),matchRail=networkMatcher(transport.railways),switches=sharedSwitches(M.data.tracks,transport.switches),railLengths=M.data.tracks.map(t=>t.len)
 M.osmTrafficInfo={roads:Object.keys(transport.roads||{}).length,restrictions:transport.restrictions?.length||0,railways:Object.keys(transport.railways||{}).length,switches:transport.switches?.length||0,shared:switches.length}
 const followingCache={}
 const paths=new Map(),geometry=new Map(),rails=new Map(),gates=new Map(),states=new Map(),tripIds=new Map(data.services.map((v,i)=>[v,i]))
 let previousFrame=null,gpsRevision
 const trainStates=new Map(),pendingRoad=new Map(),gpsMotion=new Map(),retiredRoad=new Set(),deferredRoad=new Map()
 const queues=new Map()
 const runKey=run=>tripIds.get(run.trip)+':'+run.serviceDay
 const reverseOf=run=>data.paths[run.trip[4]][1]<0
 const preferredOf=run=>reverseOf(run)?0:1
 const countOf=trainComposition
 function trainPath(id,lane){
  const reverse=data.paths[id][1]<0,trackId=lane??(reverse?0:1),key=trackId+':'+reverse
  if(!rails.has(key)){
   const track=M.data.tracks[trackId]
   rails.set(key,railSpeedProfile(alignment(reverse?distancePath(track.pts.slice().reverse()):track,M.height),matchRail))
  }
  return rails.get(key)
 }
 function targetFor(run,lane){
  const base=trainPath(run.trip[4]),track=trainPath(run.trip[4],lane)
  const model=gpsMotion.get(runKey(run))
  return time=>(model?model.target(time):position({...run,t:time},base.len))*track.len/base.len
 }
 const matchLane=laneMatcher(M.data?.lines,transport.roads)
 const roundaboutArcs=(M.data?.lines||[]).filter(l=>[37200905,1582479118,1582479119,1582479120].includes(l.id))
 const markRoad=l=>{l.roundaboutArcs=roundaboutArcs;l.priorityCrossings=M.data.transport?.zebras||[];return applyRoadRules(matchLane(l))}
 const geometryOf=id=>{
  if(!geometry.has(id))geometry.set(id,distancePath(coords(data.paths[id])))
  return geometry.get(id)
 }
 const road=id=>{
  if(!paths.has(id))paths.set(id,markRoad(geometryOf(id)))
  return paths.get(id)
 }
 // Use the very same stop distances and geometry for matching and drawing.
 const busRoutes=new WeakMap()
 function routeFor(run){
  const trip=run.trip
  if(run.train)return {path:trainPath(trip[4]),trip}
  if(!busRoutes.has(trip)){
   const original=road(trip[4])
   const bay=bayRoute(trip,original,distancePath)
   if(bay)markRoad(bay.path)
   busRoutes.set(trip,bay?{...bay,key:trip}:{path:original,trip,key:trip[4]})
  }
  return busRoutes.get(trip)
 }
 M.passengerStops=trip=>passengerStops(data,tripIds.get(trip))
 const railBoard=nationalRailBoard(data)
 M.nationalRailBoard=()=>railBoard(...clockAt(Date.now()),(M.live||[]).filter(run=>!run.empty&&run.xy))
 M.squareDepartures=n=>{
  const now=Date.now()
  return departures(data,n,...clockAt(now),(trip,serviceDay)=>
   delayReport(findLiveRun(M.live,{trip,serviceDay}),now).seconds)
 }
 let cars=[],key,live=[],signalRuns=[],stamp,now=Date.now(),day,sec
 let emergencyRoutes
 const emergencyPolicePaths=new WeakMap()
 const crossingRanges=new Map(),crossingWindows=new WeakMap()
 function windowsFor(run,crossings,lane){
  let cache=crossingWindows.get(run.trip)
  if(!cache){cache=new Map();crossingWindows.set(run.trip,cache)}
  const fix=fixes.get(run.trip),model=gpsMotion.get(runKey(run))
  if(cache.has(lane)&&cache.get(lane).report===model)return cache.get(lane).windows
  const track=trainPath(run.trip[4],lane),count=countOf(run)
  if(!crossingRanges.has(track))crossingRanges.set(track,crossings.map(z=>crossingTrackRange(z,track)))
  const windows=crossingRanges.get(track).map(range=>crossingTrainWindow(range,count,targetFor(run,lane),run.enter,run.exit+(fix?.late??0)+(model?playbackLag+90:0)))
  cache.set(lane,{windows,report:model});return windows
 }
 function hourly(d,h){
  const r=random((d*24+h)*13179)
  const calendar=schoolDay(new Date(d*86400000).toISOString().slice(0,10))
  for(const [id,daily,group]of data.drives){
   // Regular nights retain the I/43 floor; the one-off Christmas Eve scenario is much quieter.
   const base=daily*intensity(d,h)*simulatedRoadRate(calendar,h,group)/24
   const count=group===2?Math.max(lateThroughTrafficMinimum(calendar,h),base):base
   const n=Math.floor(count+r())
   for(let j=0;j<n;j++){
    const start=(h+(j+.1+.8*r())/n)*3600+(d-day)*86400
    const truck=r()<(group===2?.18:.09)
    const speed=(group===2?13.4:10.1)*(.87+.16*r()),color=Math.floor(r()*600)
    const municipal=truck&&!calendar.holiday&&!calendar.weekend&&h>=7&&h<15&&color%13===1
    const kind=truck&&group===2&&color%3===0?'semi':municipal&&color%3!==2?['hook','container'][color%3]:undefined
    cars.push({id,start,speed:kind==='semi'?speed*.90:speed,color,truck,kind})
   }
  }
  if(!emergencyRoutes)emergencyRoutes=[...new Set(data.drives.map(v=>v[0]))].filter(id=>geometryOf(id).pts.some(([x,y])=>Math.hypot(x,y)<350))
  for(const e of emergencyTrips(d,h,emergencyRoutes).filter(e=>e.kind!=='police')){
   const start=h*3600+e.minute*60+(d-day)*86400
   cars.push({id:e.id,start,speed:e.speed,color:0,truck:e.kind==='fire',kind:e.kind,active:e.active})
  }
 }
 M.upcoming=()=>scheduled(data,day,sec,7200).filter(v=>v.end>=v.t&&v.start>v.t).sort((a,b)=>a.start-a.t-b.start+b.t)
 M.stopNames=data.stops
 return (parkedDraws=[],walkers=[],walk=null,police=[])=>{
  // With reduced motion, refresh a still frame when a GPS batch arrives.
  const changed=gpsRevision!==M.gpsRevision
  if(M.config.motion||changed||Date.now()-now>90000)now=Date.now()
  if(changed||stamp!==Math.floor(now/1000)){
   gpsRevision=M.gpsRevision
   stamp=Math.floor(now/1000);[day,sec]=clockAt(now)
   live=scheduled(data,day,sec,0,1800,1800)
   signalRuns=scheduled(data,day,sec,20,0,20).filter(r=>r.train)
   fixes=matchKordis(live,gps(now),routeFor,now)
   const active=new Set(live.map(runKey))
   for(const k of gpsMotion.keys())if(!active.has(k))gpsMotion.delete(k)
   for(const run of live){
    const fix=fixes.get(run.trip),k=runKey(run),old=gpsMotion.get(k)
    if(!run.train&&(fix||queues.has(k))){
     const route=routeFor(run),entry=queues.get(k)||{cars:[],base:0}
     entry.observation=observeQueue(entry.observation,fix?{id:fix.f.id,stamp:fix.f.stamp,at:fix.at}:null,route.trip[7].map(m=>m[3]),route.path.len,now)
     entry.path=route.path;entry.key=route.key;entry.stops=route.trip[7].map(m=>m[3])
     queues.set(k,entry)
    }
    if(!fix&&!old)continue
    if(fix)run.empty=false
    const route=routeFor(run)
    // Align timetable fallback to the reported passenger delay while a fix
    // exists. Without one, transition smoothly back to the published plan.
    const schedule=t=>position({...run,trip:route.trip,t:t-(fix?.late??0)},route.path.len)
    const model=updateGpsMotion(old,run,fix,now,schedule,run.train?45:18)
    if(model===old)continue
    gpsMotion.set(k,model)
    if(fix&&!old){
     // First acquisition only: a service may have been far from the plan.
     const at=model.target(run.t),busKey='bus:'+k
     if(run.train){
      const state=trainStates.get(k)
      if(state&&(state.done||Math.abs(state.at-at)>150))trainStates.delete(k)
     }else{
      const state=states.get(busKey)
      if(state&&Math.abs(state.d-at)>80)states.delete(busKey)
      pendingRoad.delete(busKey)
     }
    }
   }
   for(const [k,q] of queues)if(!active.has(k)){if(q.observation)q.observation.active=false;if(!q.cars.some(Boolean))queues.delete(k)}
   const hour=Math.floor(sec/3600)
   if(key!==day*24+hour){
    key=day*24+hour;cars=[]
    retiredRoad.clear()
    for(let i=hour-1;i<=hour;i++)hourly(day+(i<0?-1:0),(i+24)%24)
   }
  }
  M.vehicleHits=[];M.live=[]
  const time=Math.floor(sec)+now%1000/1000,absolute=day*86400+time
  const dt=previousFrame==null?0:Math.max(0,(now-previousFrame)/1000)
  if(dt>15){followingCache.remaining=0;followingCache.caps=null;states.clear();trainStates.clear();pendingRoad.clear();for(const q of queues.values())q.cars=[]}
  previousFrame=now
  const step=trafficStep(dt),crossings=M.data.transport?.crossings||[]
  const draws=[]
  const depth=([x,y])=>-M.cam.S*x+M.cam.C*y
  const queue=(p,draw)=>draws.push({depth:depth(p),draw})
  for(const item of parkedDraws)queue(item.p,item.draw)
  const trainRuns=live.filter(r=>r.train)
  const trainsByKey=new Map(trainRuns.map(run=>[runKey(run),run]))
  const activeKeys=new Set(trainsByKey.keys())
  for(const [k,s] of trainStates)if(!activeKeys.has(k))trainStates.delete(k)
  // Existing reservations move first, front to back in each direction.
  const reservations=[...trainStates.values()].sort((a,b)=>b.at-a.at)
  for(const s of reservations){
   if(s.done)continue
   const run=trainsByKey.get(s.key)
   if(!run)continue
   const track=trainPath(run.trip[4],s.track)
   const clock=Math.floor(run.t)+now%1000/1000
   if(gpsMotion.has(s.key))s.time=clock-step
   const others=reservations.filter(o=>o!==s&&!o.done)
   advanceTrain(s,others,targetFor(run,s.track),step,track.len,clock,gpsMotion.has(s.key)?45:routeSpeed(track,s.at,45),switchLimit(s,others,switches,railLengths))
   if(s.at-(s.count-1)*18-8.7>track.len)s.done=true
  }
  // Prefer a free parallel track when the normal track is occupied.
  for(const run of trainRuns.sort((a,b)=>a.enter-b.enter)){
   const k=runKey(run)
   if(trainStates.has(k))continue
   const preferred=preferredOf(run),reverse=reverseOf(run),count=countOf(run)
   const lengths=[0,1].map(i=>trainPath(run.trip[4],i).len)
   const t=Math.floor(run.t)+now%1000/1000,desired=targetFor(run,preferred)(t)
   if(desired>lengths[preferred]+trainLength(count))continue
   const reserved=[...trainStates.values()].filter(o=>!o.done),predict=targetFor(run,preferred)
   const avoid=reserved.some(o=>{
    if(o.track!==preferred||o.reverse!==reverse)return false
    const other=trainsByKey.get(o.key)
    if(!other)return false
    const target=targetFor(other,o.track)
    return forecastConflict(dt=>predict(t+dt),count,dt=>Math.max(o.at,target(o.time+dt)),o.count,Math.min(600,Math.max(0,run.exit-t+60)))
   })
   const choice=chooseTrack(reserved,preferred,reverse,desired,count,lengths,avoid)
   if(!choice||!switchSpawnClear({...choice,reverse,count},reserved,switches,railLengths))continue
   const target=targetFor(run,choice.track)
   trainStates.set(k,{key:k,track:choice.track,reverse,count,at:choice.at,time:choice.at>=target(t)-.001?t:timeAtPosition(target,run.enter,t,choice.at)})
  }
  const windows=crossings.map(()=>[])
  const trainSignals=new Map(signalRuns.map(run=>[runKey(run),run]))
  for(const run of trainRuns)if(trainStates.has(runKey(run)))trainSignals.set(runKey(run),run)
  for(const [k,run] of trainSignals){
   const state=trainStates.get(k)
   if(state?.done)continue
   const t=state?.time??(Math.floor(run.t)+now%1000/1000),lane=state?.track??preferredOf(run)
   windowsFor(run,crossings,lane).forEach((w,k)=>{if(w)windows[k].push([w[0]-t,w[1]-t])})
  }
  const signals=crossingStates(crossings,windows,0),closed=new Set(signals.flatMap((s,k)=>s.blocked?[k]:[]))
  const items=[],seen=new Set(),spawnIndex=roadIndex()
  for(const [id,s] of states)if(s.l&&s.d<=s.l.len)spawnIndex.put(id,roadPose(s.l,s.d,s.half,s.width,s.lateral||0))
  for(const w of walkers)spawnIndex.put(w,walkerBox(w.p,w.r))
  const bodies=walk?roadIndex():null,approach=walk?roadIndex():null
  function enqueue(id,pathId,l,target,initialTime,half,maxSpeed,draw,gps=false,bus=false,emergency=false){
   if(retiredRoad.has(id))return
   if(deferredRoad.has(id)){
    if(!gps&&now<deferredRoad.get(id))return
    deferredRoad.delete(id)
   }
   if(!gates.has(pathId))gates.set(pathId,routeGates(l,crossings))
   let state=states.get(id)
   const width=half>=2.95?1.21:.99
   seen.add(id)
   if(!state){
    const start=pendingRoad.get(id)??initialTime
    const d=target(start)
    if(d>l.len){pendingRoad.delete(id);return}
    if(!spawnIndex.free(roadPose(l,d,half,width),id)){pendingRoad.set(id,start);return}
    pendingRoad.delete(id)
    state={time:start,d,speed:maxSpeed,l,half,width};states.set(id,state)
    spawnIndex.put(id,roadPose(l,d,half,width))
   }
   if(state.d>l.len)return
   items.push({id,state,gates:gates.get(pathId),target,half,width,maxSpeed,draw,l,gps,bus,emergency})
  }
  for(const {id,start,speed,color,truck,kind,active}of cars){
   const age=time-start
   if(age<0)continue
   const key='car:'+id+':'+Math.round((day*86400+start)*1000)
   // Finished timetable entries never need expensive lane/rule matching.
   if(age*speed>geometryOf(id).len&&!states.has(key)&&!pendingRoad.has(key))continue
   const l=road(id)
   if(!['ambulance','fire','police'].includes(kind)&&l.osmRules?.reasons.length)continue
   enqueue(key,id,l,t=>Math.max(0,t*speed),age,kind==='semi'?8.1:kind==='ambulance'?2.95:truck?4.05:2.13,speed,(d,st)=>vehicle(M,l,d,1,color,false,false,false,null,truck,{kind,active,now,speed,lateral:st.lateral,maneuverSignal:st.maneuverSignal}),false,false,isEmergency(kind,active))
  }
  for(const v of police){
   const emergency=isEmergency(v.extra.kind,v.extra.active)
   let l=v.path
   if(emergency){if(!emergencyPolicePaths.has(l))emergencyPolicePaths.set(l,markRoad(distancePath(l.pts)));l=emergencyPolicePaths.get(l)}
   const speed=l.len/v.period,heavy=v.extra.kind==='refuse'
   enqueue(v.tripId,v.tripId,l,t=>Math.min(l.len,Math.max(0,t*speed)),v.age,heavy?4.05:2.13,Math.max(speed,1),(d,st)=>vehicle(M,l,d,1, heavy?v.id:1,false,false,false,null,heavy,{...v.extra,now,speed,lateral:st.lateral,maneuverSignal:st.maneuverSignal}),false,false,emergency)
  }
  for(const run of live){
   run.t=Math.floor(run.t)+now%1000/1000
   if(!run.train){
    const {path:l,trip,key}=routeFor(run)
    const fix=fixes.get(run.trip),adjusted={...run,trip},k='bus:'+runKey(run),model=gpsMotion.get(runKey(run))
    const state=states.get(k)
    if(model){if(state)state.time=run.t-step;else pendingRoad.delete(k)}
    enqueue(k,key,l,model?model.target:t=>position({...adjusted,t},l.len),run.t,5.2,18,(d,st)=>{
     run.xy=along(l,d);run.gpsFix=fix?.f||null;run.focusUp=0;run.delay=Math.max(0,Math.round(run.t-st.time));run.next=run.trip[7].find(m=>m[2]>=st.time-(fix?.late??0));M.live.push(run)
     vehicle(M,l,d,1,1,false,true,true,run,false,{now,speed:18,lateral:st.lateral,maneuverSignal:st.maneuverSignal})
    },!!fix,true)
    continue
   }
   const state=trainStates.get(runKey(run))
   if(!state||state.done)continue
   const track=trainPath(run.trip[4],state.track),{at,count}=state
   const focusAt=at<=track.len?at:Array.from({length:count},(_,j)=>at-j*18).find(d=>d>=0&&d<=track.len)
   if(focusAt!=null&&focusAt>=0){run.xy=along(track,focusAt);run.gpsFix=fixes.get(run.trip)?.f||null;run.focusUp=0;run.delay=Math.max(0,Math.round(run.t-state.time));run.next=run.trip[7].find(m=>m[2]>=state.time-(fixes.get(run.trip)?.late??0));M.live.push(run)}
   if(walk){
    // Keep the crossing clear along the actual curve, including between cars.
    const head=Math.min(track.len,Math.max(at,targetFor(run,state.track)(state.time+7)))
    const start=Math.max(0,at-(count-1)*18-9)
    for(let d=start;d<=head+3;d+=3){
     const c=coach(track,Math.min(d,head)),[x,y]=c.point(0)
     approach.put({}, {x,y,dx:c.dx,dy:c.dy,half:2,width:1.75})
    }
   }
   for(let j=count-1;j>=0;j--){
    const d=at-j*18;if(d<0||d>track.len)continue
    const carriage=coach(track,d),center=carriage.point(0)
    bodies?.put({}, {x:center[0],y:center[1],dx:carriage.dx,dy:carriage.dy,half:8.7,width:1.54})
    queue(center,()=>vehicle(M,track,d,1,1,true,j===0,false,run,false,{tail:j===count-1}))
   }
  }
  // Slow only the simulated traffic in the same lane, never another GPS bus.
  const zones=[]
  for(const [k,q] of queues){
   const bus=states.get('bus:'+k)
   q.active=!!(bus&&q.observation?.active&&!q.stops.some(d=>Math.abs(d-bus.d)<48))
   if(bus)q.base=bus.d
   if(!q.active)continue
   const speed=q.observation.speed,points=[]
   for(let d=q.base+24;d<=Math.min(q.path.len,q.base+80);d+=8)points.push(roadPose(q.path,d,2.13))
   zones.push({bus:roadPose(q.path,q.base,5.2),speed,points})
  }
  for(const v of items)if(zones.length&&!v.gps&&!v.bus&&!v.emergency&&String(v.id).startsWith('car:')){
   const p=vehiclePose(v)
   for(const zone of zones)v.maxSpeed=Math.min(v.maxSpeed,queueSpeedCap(p,zone))
  }
  const released=step>0?advanceRoad(items,closed,step,walkers,followingCache):new Set()
  for(const v of items)if(released.has(v.id)){
   states.delete(v.id);pendingRoad.delete(v.id)
   if(v.bus)deferredRoad.set(v.id,now+12000)
   else retiredRoad.add(v.id)
  }
  for(const v of items)if(!released.has(v.id)&&v.state.d<=v.l.len){
   const d=v.state.d,pose=vehiclePose(v)
   bodies?.put(v,pose)
   // Offscreen cars remain in physics and collisions. Buses also keep
   // their live metadata callbacks, even when they are outside the view.
   if(!v.bus){const [x,y]=M.screen(pose.x,pose.y),margin=26*M.z;if(x<-margin||x>M.w+margin||y<-margin||y>M.h+margin)continue}
   const opacity=!v.bus&&!v.gps&&String(v.id).startsWith('car:')?ownVisualOpacity(pose,M.ownLocation):1
   if(opacity>0)queue([pose.x,pose.y],()=>{if(opacity===1)v.draw(d,v.state);else{M.c.save();M.c.globalAlpha=opacity;v.draw(d,v.state);M.c.restore()}})

  }
  // Illustrative extra vehicles occupy only free space. They never enter the
  // collision solver, so a guessed queue cannot hold back a real GPS vehicle.
  if([...queues.values()].some(q=>q.active||q.cars.some(Boolean))){
   const occupied=roadIndex()
   for(const v of items)if(!released.has(v.id)&&v.state.d<=v.l.len)occupied.put(v.id,vehiclePose(v))
   for(const w of walkers)occupied.put(w,walkerBox(w.p,w.r))
   for(const [k,q] of queues){
    const bus=states.get('bus:'+k)
    if(bus)q.base=bus.d
    q.cars=stepQueue(q.cars,q.active,q.base,q.observation?.speed||0,q.path.len,step)
    if(!q.active&&!q.cars.some(Boolean))continue
    const barriers=gates.get(q.key)||[]
    for(const [i,car] of q.cars.entries()){
     if(!car)continue
     const d=car.d,p=roadPose(q.path,d,2.13),id='estimated-queue:'+k+':'+i
     if(barriers.some(g=>closed.has(g.k)&&g.gate>=q.base-3&&g.gate<=d+4))continue
     if(!occupied.free(p,id))continue
     occupied.put(id,p)
     const [x,y]=M.screen(p.x,p.y)
     if(x<-40||x>M.w+40||y<-40||y>M.h+40)continue
     queue([p.x,p.y],()=>{M.c.save();M.c.globalAlpha=car.alpha;vehicle(M,q.path,d,1,13+i*7,false,false,false,null,false,{now,speed:car.speed});M.c.restore()})
    }
   }
  }
  if(M.z>1)for(const [k,z] of crossings.entries()){
   const [x,y]=M.screen(z.x,z.y)
   if(x<-100||x>M.w+100||y<-100||y>M.h+100)continue
   drawGates(M,z,signals[k],now,queue,crossings[z.signalOwner]?.number)
  }
  if(M.z>1.3&&railSignals.length){
   const active=[...trainStates.values()]
   for(const s of railSignals){
    const [x,y]=M.screen(s.x,s.y)
    if(x<-60||x>M.w+60||y<-60||y>M.h+60)continue
    queue([s.x,s.y],()=>drawRailSignal(M,s,signalAspect(s,active)))
   }
  }
  M.animationStats={...M.animationStats,roadVehicles:items.length,emergencyVehicles:items.filter(v=>v.emergency).length,emergencyPassing:items.filter(v=>v.state.passing).length,emergencyYielding:items.filter(v=>!v.emergency&&v.state.lateral>0).length,trains:trainStates.size,drawObjects:draws.length}
  if(walk)walk(queue,(p,r)=>bodies.free(walkerBox(p,r)),(p,r)=>approach.free(walkerBox(p,r)),emergencyApproach(items.filter(v=>!released.has(v.id))))
  for(const o of draws.sort((a,b)=>a.depth-b.depth))o.draw()
  if(M.focusVehicle){
   const v=findLiveRun(M.live,M.focusVehicle)
   if(v)M.pin={x:v.xy[0],y:v.xy[1],up:v.focusUp||0}
   else {M.focusVehicle=null;M.pin=null}
  }
  for(const k of states.keys())if(!seen.has(k))states.delete(k)
  for(const k of pendingRoad.keys())if(!seen.has(k))pendingRoad.delete(k)
  for(const [k,until] of deferredRoad)if(now>until+90000)deferredRoad.delete(k)
 }
}

export function drawGates(M,z,state,now,queue,number=z.number){
 const lights=crossingLights(state.mode,now)
 const c=M.c,s=M.z
 const stroke=(a,b,col,w)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=Math.max(.7,w*s);c.lineCap='round';c.stroke()}
 const screen=p=>M.screen(...p)
 for(const sign of crossingGateSigns(z)){
  const g=gateGeometry(z,sign,state.arm),base=screen(g.base)
  if(M.obscured?.(...base))continue
  const h=screen(g.hinge),tip=screen(g.tip)
  const side=Math.sign(sign)*(z.signalOwner!==undefined&&z.intersectingRoadId===147025594?-1:1)
  const [nx,ny]=approachNormal(g.angle,side),frontVisible=faceView(M.cam,nx,ny)>0
  queue(g.base,()=>{stroke(base,h,'#52434e',.38);stroke(base,h,'#d7d0c6',.23)})
  const p=f=>[h[0]+(tip[0]-h[0])*f,h[1]+(tip[1]-h[1])*f]
  const ground=f=>[g.hinge[0]+(g.tip[0]-g.hinge[0])*f,g.hinge[1]+(g.tip[1]-g.hinge[1])*f]
  for(let i=0;i<10;i++)queue(ground((i+.5)/10),()=>{
   stroke(p(i/10),p((i+1)/10),'#523c45',.32)
   stroke(p(i/10),p((i+1)/10),i%2?'#c83235':'#fff5df',.23)
   if(z.armLights&&frontVisible&&i%2===0){
    const a=p((i+.18)/10),b=p((i+.82)/10)
    if(lights.redLeft){stroke(a,b,'rgba(255,35,45,.28)',.92);stroke(a,b,'#ff2839',.48);stroke(a,b,'#ff9990',.18)}
    else stroke(a,b,'#713c42',.14)
   }
  })
  queue(g.signalBase,()=>{
  const [x,y,zHead]=g.signal
  stroke(screen(g.signalBase),screen([x,y,z.sharedMast?3.5:zHead]),'#413e4c',.19)
  if(z.sharedMast){
   const cross=(a,b)=>screen([x-ny*a,y+nx*a,3.44+b])
   for(const [a,b,c,d] of [[-.54,.27,.54,-.22],[.54,.27,-.54,-.22],[0,-.17,-.50,-.40],[0,-.17,.50,-.40]]){
    stroke(cross(a,b),cross(c,d),frontVisible?'#c73c3d':'#7e8288',.15)
    if(frontVisible)stroke(cross(a,b),cross(c,d),'#fff5df',.07)
   }
  }
  // Face points towards approaching drivers. Rear never displays a lamp.
  const sideHead=z.approaches?.[sign]?.sideHead
  const unit=Math.max(2.2/s,.64)*(sideHead ? .77 : 1)
  const head=(px,py,dx,dy)=>panel(c,M.screen,M.cam,px,py,zHead,dx,dy,2.24*unit,1.9*unit,.15,(ctx,w,h)=>{
   ctx.fillStyle='#eee9dd';ctx.fillRect(-w,-h,2*w,2*h)
   ctx.fillStyle='#242238';ctx.fillRect(-w+.12*unit,-h+.12*unit,2*w-.24*unit,2*h-.24*unit)
   const lamp=(dx,dy,on,off,active)=>{
    ctx.beginPath();ctx.arc(dx*unit,dy*unit,.30*unit,0,Math.PI*2);ctx.fillStyle=active?on:off;ctx.fill()
   }
   lamp(-.52,-.30,'#ff3035','#693037',lights.redLeft)
   lamp(.52,-.30,'#ff3035','#693037',lights.redRight)
   lamp(0,.45,'#fffdf3','#66666d',lights.white)
  },(ctx,w,h)=>{
   ctx.fillStyle='#858990';ctx.fillRect(-w,-h,2*w,2*h)
   ctx.fillStyle='#a2a4a8';ctx.fillRect(-w+.08*unit,-h+.08*unit,2*w-.16*unit,2*h-.16*unit)
   if(number){
    ctx.fillStyle='#f8f8f3';ctx.fillRect(-.83*unit,.12*unit,1.66*unit,.47*unit)
    ctx.fillStyle='#30343a';ctx.font='bold '+(.33*unit)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.fillText(number,0,.36*unit)
   }
  })
  if(sideHead){
   const [dx,dy]=approachNormal(g.angle+sideHead,side)
   const [mx,my]=approachNormal(g.angle+(z.approaches[sign].mainHead??0),side)
   head(x+.76*unit*ny,y-.76*unit*nx,mx,my)
   head(x-.90*unit*ny,y+.90*unit*nx,dx,dy)
  }else head(x,y,nx,ny)
  })
 }
}
