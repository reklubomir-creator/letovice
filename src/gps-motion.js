// Render a short time behind real measurements, not behind passenger delay data.
export const playbackLag=20, correctionSeconds=8
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
export function gpsSample(run,fix,now){
 return {id:fix.f.id,stamp:fix.f.stamp,t:run.t-(now-fix.f.stamp)/1000,at:fix.at}
}
// The last two distinct fixes give actual along-route speed. Small backwards
// fluctuations are GPS noise; do not make a bus or train drive in reverse.
export function gpsPrediction(schedule,sample,previous,maxSpeed){
 const {t,at}=sample
 const gap=previous&&sample.id===previous.id?t-previous.t:0
 const measured=gap>=1&&gap<=90
 const old=measured?Math.min(at,previous.at):at
 const speed=measured?clamp((at-old)/gap,0,maxSpeed):null
 return time=>{
  const u=time-playbackLag
  if(!measured)return Math.max(0,at+schedule(u)-schedule(t))
  if(u<previous.t)return Math.max(0,old+Math.min(0,schedule(u)-schedule(previous.t)))
  if(u<=t)return old+speed*(u-previous.t)
  // Extrapolate measured movement briefly; then resume the timetable rate
  // from that point, rather than inventing a long blind constant-speed trip.
  const elapsed=u-t,extension=25
  const p=at+speed*Math.min(elapsed,extension)
  return Math.max(0,p+(elapsed>extension?Math.max(0,schedule(u)-schedule(t+extension)):0))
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
  return {sample:null,previous:null,target:blendPrediction(old.target,schedule,run.t,maxSpeed)}
 }
 const sample=gpsSample(run,fix,now)
 if(old?.sample?.id===sample.id&&old.sample.stamp>=sample.stamp)return old
 const previous=old?.sample?.id===sample.id?old.sample:null
 const predicted=gpsPrediction(schedule,sample,previous,maxSpeed)
 // The initial acquisition may locate a vehicle far away from its timetable.
 // Only subsequent reports are blended; the renderer never resets on each fix.
 return {sample,previous,target:old?blendPrediction(old.target,predicted,run.t,maxSpeed):predicted}
}
