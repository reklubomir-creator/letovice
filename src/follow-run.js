import {findLiveRun} from './traffic.js'

// A selection identifies a scheduled trip and service day, never a transient GPS fix.
export function followSelection(){
 let reference=null,lastSeen=0
 return {
  start(run,now){reference={trip:run.trip,serviceDay:run.serviceDay};lastSeen=now},
  stop(){reference=null},
  get active(){return !!reference},
  matches(run){return !!reference&&reference.trip===run.trip&&reference.serviceDay===run.serviceDay},
  update(live,now){
   if(!reference)return {run:null,ended:false}
   const run=findLiveRun(live,reference)
   if(run&&!run.empty){lastSeen=now;return {run,ended:false}}
   if(now-lastSeen>=3000){reference=null;return {run:null,ended:true}}
   return {run:null,ended:false}
  }
 }
}

// Exponentially ease the visible target rather than restarting a fly animation.
export function followStep(u,v,x,y,z,dt,motion=true){
 const distance=Math.hypot(x-u,y-v)*z
 if(!Number.isFinite(distance)||distance<.65)return null
 const alpha=motion?1-Math.exp(-Math.max(0,Math.min(.2,dt))*5):1
 if(!alpha)return null
 return [u+(x-u)*alpha,v+(y-v)*alpha]
}
