import {geo,wgs,clamp} from './geo.js'
import {railLift} from './bridge.js'
import {panel} from './oriented-props.js'
const key='letovice-osm-rail-signals-v1',day=86400000
const endpoints=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']
export function nearestTrack(p,tracks){
 let best=null
 for(const [lane,t] of tracks.entries())for(let i=1;i<t.pts.length;i++){
  const [x,y]=t.pts[i-1],dx=t.pts[i][0]-x,dy=t.pts[i][1]-y,L=Math.hypot(dx,dy)
  if(L<.001||Math.abs(x-p[0])>L+8||Math.abs(y-p[1])>L+8)continue
  const f=clamp(((p[0]-x)*dx+(p[1]-y)*dy)/(L*L),0,1),gap=Math.hypot(x+f*dx-p[0],y+f*dy-p[1])
  if(!best||gap<best.gap)best={lane,at:t.d[i-1]+f*L,len:t.len,dx:dx/L,dy:dy/L,gap}
 }
 return best&&best.gap<=3.5?best:null
}
export function parseSignals(elements,tracks){
 const nodes=elements.filter(e=>e.type==='node'),ways=elements.filter(e=>e.type==='way'&&e.geometry&&e.nodes),out=[]
 for(const n of nodes){
  const t=n.tags||{},prefix=['combined','main','distant'].find(k=>t['railway:signal:'+k])
  if(!prefix)continue
  const pre='railway:signal:'+prefix,form=t[pre+':form']
  if(form&&form!=='light')continue
  const direction=t['railway:signal:direction'],side=t['railway:signal:position']
  if(!['forward','backward','both'].includes(direction)||['bridge','overhead','in_track'].includes(side))continue
  const way=ways.find(w=>w.nodes.includes(n.id))
  if(!way)continue
  const i=way.nodes.indexOf(n.id),A=way.geometry[Math.max(0,i-1)],B=way.geometry[Math.min(way.nodes.length-1,i+1)]
  if(!A||!B)continue
  const p=geo([n.lon,n.lat]),a=geo([A.lon,A.lat]),b=geo([B.lon,B.lat]),L=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(!L)continue
  const dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L,track=nearestTrack(p,tracks)
  for(const sign of direction==='both'?[1,-1]:[direction==='forward'?1:-1]){
   const offset=side==='left'?-1:side==='right'?1:sign
   const reverse=track?sign*(dx*track.dx+dy*track.dy)<0:false
   const states=t[pre+':states']||'',height=t[pre+':height']
   out.push({id:n.id,ref:t.ref||'',x:p[0]-dy*offset*2.35,y:p[1]+dx*offset*2.35,nx:-dx*sign,ny:-dy*sign,
    lane:track?.lane,at:track?(reverse?track.len-track.at:track.at):null,len:track?.len,reverse,
    distant:prefix==='distant',yellow:prefix!=='main'||/vystraha|warning|yellow/.test(states),height:height==='dwarf'?.8:Number(height)>0?Number(height):4.5})
  }
 }
 return out
}
// Illustrative aspects only; no real railway interlocking.
export function signalAspect(s,trains){
 if(s.lane==null)return 'off'
 let approaching=false,blocked=false,caution=false
 for(const t of trains){
  if(t.done||t.track!==s.lane)continue
  const tail=t.at-(t.count-1)*18-8.7,head=t.at+8.7
  if(head<0||tail>s.len)continue
  if(t.reverse!==s.reverse){blocked=true;continue}
  if(head<=s.at&&s.at-head<500)approaching=true
  if(head>s.at&&tail<s.at+300)blocked=true
  else if(tail>=s.at+300&&tail<s.at+700)caution=true
 }
 if(s.distant)return blocked||caution||!approaching?'yellow':'green'
 if(blocked||!approaching)return 'red'
 return caution&&s.yellow?'yellow':'green'
}
export function loadRailSignals(tracks,update){
 const set=(elements,source,meta={})=>update(parseSignals(elements,tracks),source,meta)
 let cached
 try{cached=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(cached?.elements)){set(cached.elements,'cache',{provider:cached.provider,checkedAt:cached.time,datasetTime:cached.datasetTime});if(Date.now()-cached.time<7*day)return}}catch{}
 const points=tracks.flatMap(t=>t.pts.map(wgs))
 if(!points.length){update([],'unavailable');return}
 const lons=points.map(p=>p[0]),lats=points.map(p=>p[1])
 const bbox=[Math.min(...lats)-.002,Math.min(...lons)-.002,Math.max(...lats)+.002,Math.max(...lons)+.002].map(x=>x.toFixed(5)).join(',')
 const query='[out:json][timeout:20];node["railway"="signal"]('+bbox+')->.s;way(bn.s)["railway"="rail"];out geom;.s out body;'
 ;(async()=>{
  for(const url of endpoints){
   try{
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000)
    let data
    try{const r=await fetch(url+'?data='+encodeURIComponent(query),{signal:controller.signal});if(!r.ok)throw Error(r.status);data=await r.json()}finally{clearTimeout(timer)}
    if(!Array.isArray(data.elements)||data.remark)continue
    const meta={provider:url,checkedAt:Date.now(),datasetTime:data.osm3s?.timestamp_osm_base||null}
    set(data.elements,'osm',meta)
    try{localStorage.setItem(key,JSON.stringify({time:meta.checkedAt,provider:url,datasetTime:meta.datasetTime,elements:data.elements}))}catch{}
    return
   }catch{}
  }
  if(!Array.isArray(cached?.elements))update([],'unavailable')
 })()
}
export function drawRailSignal(M,s,aspect){
 const {c}=M,z=railLift(s.x,s.y),p=M.screen(s.x,s.y,z),top=M.screen(s.x,s.y,z+s.height)
 const radius=Math.max(2,M.z*.5)
 c.save()
 M.clipStatic?.(p[0],p[1],top[0]-radius*3,top[1]-radius*3,p[0]+radius*3,p[1]+radius)
 const stroke=(A,B,color,width)=>{c.beginPath();c.moveTo(...A);c.lineTo(...B);c.strokeStyle=color;c.lineWidth=Math.max(.65,width*M.z);c.stroke()}
 stroke(p,top,'#454957',.23);stroke(p,top,'#c7c9c7',.12)
 if(s.height>1.5&&!s.distant)for(let i=0;i<5;i++){
  const y=.35+i*.42
  stroke(M.screen(s.x,s.y,z+y),M.screen(s.x,s.y,z+y+.29),i%2?'#f0e9dd':'#b63737',.24)
 }
 const lamps=s.distant?['yellow','green']:s.yellow?['yellow','green','red']:['green','red']
 panel(c,M.screen,M.cam,s.x,s.y,z+s.height,s.nx,s.ny,.62,lamps.length*.38+.15,.18,(ctx,w,h)=>{
  ctx.fillStyle='#252631';ctx.fillRect(-w,-h,2*w,2*h)
  for(const [i,lamp] of lamps.entries()){
   const y=-h+.27+i*.38
   ctx.beginPath();ctx.arc(0,y,.14,0,Math.PI*2);ctx.fillStyle=aspect===lamp?({red:'#ff3748',green:'#50ff91',yellow:'#ffd33f'}[lamp]):'#41434b'
   if(aspect===lamp){ctx.shadowBlur=M.z*.7;ctx.shadowColor=ctx.fillStyle}
   ctx.fill();ctx.shadowBlur=0
  }
 },(ctx,w,h)=>{ctx.fillStyle='#70747a';ctx.fillRect(-w,-h,2*w,2*h)})
 c.restore()
}
