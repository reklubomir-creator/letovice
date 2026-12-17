// Timetable-based animation only; not a real crossing controller.
// Times are compressed for the map and are not railway engineering limits.
export const timing={darkBefore:16,redBefore:14,lowerBefore:9,downBefore:5,holdAfter:2,raisedAfter:6,redAfter:8,whiteAfter:10}
const clamp01=x=>Math.max(0,Math.min(1,x))

// Match the mapped road/rail intersection to the same alignment as the train.
export function crossingTrackRange(z,track){
 let best=Infinity,at=0,sine=1
 const co=Math.cos(z.angle),si=Math.sin(z.angle)
 for(const q of z.points)for(let i=1;i<track.pts.length;i++){
  const a=track.pts[i-1],b=track.pts[i],dx=b[0]-a[0],dy=b[1]-a[1]
  if(Math.abs(q[0]-a[0])>12||Math.abs(q[1]-a[1])>12)continue
  const length=Math.hypot(dx,dy)
  if(!length)continue
  const f=clamp01(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(length*length))
  const gap=Math.hypot(q[0]-a[0]-f*dx,q[1]-a[1]-f*dy)
  if(gap<best){best=gap;at=track.d[i-1]+f*(track.d[i]-track.d[i-1]);sine=Math.abs(dx*si-dy*co)/length}
 }
 if(best>6)return null
 const margin=Math.max(5,(z.w/2+2)/Math.max(.35,sine))
 return [at-margin,at+margin]
}

// The visual coach is 17.4 m long, with centres 18 m apart.
// Search the same timetable position function used to draw the train.
export function crossingTrainWindow(range,count,position,enter,exit){
 if(!range)return null
 const first=range[0]-8.7,last=range[1]+8.7+(count-1)*18
 const lo=enter,hi=exit+25
 if(position(hi)<first||position(lo)>last)return null
 const reach=target=>{
  if(position(lo)>=target)return lo
  if(position(hi)<target)return hi
  let a=lo,b=hi
  for(let i=0;i<24;i++){const m=(a+b)/2;if(position(m)>=target)b=m;else a=m}
  return b
 }
 return [reach(first),reach(last)]
}

// Combine nearby trains so the gate does not begin reopening between them.
export function crossingState(windows,t){
 const p=timing,merged=[]
 for(const w of windows.slice().sort((a,b)=>a[0]-b[0])){
  const last=merged.at(-1)
  if(last&&w[0]-last[1]<=p.lowerBefore+p.raisedAfter)last[1]=Math.max(last[1],w[1])
  else merged.push(w.slice())
 }
 let red=false,dark=false,arm=0
 for(const [a,b] of merged){
  if(t<a-p.darkBefore||t>=b+p.whiteAfter)continue
  dark=true
  if(t<a-p.redBefore||t>=b+p.redAfter)continue
  red=true
  const down=clamp01((t-(a-p.lowerBefore))/(p.lowerBefore-p.downBefore))
  const up=clamp01((b+p.raisedAfter-t)/(p.raisedAfter-p.holdAfter))
  arm=Math.max(arm,Math.min(down,up))
 }
 return {mode:red?'red':dark?'dark':'white',arm,blocked:red}
}

// Keep the track range of each branch while sharing the signal state.
export function crossingStates(crossings,windows,t){
 const combined=windows.slice()
 for(const [k,{signalOwner}] of crossings.entries()){
  if(signalOwner!==undefined&&windows[k].length)combined[signalOwner]=combined[signalOwner].concat(windows[k])
 }
 const states=combined.map(w=>crossingState(w,t))
 return states.map((state,k)=>states[crossings[k].signalOwner]??state)
}

export function crossingLights(mode,ms){
 return {redLeft:mode==='red'&&Math.floor(ms/500)%2===0,redRight:mode==='red'&&Math.floor(ms/500)%2===1,white:mode==='white'&&Math.floor(ms/1000)%2===0}
}
