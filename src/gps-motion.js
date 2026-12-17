// Render a short time behind real measurements, not behind passenger delay data.
export const playbackLag=20, correctionSeconds=8
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
export function gpsSample(run,fix,now){
 return {id:fix.f.id,stamp:fix.f.stamp,t:run.t-(now-fix.f.stamp)/1000,at:fix.at}
}
// The display clock can be older than several recent fixes. Play the segment
// that surrounds it, including earlier stops, before extrapolating at the end.
export function gpsPrediction(schedule,history){
 const first=history[0],last=history.at(-1),previous=history.at(-2)
 const speed=previous?(last.at-previous.at)/(last.t-previous.t):0
 return time=>{
  const u=time-playbackLag
  if(u<=first.t||!previous)return Math.max(0,first.at+schedule(u)-schedule(first.t))
  if(u<=last.t){
   const next=history.findIndex(fix=>u<=fix.t)
   const a=history[next-1],b=history[next]
   return a.at+(b.at-a.at)*(u-a.t)/(b.t-a.t)
  }
  // Extrapolate measured movement briefly; then resume the timetable rate
  // from that point, rather than inventing a long blind constant-speed trip.
  const elapsed=u-last.t,extension=25
  const p=last.at+speed*Math.min(elapsed,extension)
  return p+(elapsed>extension?Math.max(0,schedule(u)-schedule(last.t+extension)):0)
 }
}
// Replace a prediction without a discontinuity. A large discrepancy takes
// longer to absorb, so regular packets never cause a visible teleport.
export function blendPrediction(oldTarget,newTarget,time,maxSpeed){
 const error=oldTarget(time)-newTarget(time)
 const duration=Math.max(correctionSeconds,Math.abs(error)/Math.max(1,maxSpeed*.25))
 return t=>{
  const remaining=1-clamp((t-time)/duration,0,1)
  return Math.max(0,newTarget(t)+error*remaining)
 }
}
export function updateGpsMotion(old,run,fix,now,schedule,maxSpeed){
 if(!fix){
  if(!old||!old.sample)return old
  return {sample:null,history:[],target:blendPrediction(old.target,schedule,run.t,maxSpeed)}
 }
 const sample=gpsSample(run,fix,now)
 const previous=old?.sample?.id===sample.id?old.sample:null
 if(previous&&previous.stamp>=sample.stamp)return old
 const gap=previous?sample.t-previous.t:0
 let history=[sample]
 if(gap>0&&gap<=90){
  // Keep the entire delayed playback interval and the sample before its
  // cutoff. Clamp noisy fixes to plausible forward movement along the route.
  sample.at=clamp(sample.at,previous.at,previous.at+maxSpeed*gap)
  const cutoff=sample.t-playbackLag-90
  history=[...old.history.filter((fix,i)=>fix.t>=cutoff||old.history[i+1]?.t>=cutoff),sample]
 }
 const predicted=gpsPrediction(schedule,history)
 // The initial acquisition may locate a vehicle far away from its timetable.
 // Only subsequent reports are blended; the renderer never resets on each fix.
 return {sample,history,target:old?blendPrediction(old.target,predicted,run.t,maxSpeed):predicted}
}
