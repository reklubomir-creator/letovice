// Only the fixed public Letovice query is accepted. No visitor location or
// user-supplied URLs are forwarded. Only recent airborne civil returns.
export function nearby(data,now){
 if(!Array.isArray(data.ac)||!Number.isFinite(data.now)||Math.abs(data.now-now)>90000)throw Error('Stale feed')
 const flights=[]
 for(const a of data.ac){
  if((a.dbFlags&1)||a.type!=='adsb_icao'||![a.lat,a.lon,a.track,a.gs,a.alt_baro,a.seen_pos].every(Number.isFinite)||a.seen_pos<0||a.seen_pos>45||a.alt_baro<1)continue
  const x=(a.lon-16.574317)*72.36,y=(49.54668-a.lat)*111.23
  if(Math.hypot(x,y)>25)continue
  const clean=t=>typeof t==='string'?t.trim().replace(/[^A-Z0-9-]/g,'').slice(0,10):''
  flights.push({x,y,course:a.track,speed:Math.round(a.gs*1.852),alt:Math.round(a.alt_baro*.3048),name:clean(a.flight),model:clean(a.t),description:typeof a.desc==='string'?a.desc.trim().slice(0,100):'',registration:clean(a.r),time:data.now-1000*a.seen_pos})
 }
 return {time:data.now,flights:flights.sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y))}
}
let pending,retry=0
async function aircraft(){
 const r=await fetch('https://api.adsb.lol/v2/point/49.5467/16.5743/15',{headers:{Accept:'application/json'},signal:AbortSignal.timeout(8500)})
 if(!r.ok){retry=Date.now()+1000*(Number(r.headers.get('Retry-After'))||60);throw Error('Unavailable')}
 return nearby(await r.json(),Date.now())
}
export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname
  if(path!=='/api/obloha')return env.ASSETS.fetch(request)
  if(request.method!=='GET')return new Response(null,{status:405})
  const headers={'cache-control':'no-store'}
  try{
   if(Date.now()<retry)throw Error('Limit')
   pending??=aircraft().finally(()=>{pending=null})
   return Response.json(await pending,{headers})
  }catch{return Response.json({unavailable:true},{status:503,headers})}
 }
}
