import {bayRoute,departures} from './square-stops.js'
import {alignment,coach} from './rail.js'
import {roadPose,roadIndex,walkerBox,laneMatcher} from './road-collision.js'
import {chooseTrack,advanceTrain,timeAtPosition,trainLength,forecastConflict} from './rail-dispatch.js'
import {gateGeometry} from './topology.js'
import {panel,faceView,approachNormal} from './oriented-props.js'
import {crossingTrackRange,crossingTrainWindow,crossingState,crossingLights} from './crossing.js'
import {routeGates,advanceRoad} from './road-traffic.js'
import {emergencyTrips} from './vehicle-life.js'
import {along,coords,distancePath,clamp,random,geo} from './geo.js'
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
   const train=/^[SR]/.test(line)
   // GTFS may include a lengthy layover after the last passenger arrival.
   const start=marks.length>1&&first?marks[0][2]:marks[0][1]
   const end=marks.length>1&&last?marks.at(-1)[1]:marks.at(-1)[2]
   const enter=trip[5]+start-marks[0][1],exit=trip[6]+end-marks.at(-1)[2]
   if(t<enter-lookahead||t>exit+16+(train?trainGrace:grace))continue
   const empty=first&&t<start-90||last&&t>end+90
   out.push({trip,t,line,num,dest,train,empty,enter,exit,next:marks.find(m=>m[2]>=t),start,end,operator:trip[10]||'',serviceDay:day+a})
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
// Official Brno/KORDIS stream. Keep schedule fallback on disconnect or stale observations.
function connectKordis(M){
 const fixes=new Map();let socket,retry,stopped=false;
 const endpoint='wss://gis.brno.cz/geoevent/ws/services/Kordis_stream/StreamServer/subscribe';
 function connect(){
  if(stopped||typeof WebSocket==='undefined')return;
  M.gpsStatus='connecting';
  try{socket=new WebSocket(endpoint)}catch{M.gpsStatus='offline';retry=setTimeout(connect,15000);return}
  socket.onopen=()=>{M.gpsStatus='connected';M.update()};
  socket.onmessage=e=>{try{
   const msg=JSON.parse(e.data),a=msg.attributes||msg.feature?.attributes||msg;
   const v=Object.fromEntries(Object.entries(a).map(([k,v])=>[k.toLowerCase(),v]));
   const lat=Number(v.lat),lon=Number(v.lon),type=Number(v.vtype),id=v.id;
   if(id==null||![3,5].includes(type)||!Number.isFinite(lat)||!Number.isFinite(lon))return;
   if(v.isinactive===true||v.isinactive===1||v.isinactive==='1'){fixes.delete(String(id));return}
   const raw=v.lastupdate, numeric=raw!=null&&String(raw).trim()!==''&&Number.isFinite(Number(raw))?Number(raw):NaN;
   const stamp=Number.isFinite(numeric)?(numeric<1e12?numeric*1000:numeric):Date.parse(raw);
   if(!Number.isFinite(stamp)||Date.now()-stamp>120000||stamp>Date.now()+30000)return;
   M.gpsLastData=Math.max(M.gpsLastData||0,stamp);M.gpsStatus='live';
   if(Math.abs(lat-49.54668)>.08||Math.abs(lon-16.574317)>.12){fixes.delete(String(id));return}
   M.gpsLastLocal=Math.max(M.gpsLastLocal||0,stamp);
   fixes.set(String(id),{id:String(id),line:String(v.linename??''),train:type===5,xy:geo([lon,lat]),bearing:v.bearing==null?NaN:Number(v.bearing),delay:Number(v.delay)||0,stamp});
   M.gpsStatus='live';
  }catch{}};
  socket.onerror=()=>{M.gpsStatus='offline'};
  socket.onclose=()=>{M.gpsStatus='offline';if(!stopped)retry=setTimeout(connect,15000)};
 }
 connect();if(typeof window!=='undefined')window.addEventListener('pagehide',()=>{stopped=true;clearTimeout(retry);socket?.close()},{once:true});
 return ()=>{const now=Date.now();for(const [id,f] of fixes)if(now-f.stamp>90000)fixes.delete(id);M.gpsLocalCount=fixes.size;return [...fixes.values()]};
}
function matchKordis(runs,fixes,pathFor){
 const candidates=[];
 for(const run of runs){const path=pathFor(run);if(!path?.pts?.length)continue;
  for(const f of fixes){if(f.train!==run.train||f.line.toUpperCase()!==String(run.line).toUpperCase())continue;
   let best=null;
   for(let i=1;i<path.pts.length;i++){const a=path.pts[i-1],b=path.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(!len)continue;
    const t=clamp(((f.xy[0]-a[0])*dx+(f.xy[1]-a[1])*dy)/(len*len),0,1),dist=Math.hypot(f.xy[0]-a[0]-t*dx,f.xy[1]-a[1]-t*dy);
    if(dist>(run.train?65:45))continue;
    const bearing=Math.atan2(dx,-dy)*180/Math.PI,angle=Number.isFinite(f.bearing)?Math.abs(((bearing-f.bearing+540)%360)-180):0;
    if(angle>100)continue;
    const at=path.d[i-1]+t*(path.d[i]-path.d[i-1]),score=dist+angle*.2+Math.abs(at-position(run,path.len))*.025;
    if(!best||score<best.score)best={run,f,at,score};
   }
   if(best)candidates.push(best);
  }
 }
 const used=new Set(),matched=new Map();
 for(const c of candidates.sort((a,b)=>a.score-b.score)){if(used.has(c.f.id)||matched.has(c.run.trip))continue;used.add(c.f.id);matched.set(c.run.trip,c)}
 return matched;
}

