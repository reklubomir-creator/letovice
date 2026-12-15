import {alignment} from './rail.js'
import {gateGeometry} from './topology.js'
import {crossingTrackRange,crossingTrainWindow,crossingState,crossingLights} from './crossing.js'
import {routeGates,advanceRoad} from './road-traffic.js'
import {emergencyTrips} from './vehicle-life.js'
import {along,coords,distancePath,clamp,random} from './geo.js'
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
export function movement(M,data,vehicle){
 const paths=new Map(),rails=new Map(),gates=new Map(),states=new Map(),tripIds=new Map(data.services.map((v,i)=>[v,i]))
 let previousFrame=null
 function trainPath(id){
  // Use the identical geometry as the visible railway, including through
  // stations where the timetable adds projected stop points.
  if(!rails.has(id)){
   const raw=data.paths[id],reverse=raw[1]<0
   const track=M.data.tracks[reverse?0:1]
   rails.set(id,alignment(reverse?distancePath(track.pts.slice().reverse()):track,M.height))
  }
  return rails.get(id)
 }
 const road=id=>{
  if(!paths.has(id))paths.set(id,distancePath(coords(data.paths[id])))
  return paths.get(id)
 }
 let cars=[],key,live=[],signalRuns=[],stamp,now=Date.now(),day,sec
 let emergencyRoutes
 const crossingRanges=new Map(),crossingWindows=new WeakMap()
 function windowsFor(run,crossings){
  if(crossingWindows.has(run.trip))return crossingWindows.get(run.trip)
  const track=trainPath(run.trip[4]),count=run.line==='R19'?5:run.line==='S2'?4:2
  if(!crossingRanges.has(track))crossingRanges.set(track,crossings.map(z=>crossingTrackRange(z,track)))
  const windows=crossingRanges.get(track).map(range=>crossingTrainWindow(range,count,t=>position({...run,t},track.len),run.enter,run.exit))
  crossingWindows.set(run.trip,windows);return windows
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
 return ()=>{
  if(M.config.motion)now=Date.now()
  if(stamp!==Math.floor(now/1000)){
   stamp=Math.floor(now/1000);[day,sec]=clockAt(now)
   live=scheduled(data,day,sec,0,1800)
   signalRuns=scheduled(data,day,sec,20,0,20).filter(r=>r.train)
   const hour=Math.floor(sec/3600)
   if(key!==day*24+hour){
    key=day*24+hour;cars=[]
    for(let i=hour-1;i<=hour;i++)hourly(day+(i<0?-1:0),(i+24)%24)
   }
  }
  M.vehicleHits=[];M.live=[]
  const time=Math.floor(sec)+now%1000/1000,absolute=day*86400+time
  const dt=previousFrame==null?0:Math.max(0,(now-previousFrame)/1000)
  if(dt>15)states.clear()
  previousFrame=now
  const step=dt>15?0:dt,crossings=M.data.transport?.crossings||[]
  const windows=crossings.map(()=>[])
  for(const run of signalRuns){
   const t=Math.floor(run.t)+now%1000/1000
   windowsFor(run,crossings).forEach((w,k)=>{if(w)windows[k].push([w[0]-t,w[1]-t])})
  }
  const signals=windows.map(w=>crossingState(w,0)),closed=new Set(signals.flatMap((s,k)=>s.blocked?[k]:[]))
  const items=[],seen=new Set()
  function enqueue(id,pathId,l,target,initialTime,half,maxSpeed,draw){
   if(!gates.has(pathId))gates.set(pathId,routeGates(l,crossings))
   let state=states.get(id)
   if(!state){
    const d=target(initialTime)
    if(d>l.len)return
    state={time:initialTime,d,speed:maxSpeed};states.set(id,state)
   }
   seen.add(id)
   if(state.d>l.len)return
   items.push({state,gates:gates.get(pathId),target,half,maxSpeed,draw,l})
  }
  for(const {id,start,speed,color,truck,kind,active}of cars){
   const age=time-start
   if(age<0)continue
   const l=road(id),key='car:'+id+':'+Math.round((day*86400+start)*1000)
   enqueue(key,id,l,t=>Math.max(0,t*speed),age,kind==='semi'?8.1:kind==='ambulance'?2.95:truck?4.05:2.13,speed,d=>vehicle(M,l,d,1,color,false,false,false,null,truck,{kind,active,now}))
  }
  for(const run of live){
   const l=run.train?trainPath(run.trip[4]):road(run.trip[4]),count=run.train?(run.line==='R19'?5:run.line==='S2'?4:2):1
   run.t=Math.floor(run.t)+now%1000/1000
   if(!run.train){
    const key='bus:'+tripIds.get(run.trip)+':'+run.serviceDay
    enqueue(key,run.trip[4],l,t=>position({...run,t},l.len),run.t,5.2,18,(d,st)=>{
     run.xy=along(l,d);run.focusUp=0;run.delay=Math.max(0,Math.round(run.t-st.time));run.next=run.trip[7].find(m=>m[2]>=st.time);M.live.push(run)
     vehicle(M,l,d,1,1,false,true,true,run)
    })
    continue
   }
   const at=position(run,l.len)
   // If the front has crossed the map edge, locate the first remaining coach.
   const focusAt=at<=l.len?at:Array.from({length:count},(_,j)=>at-j*18).find(d=>d>=0&&d<=l.len)
   if(focusAt!=null&&focusAt>=0){run.xy=along(l,focusAt);run.focusUp=0;M.live.push(run)}
   const coaches=[]
   for(let j=count-1;j>=0;j--){const d=at-j*18;if(d<0||d>l.len)continue;const [x,y]=along(l,d);coaches.push({j,d,depth:-M.cam.S*x+M.cam.C*y})}
   for(const {j,d}of coaches.sort((a,b)=>a.depth-b.depth))vehicle(M,l,d,1,1,true,j===0,false,run,false,{tail:j===count-1})
  }
  if(step>0)advanceRoad(items,closed,step)
  for(const v of items)if(v.state.d<=v.l.len)v.draw(v.state.d,v.state)
  if(M.focusVehicle){
   const v=findLiveRun(M.live,M.focusVehicle)
   if(v)M.pin={x:v.xy[0],y:v.xy[1],up:v.focusUp||0}
   else {M.focusVehicle=null;M.pin=null}
  }
  for(const k of states.keys())if(!seen.has(k))states.delete(k)
  if(M.z>1)for(const [k,z] of crossings.entries()){
   const [x,y]=M.screen(z.x,z.y)
   if(x<-100||x>M.w+100||y<-100||y>M.h+100)continue
   drawGates(M,z,signals[k],now)
  }
 }
}

function drawGates(M,z,state,now){
 const lights=crossingLights(state.mode,now)
 const c=M.c,s=M.z
 const stroke=(a,b,col,w)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=Math.max(.7,w*s);c.lineCap='round';c.stroke()}
 const screen=p=>M.screen(...p)
 for(const sign of [-1,1]){
  const g=gateGeometry(z,sign,state.arm),base=screen(g.base)
  if(M.obscured?.(...base))continue
  const h=screen(g.hinge),tip=screen(g.tip),sig=screen(g.signal)
  stroke(base,h,'#52434e',.38);stroke(base,h,'#d7d0c6',.23)
  stroke(h,tip,'#523c45',.32)
  for(let i=0;i<10;i++){
   const p=f=>[h[0]+(tip[0]-h[0])*f,h[1]+(tip[1]-h[1])*f]
   stroke(p(i/10),p((i+1)/10),i%2?'#c83235':'#fff5df',.23)
  }
  // Active LED strips in the white fields of the P6815 barrier arms.
  // They flash together from the beginning until the end of the red warning.
  if(z.armLights){
   const lit=lights.redLeft
   const p=f=>[h[0]+(tip[0]-h[0])*f,h[1]+(tip[1]-h[1])*f]
   for(let i=0;i<10;i+=2){
    const a=p((i+.18)/10),b=p((i+.82)/10)
    if(lit){stroke(a,b,'rgba(255,35,45,.28)',.92);stroke(a,b,'#ff2839',.48);stroke(a,b,'#ff9990',.18)}
    else stroke(a,b,'#713c42',.14)
   }
  }
  stroke(screen(g.signalBase),sig,'#413e4c',.19)
  // Two alternating upper red lamps and one central lower white lamp.
  const unit=Math.max(2.2,s*.64)
  c.fillStyle='#eee9dd';c.fillRect(sig[0]-1.12*unit,sig[1]-.55*unit,2.24*unit,1.9*unit)
  c.fillStyle='#242238';c.fillRect(sig[0]-unit,sig[1]-.43*unit,2*unit,1.65*unit)
  const lamp=(dx,dy,on,off,active)=>{
   c.beginPath();c.arc(sig[0]+dx*unit,sig[1]+dy*unit,.33*unit,0,Math.PI*2);c.fillStyle=active?on:off;c.fill()
  }
  lamp(-.52,0,'#ff3035','#693037',lights.redLeft)
  lamp(.52,0,'#ff3035','#693037',lights.redRight)
  lamp(0,.82,'#fffdf3','#66666d',lights.white)
 }
}
