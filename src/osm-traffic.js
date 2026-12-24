import {geo,along,clamp} from './geo.js'
const kmh=t=>typeof t==='string'&&/^\d+(?:\.\d+)?$/.test(t)&&Number(t)>0&&Number(t)<=200?Number(t)/3.6:null
const metres=t=>typeof t==='string'&&/^\s*\d+(?:\.\d+)?\s*m?\s*$/.test(t)&&parseFloat(t)>=2&&parseFloat(t)<=20?parseFloat(t):null
const blocked=t=>['no','private','destination','customers','delivery','agricultural','forestry'].includes(t)
export function directionAllowed(tags,sign){
 const one=tags.oneway??(tags.junction==='roundabout'?'yes':null)
 return !((['yes','1','true'].includes(one)&&sign<0)||(one==='-1'&&sign>0))
}
export function roadAccess(tags){return !blocked(tags.motorcar??tags.motor_vehicle??tags.vehicle??tags.access)}
export function speedFor(tags,sign){return kmh(tags[sign>0?'maxspeed:forward':'maxspeed:backward']??tags.maxspeed)}
// A small spatial grid of source segments, not the simplified visual geometry.
export function networkMatcher(ways={}){
 const cells=new Map(),cell=32,key=(x,y)=>x+':'+y
 for(const [id,w] of Object.entries(ways)){
  const p=w.coords.map(geo)
  for(let i=1;i<p.length;i++){
   const [x,y]=p[i-1],[u,v]=p[i],dx=u-x,dy=v-y,len=Math.hypot(dx,dy)
   if(len<.1)continue
   const e={id:Number(id),x,y,dx:dx/len,dy:dy/len,len,tags:w.tags||{}}
   for(let a=Math.floor((Math.min(x,u)-4)/cell);a<=Math.floor((Math.max(x,u)+4)/cell);a++)
    for(let b=Math.floor((Math.min(y,v)-4)/cell);b<=Math.floor((Math.max(y,v)+4)/cell);b++){
     const k=key(a,b),list=cells.get(k)||[];list.push(e);cells.set(k,list)
    }
  }
 }
 return (x,y,dx,dy)=>{
  let best=null,other=Infinity
  for(const e of cells.get(key(Math.floor(x/cell),Math.floor(y/cell)))||[]){
   const dot=dx*e.dx+dy*e.dy
   if(Math.abs(dot)<.88)continue
   const t=clamp((x-e.x)*e.dx+(y-e.y)*e.dy,0,e.len)
   const gap=Math.hypot(x-e.x-t*e.dx,y-e.y-t*e.dy)
   if(gap>2.2)continue
   const score=gap+(1-Math.abs(dot))*3
   if(!best||score<best.score){if(best&&best.id!==e.id)other=Math.min(other,best.score);best={...e,score,sign:Math.sign(dot)}}
   else if(best.id!==e.id)other=Math.min(other,score)
  }
  return best&&other-best.score>.35?best:null
 }
}
export function routeRules(roads={},restrictions=[]){
 const match=networkMatcher(roads)
 const byFrom=new Map()
 for(const r of restrictions){const list=byFrom.get(r.from)||[];list.push({...r,p:geo(r.coord)});byFrom.set(r.from,list)}
 return route=>{
  const spans=[],samples=[]
  for(let i=1;i<route.pts.length;i++){
   const start=route.d[i-1],end=route.d[i],n=Math.max(1,Math.ceil((end-start)/4))
   if(end-start<.01)continue
   for(let j=0;j<n;j++){
    const lo=start+(end-start)*j/n,hi=start+(end-start)*(j+1)/n,at=(lo+hi)/2
    const [x,y,dx,dy]=along(route,at),m=match(x,y,dx,dy)
    const v={lo,hi,at,x,y,dx,dy,m};samples.push(v)
    if(!m)continue
    const speed=speedFor(m.tags,m.sign)
    const w=metres(m.tags.width)
    if(speed||w)spans.push({lo,hi,speed,width:w})
   }
  }
  // Require sustained matching before suppressing a simulated route.
  const reasons=new Set()
  for(let i=1;i<samples.length;i++){
   const a=samples[i-1],b=samples[i]
   if(a.m&&b.m&&a.m.id===b.m.id&&a.m.sign===b.m.sign&&b.hi-a.lo>=5){
    if(!directionAllowed(b.m.tags,b.m.sign))reasons.add('oneway')
    if(!roadAccess(b.m.tags))reasons.add('access')
   }
  }
  // A mapped restriction is applied only at its exact via node, with
  // a confident incoming and outgoing way match (including same-way U-turn).
  for(let i=0;i<samples.length;i++){
   const a=samples[i];if(!a.m)continue
   for(const r of byFrom.get(a.m.id)||[]){
    if(Math.hypot(a.x-r.p[0],a.y-r.p[1])>9)continue
    for(let j=i+1;j<samples.length&&samples[j].at-a.at<=18;j++){
     const b=samples[j];if(!b.m||Math.hypot(b.x-r.p[0],b.y-r.p[1])>9)continue
     const turn=a.m.id!==b.m.id||a.m.sign!==b.m.sign
     if(!turn)continue
     // The route must actually pass close to the mapped via point.
     if(!samples.slice(i,j+1).some(q=>Math.hypot(q.x-r.p[0],q.y-r.p[1])<=3.5))continue
     const prohibited=r.kind.startsWith('only_')?b.m.id!==r.to:r.kind==='no_u_turn'&&r.from===r.to?b.m.id===r.to&&a.m.sign!==b.m.sign:b.m.id===r.to
     if(prohibited)reasons.add('restriction:'+r.id)
     break
    }
   }
  }
  route.osmRules={spans,reasons:[...reasons]}
  return route
 }
}
export function routeSpeed(route,at,fallback,multiplier=1){
 let limit=fallback
 const spans=route?.osmRules?.spans||[]
 let lo=0,hi=spans.length
 while(lo<hi){const m=(lo+hi)>>1;if(spans[m].hi<at)lo=m+1;else hi=m}
 for(let i=lo;i<spans.length;i++){
  const s=spans[i]
  if(s.lo>at+Math.max(12,fallback*fallback/4))break
  if(s.speed!=null)limit=Math.min(limit,Math.sqrt((s.speed*multiplier)**2+4*Math.max(0,s.lo-at)))
 }
 return limit
}
export function railSpeedProfile(track,match){
 const spans=[]
 for(let i=0;i<track.len;i+=12){
  const hi=Math.min(i+12,track.len),[x,y,dx,dy]=along(track,(i+hi)/2),m=match(x,y,dx,dy)
  const speed=m&&speedFor(m.tags,m.sign)
  if(speed)spans.push({lo:i,hi,speed})
 }
 track.osmRules={spans,reasons:[]}
 return track
}