export function movement(M,data,vehicle){
 const gps=connectKordis(M);let fixes=new Map();
 const paths=new Map(),rails=new Map(),gates=new Map(),states=new Map(),tripIds=new Map(data.services.map((v,i)=>[v,i]))
 let previousFrame=null
 const trainStates=new Map(),pendingRoad=new Map()
 const runKey=run=>tripIds.get(run.trip)+':'+run.serviceDay
 const reverseOf=run=>data.paths[run.trip[4]][1]<0
 const preferredOf=run=>reverseOf(run)?0:1
 const countOf=run=>run.line==='R19'?5:run.line==='S2'?4:2
 function trainPath(id,lane){
  const reverse=data.paths[id][1]<0,trackId=lane??(reverse?0:1),key=trackId+':'+reverse
  if(!rails.has(key)){
   const track=M.data.tracks[trackId]
   rails.set(key,alignment(reverse?distancePath(track.pts.slice().reverse()):track,M.height))
  }
  return rails.get(key)
 }
 function targetFor(run,lane){
  const base=trainPath(run.trip[4]),track=trainPath(run.trip[4],lane)
  return time=>{const fix=fixes.get(run.trip);return (fix?clamp(fix.at+position({...run,t:time},base.len)-position(run,base.len),0,base.len):position({...run,t:time},base.len))*track.len/base.len}
 }
 const matchLane=laneMatcher(M.data?.lines)
 const roundaboutArcs=(M.data?.lines||[]).filter(l=>[37200905,1582479118,1582479119,1582479120].includes(l.id))
 const markRoad=l=>{l.roundaboutArcs=roundaboutArcs;return matchLane(l)}
 const road=id=>{
  if(!paths.has(id))paths.set(id,markRoad(distancePath(coords(data.paths[id]))))
  return paths.get(id)
 }
 const bays=new WeakMap()
 M.squareDepartures=n=>departures(data,n,...clockAt(Date.now()))
 let cars=[],key,live=[],signalRuns=[],stamp,now=Date.now(),day,sec
 let emergencyRoutes
 const crossingRanges=new Map(),crossingWindows=new WeakMap()
 function windowsFor(run,crossings,lane){
  let cache=crossingWindows.get(run.trip)
  if(!cache){cache=new Map();crossingWindows.set(run.trip,cache)}
  if(cache.has(lane))return cache.get(lane)
  const track=trainPath(run.trip[4],lane),count=countOf(run)
  if(!crossingRanges.has(track))crossingRanges.set(track,crossings.map(z=>crossingTrackRange(z,track)))
  const windows=crossingRanges.get(track).map(range=>crossingTrainWindow(range,count,targetFor(run,lane),run.enter,run.exit))
  cache.set(lane,windows);return windows
 }
 function hourly(d,h){
  const r=random((d*24+h)*13179)
  for(const [id,daily,group]of data.drives){
   const count=daily*intensity(d,h)/24
   const n=Math.floor(count+r())
   for(let j=0;j<n;j++){
    const start=(h+(j+.1+.8*r())/n)*3600+(d-day)*86400
    const truck=r()<(group===2?.18:.09)
    const speed=(group===2?13.4:10.1)*(.87+.16*r()),color=Math.floor(r()*600)
    const kind=truck&&group===2&&color%3===0?'semi':undefined
    cars.push({id,start,speed:kind==='semi'?speed*.90:speed,color,truck,kind})
   }
  }
  if(!emergencyRoutes)emergencyRoutes=[...new Set(data.drives.map(v=>v[0]))].filter(id=>road(id).pts.some(([x,y])=>Math.hypot(x,y)<350))
  for(const e of emergencyTrips(d,h,emergencyRoutes)){
   const start=h*3600+e.minute*60+(d-day)*86400
   cars.push({id:e.id,start,speed:e.speed,color:0,truck:e.kind==='fire',kind:e.kind,active:e.active})
  }
 }
 M.upcoming=()=>scheduled(data,day,sec,7200).filter(v=>v.end>=v.t&&v.start>v.t).sort((a,b)=>a.start-a.t-b.start+b.t)
 M.stopNames=data.stops
 return (parkedDraws=[],walkers=[],walk=null)=>{
  if(M.config.motion)now=Date.now()
  if(stamp!==Math.floor(now/1000)){
   stamp=Math.floor(now/1000);[day,sec]=clockAt(now)
   live=scheduled(data,day,sec,0,1800,1800)
   signalRuns=scheduled(data,day,sec,20,0,20).filter(r=>r.train)
   fixes=matchKordis(live,gps(),run=>run.train?trainPath(run.trip[4]):road(run.trip[4]))
   const hour=Math.floor(sec/3600)
   if(key!==day*24+hour){
    key=day*24+hour;cars=[]
    for(let i=hour-1;i<=hour;i++)hourly(day+(i<0?-1:0),(i+24)%24)
   }
  }
  M.vehicleHits=[];M.live=[]
  const time=Math.floor(sec)+now%1000/1000,absolute=day*86400+time
  const dt=previousFrame==null?0:Math.max(0,(now-previousFrame)/1000)
  if(dt>15){states.clear();trainStates.clear();pendingRoad.clear()}
  previousFrame=now
  const step=dt>15?0:dt,crossings=M.data.transport?.crossings||[]
  const draws=[]
  const depth=([x,y])=>-M.cam.S*x+M.cam.C*y
  const queue=(p,draw)=>draws.push({depth:depth(p),draw})
  for(const item of parkedDraws)queue(item.p,item.draw)
  const trainRuns=live.filter(r=>r.train)
  const activeKeys=new Set(trainRuns.map(runKey))
  for(const [k,s] of trainStates)if(!activeKeys.has(k))trainStates.delete(k)
  // Existing reservations move first, front to back in each direction.
  for(const s of [...trainStates.values()].sort((a,b)=>b.at-a.at)){
   if(s.done)continue
   const run=trainRuns.find(r=>runKey(r)===s.key)
   if(!run)continue
   const track=trainPath(run.trip[4],s.track)
   advanceTrain(s,[...trainStates.values()].filter(o=>o!==s&&!o.done),targetFor(run,s.track),step,track.len)
   if(s.at>track.len+trainLength(s.count))s.done=true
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
    const other=trainRuns.find(r=>runKey(r)===o.key)
    if(!other)return false
    const target=targetFor(other,o.track)
    return forecastConflict(dt=>predict(t+dt),count,dt=>Math.max(o.at,target(o.time+dt)),o.count,Math.min(600,Math.max(0,run.exit-t+60)))
   })
   const choice=chooseTrack(reserved,preferred,reverse,desired,count,lengths,avoid)
   if(!choice)continue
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
  const signals=windows.map(w=>crossingState(w,0)),closed=new Set(signals.flatMap((s,k)=>s.blocked?[k]:[]))
  const items=[],seen=new Set(),spawnIndex=roadIndex()
  for(const [id,s] of states)if(s.l&&s.d<=s.l.len)spawnIndex.put(id,roadPose(s.l,s.d,s.half,s.width))
  for(const w of walkers)spawnIndex.put(w,walkerBox(w.p,w.r))
  const bodies=walk?roadIndex():null,approach=walk?roadIndex():null
  function enqueue(id,pathId,l,target,initialTime,half,maxSpeed,draw){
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
   items.push({state,gates:gates.get(pathId),target,half,width,maxSpeed,draw,l})
  }
  for(const {id,start,speed,color,truck,kind,active}of cars){
   const age=time-start
   if(age<0)continue
   const l=road(id),key='car:'+id+':'+Math.round((day*86400+start)*1000)
   enqueue(key,id,l,t=>Math.max(0,t*speed),age,kind==='semi'?8.1:kind==='ambulance'?2.95:truck?4.05:2.13,speed,d=>vehicle(M,l,d,1,color,false,false,false,null,truck,{kind,active,now,speed}))
  }
  for(const run of live){
   let l=run.train?null:road(run.trip[4])
   run.t=Math.floor(run.t)+now%1000/1000
   if(!run.train){
    const key='bus:'+tripIds.get(run.trip)+':'+run.serviceDay
    if(!bays.has(run.trip)){
     const route=bayRoute(run.trip,l,distancePath)
     if(route)markRoad(route.path)
     bays.set(run.trip,route)
    }
    const bay=bays.get(run.trip)
    if(bay)l=bay.path
    const fix=fixes.get(run.trip),baseRoad=road(run.trip[4]);
    const offset=fix&&!bay?fix.at-position(run,baseRoad.len):0;
    enqueue(key,bay?run.trip:run.trip[4],l,t=>Math.max(0,position({...run,trip:bay?.trip||run.trip,t},l.len)+offset),run.t,5.2,18,(d,st)=>{
     run.xy=along(l,d);run.gpsFix=fix&&!bay?fix.f:null;run.focusUp=0;run.delay=Math.max(0,Math.round(run.t-st.time));run.next=run.trip[7].find(m=>m[2]>=st.time);M.live.push(run)
     vehicle(M,l,d,1,1,false,true,true,run,false,{now,speed:18})
    })
    continue
   }
   const state=trainStates.get(runKey(run))
   if(!state||state.done)continue
   const track=trainPath(run.trip[4],state.track),{at,count}=state
   const focusAt=at<=track.len?at:Array.from({length:count},(_,j)=>at-j*18).find(d=>d>=0&&d<=track.len)
   if(focusAt!=null&&focusAt>=0){run.xy=along(track,focusAt);run.gpsFix=fixes.get(run.trip)?.f||null;run.focusUp=0;run.delay=Math.max(0,Math.round(run.t-state.time));run.next=run.trip[7].find(m=>m[2]>=state.time);M.live.push(run)}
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
  if(step>0)advanceRoad(items,closed,step,walkers)
  for(const v of items)if(v.state.d<=v.l.len){const d=v.state.d,pose=roadPose(v.l,d,v.half,v.width);bodies?.put(v,pose);queue([pose.x,pose.y],()=>v.draw(d,v.state))}
  if(M.z>1)for(const [k,z] of crossings.entries()){
   const [x,y]=M.screen(z.x,z.y)
   if(x<-100||x>M.w+100||y<-100||y>M.h+100)continue
   drawGates(M,z,signals[k],now,queue)
  }
  if(walk)walk(queue,(p,r)=>bodies.free(walkerBox(p,r)),(p,r)=>approach.free(walkerBox(p,r)))
  for(const o of draws.sort((a,b)=>a.depth-b.depth))o.draw()
  if(M.focusVehicle){
   const v=findLiveRun(M.live,M.focusVehicle)
   if(v)M.pin={x:v.xy[0],y:v.xy[1],up:v.focusUp||0}
   else {M.focusVehicle=null;M.pin=null}
  }
  for(const k of states.keys())if(!seen.has(k))states.delete(k)
  for(const k of pendingRoad.keys())if(!seen.has(k))pendingRoad.delete(k)
 }
}

