// Simulated train dispatch: fixed track reservations, no mid-route jumps.
// Distance is measured in each train's direction of travel.
export const trainLength=count=>(count-1)*18+17.4
export function trainLimit(states,track,reverse,at,count,length){
 let limit=Infinity
 for(const s of states){
  if(s.track!==track)continue
  if(s.at+8.7<0||s.at-(s.count-1)*18-8.7>length)continue
  if(s.reverse!==reverse)return -Infinity
  // Only trains ahead can restrict an already valid position.
  if(s.at>=at)limit=Math.min(limit,s.at-trainLength(s.count)-4)
 }
 return limit
}
export function chooseTrack(states,preferred,reverse,desired,count,lengths,avoidPreferred=false){
 const tries=[]
 for(const track of avoidPreferred?[1-preferred,preferred]:[preferred,1-preferred]){
  if(!lengths[track])continue
  const at=desired*lengths[track]/lengths[preferred]
  const limit=trainLimit(states,track,reverse,-Infinity,count,lengths[track])
  // A new train can spawn between two others if its complete body fits.
  let free=true
  for(const s of states)if(s.track===track){
   if(s.at+8.7<0||s.at-(s.count-1)*18-8.7>lengths[track])continue
   if(s.reverse!==reverse){free=false;break}
   const a0=at-(count-1)*18-8.7,a1=at+8.7,b0=s.at-(s.count-1)*18-8.7,b1=s.at+8.7
   if(a0<b1+4&&a1>b0-4){free=false;break}
  }
  if(free)return {track,at}
  if(Number.isFinite(limit)||limit===Infinity)tries.push({track,at:Math.min(at,limit)})
 }
 // If neither lane fits at the timetable position, hold behind the last train.
 return tries.filter(s=>s.at>=0).sort((a,b)=>b.at-a.at)[0]||null
}
export function advanceTrain(state,others,target,dt,length,clock=state.time+dt,maxSpeed=45,externalLimit=Infinity){
 // Recover dispatch delay gradually while moving; never shorten a scheduled dwell.
 const moving=target(state.time+dt)>state.at+.001
 const horizon=state.time+dt+(moving?Math.min(dt*.5,Math.max(0,clock-state.time-dt)):0)
 const desired=Math.max(state.at,target(horizon))
 const limit=Math.min(externalLimit,trainLimit(others,state.track,state.reverse,state.at,state.count,length))
 const at=Math.max(state.at,Math.min(desired,limit,state.at+maxSpeed*dt))
 let lo=state.time,hi=horizon
 if(target(hi)<=at+.001)lo=hi
 else for(let j=0;j<20;j++){const m=(lo+hi)/2;if(target(m)<=at+.001)lo=m;else hi=m}
 state.time=lo;state.at=at
 return state
}
export function timeAtPosition(target,enter,time,at){
 let lo=Math.min(enter,time),hi=time
 for(let j=0;j<28;j++){const m=(lo+hi)/2;if(target(m)<=at+.001)lo=m;else hi=m}
 return lo
}

// Forecast a catch-up before committing to a track. The reservation itself
// remains fixed after entry so a train never slides sideways in the station.
export function forecastConflict(target,count,otherTarget,otherCount,horizon=600){
 for(let t=0;t<=horizon;t+=5){
  const a=target(t),b=otherTarget(t)
  if(a+8.7>=b-(otherCount-1)*18-8.7-4&&a-(count-1)*18-8.7<=b+8.7+4)return true
 }
 return false
}
