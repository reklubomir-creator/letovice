const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export function modeHysteresis(initial='walk'){
 let mode=initial,candidate=null,since=0
 return {
  update(proposed,fix){
   if(!Number.isFinite(fix.time)||fix.accuracy==null||fix.accuracy>35)return mode
   if(proposed===mode){candidate=null;return mode}
   if(candidate!==proposed){candidate=proposed;since=fix.time;return mode}
   const threshold=mode==='vehicle'?15000:mode==='bike'&&proposed==='walk'?7000:1800
   if(fix.time-since>=threshold){mode=candidate;candidate=null}
   return mode
  },
  get mode(){return mode}
 }
}
// No extrapolation: the displayed point never travels beyond the most recent
// accepted fix. Each correction starts at the currently displayed position.
export function ownGpsMotion(){
 let fix=null,segment=null,heading=0,knownHeading=false,suspicious=null,received=0
 function at(now,motion=true){
  if(!segment)return null
  const p=motion?clamp((now-segment.start)/segment.duration,0,1):1,t=p*p*(3-2*p)
  const xy=segment.from.map((v,i)=>v+(segment.to[i]-v)*t)
  const h=segment.angle+angleDelta(segment.angle,heading)*t
  return {xy,heading:h,headingKnown:knownHeading,speed:fix.speed,accuracy:fix.accuracy,
   age:Math.max(0,now-received),moving:p<1&&Math.hypot(segment.to[0]-segment.from[0],segment.to[1]-segment.from[1])>.2}
 }
 function push(next,now){
  if(!next?.inside||!next.xy?.every(Number.isFinite)||fix&&next.time<=fix.time)return false
  if(fix&&next.accuracy!=null&&next.accuracy>35)return false
  const previous=fix,gap=previous?(next.time-previous.time)/1000:0
  const travel=previous?Math.hypot(next.xy[0]-previous.xy[0],next.xy[1]-previous.xy[1]):0
  if(previous&&travel>Math.max(50,gap*45+(previous.accuracy??20)+(next.accuracy??20))){
   if(!suspicious||next.time<=suspicious.time||Math.hypot(next.xy[0]-suspicious.xy[0],next.xy[1]-suspicious.xy[1])>25){suspicious=next;return false}
  }
  suspicious=null
  const old=at(now)
  if(Number.isFinite(next.heading)&&next.speed>=.7){heading=next.heading*Math.PI/180;knownHeading=true}
  else if(previous&&travel>Math.max(2,Math.min(10,next.accuracy??10))&&gap<=15){heading=Math.atan2(next.xy[0]-previous.xy[0],-(next.xy[1]-previous.xy[1]));knownHeading=true}
  fix=next;received=now
  segment={from:old?.xy??next.xy.slice(),to:next.xy.slice(),angle:old?.heading??heading,start:now,duration:old?clamp(gap*1000,350,2400):1}
  return true
 }
 return {push,at}
}

// A purely visual conflict with an estimated own car can be suppressed only
// when GPS is fresh and precise. No simulation/real vehicle position changes.
export function ownVisualOpacity(pose,own){
 if(own?.mode!=='vehicle'||!own.headingKnown||own.accuracy==null||own.accuracy>12||own.age>3000)return 1
 const a={x:own.xy[0],y:own.xy[1],dx:Math.sin(own.heading),dy:-Math.cos(own.heading),half:2.4,width:1.04}
 const b=pose,dx=b.x-a.x,dy=b.y-a.y
 if(Math.hypot(dx,dy)>a.half+b.half+4)return 1
 let separation=-Infinity
 for(const [x,y] of [[a.dx,a.dy],[-a.dy,a.dx],[b.dx,b.dy],[-b.dy,b.dx]]){
  const radius=v=>Math.abs(x*v.dx+y*v.dy)*v.half+Math.abs(-x*v.dy+y*v.dx)*v.width
  separation=Math.max(separation,Math.abs(x*dx+y*dy)-radius(a)-radius(b))
 }
 return clamp(separation/1.5,0,1)
}