function drawGates(M,z,state,now,queue){
 const lights=crossingLights(state.mode,now)
 const c=M.c,s=M.z
 const stroke=(a,b,col,w)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=Math.max(.7,w*s);c.lineCap='round';c.stroke()}
 const screen=p=>M.screen(...p)
 for(const sign of [-1,1]){
  const g=gateGeometry(z,sign,state.arm),base=screen(g.base)
  if(M.obscured?.(...base))continue
  const h=screen(g.hinge),tip=screen(g.tip),sig=screen(g.signal)
  const [nx,ny]=approachNormal(z.angle,sign),frontVisible=faceView(M.cam,nx,ny)>0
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
  stroke(screen(g.signalBase),sig,'#413e4c',.19)
  // Face points towards approaching drivers. Rear never displays a lamp.
  const unit=Math.max(2.2/s,.64)
  panel(c,M.screen,M.cam,...g.signal,nx,ny,2.24*unit,1.9*unit,.15,(ctx,w,h)=>{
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
   if(z.number){
    ctx.fillStyle='#f8f8f3';ctx.fillRect(-.83*unit,.12*unit,1.66*unit,.47*unit)
    ctx.fillStyle='#30343a';ctx.font='bold '+(.33*unit)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.fillText(z.number,0,.36*unit)
   }
  })
  })
 }
}
