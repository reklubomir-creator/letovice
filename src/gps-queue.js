// Heuristic congestion inferred from consecutive matched GPS positions.
// No real car location is implied; never feed synthetic cars back into GPS.
export const queueMaxAge=45000
const nearStop=(at,stops)=>stops.some(d=>Math.abs(at-d)<48)
export function observeQueue(old,sample,stops,length,now){
 const fresh=sample&&Number.isFinite(sample.at)&&Number.isFinite(sample.stamp)&&now-sample.stamp<=queueMaxAge&&sample.stamp<=now+5000
 if(!fresh)return old?{...old,active:false,slow:0}:null
 if(old?.sample?.id===sample.id&&sample.stamp<=old.sample.stamp)
  return now-old.sample.stamp>queueMaxAge?{...old,active:false,slow:0}:old
 const previous=old?.sample?.id===sample.id?old.sample:null
 const dt=previous?(sample.stamp-previous.stamp)/1000:0
 const distance=previous?sample.at-previous.at:0
 const speed=dt>0?Math.abs(distance)/dt:Infinity
 const valid=dt>=3&&dt<=45&&distance>=-8&&sample.at>30&&sample.at<length-45&&
  !nearStop(sample.at,stops)&&!nearStop(previous.at,stops)
 const slow=valid&&speed<=3.3?(old?.slow||0)+dt:0
 const count=valid&&speed<=3.3?(old?.count||0)+1:0
 const active=valid&&(slow>=18&&count>=2||!!old?.active&&speed<5)
 return {sample,slow,count,active,speed}
}
// Keep generated cars on the bus route, ahead of the actual rendered bus.
// During recovery they continue moving and fade instead of vanishing in place.
export function stepQueue(cars,active,base,speed,length,dt){
 const out=[]
 for(let i=0;i<3;i++){
  const prior=cars[i],desired=base+15+i*9
  if(!prior&&!active)continue
  if(!prior&&desired+3>=length)continue
  let d=prior?.d??desired,alpha=prior?.alpha??0
  if(active){
   if(desired-d>45||d-base<9){alpha=0;d=desired}
   d+=Math.min(Math.max(0,desired-d),Math.max(4,Math.min(16,speed+5))*dt)
   alpha=Math.min(1,alpha+dt*.65)
  }else{
   d+=Math.min(12,(prior?.speed||0)+dt*2)*dt
   alpha=Math.max(0,alpha-dt*.17)
  }
  if(d+3<length&&d-base>=9&&alpha>0)out[i]={d,alpha,speed:active?Math.min(4,speed):Math.min(12,(prior?.speed||0)+dt*2)}
 }
 return out
}
// Directional corridor, limited to the road immediately ahead of the bus.
// Do not slow a car close enough to obstruct the GPS vehicle.
export function queueSpeedCap(p,zone){
 const gap=Math.hypot(p.x-zone.bus.x,p.y-zone.bus.y)
 if(gap<22||gap>85)return Infinity
 for(const q of zone.points){
  if(p.dx*q.dx+p.dy*q.dy<.88)continue
  const dx=p.x-q.x,dy=p.y-q.y
  if(Math.abs(dx*q.dy-dy*q.dx)<1.9&&Math.abs(dx*q.dx+dy*q.dy)<7)
   return Math.max(2,Math.min(5,zone.speed+1.5))
 }
 return Infinity
}