// Only switches located on BOTH existing animated track axes may create a
// shared reservation. A nearby parallel track is not a connection.
export function sharedSwitches(tracks,switches=[]){
 const out=[]
 for(const sw of switches){
  const [x,y]=geo(sw.coord),positions=[]
  for(const t of tracks){
   let best=Infinity,at=null
   for(let i=1;i<t.pts.length;i++){
    const [a,b]=t.pts[i-1],[u,v]=t.pts[i],dx=u-a,dy=v-b,len2=dx*dx+dy*dy
    if(!len2||x<Math.min(a,u)-1.4||x>Math.max(a,u)+1.4||y<Math.min(b,v)-1.4||y>Math.max(b,v)+1.4)continue
    const f=clamp(((x-a)*dx+(y-b)*dy)/len2,0,1),gap=Math.hypot(x-a-dx*f,y-b-dy*f)
    if(gap<best){best=gap;at=t.d[i-1]+f*(t.d[i]-t.d[i-1])}
   }
   positions.push(best<=1.4?at:null)
  }
  if(positions.filter(p=>p!=null).length>1)out.push({id:sw.id,positions})
 }
 return out
}
export function switchLimit(state,others,switches,lengths){
 let limit=Infinity
 for(const sw of switches){
  const p=sw.positions[state.track];if(p==null)continue
  const at=state.reverse?lengths[state.track]-p:p
  if(state.at+8.7>at-5)continue // already committed to the switch
  for(const o of others){
   if(o.track===state.track||o.done)continue
   const q=sw.positions[o.track];if(q==null)continue
   const other=o.reverse?lengths[o.track]-q:q
   const head=o.at+8.7,tail=o.at-(o.count-1)*18-8.7
   if(head>=other-5&&tail<=other+5){limit=Math.min(limit,at-14);continue}
   // Stable priority for two approaching trains; no sideways jumps.
   const ownGap=at-state.at,otherGap=other-o.at
   if(otherGap>=0&&otherGap<120&&ownGap<120&&(otherGap<ownGap-1||Math.abs(otherGap-ownGap)<=1&&String(o.key)<String(state.key)))limit=Math.min(limit,at-14)
  }
 }
 return limit
}

export function switchSpawnClear(state,others,switches,lengths){
 for(const sw of switches){
  const p=sw.positions[state.track];if(p==null)continue
  const at=state.reverse?lengths[state.track]-p:p
  const head=state.at+8.7,tail=state.at-(state.count-1)*18-8.7
  if(head<at-5||tail>at+5)continue
  for(const o of others){
   if(o.track===state.track||o.done)continue
   const q=sw.positions[o.track];if(q==null)continue
   const other=o.reverse?lengths[o.track]-q:q
   if(o.at+8.7>=other-5&&o.at-(o.count-1)*18-8.7<=other+5)return false
  }
 }
 return true
}
