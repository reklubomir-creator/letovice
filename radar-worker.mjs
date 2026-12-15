import {nearby} from './tools/sky.mjs'
const origins=new Set(['https://reklubomir-creator.github.io','https://letovice.lubarek.cz'])
export class RadarCache {
 constructor(state){this.state=state;this.pending=null}
 async fetch(){
  const storage=this.state.storage,now=Date.now(),last=await storage.get('last')
  if(last&&now-last.time<90000)return Response.json(last)
  if(!this.pending){
   this.pending=(async()=>{
    const attempt=await storage.get('attempt')||0
    if(now-attempt<180000)return null
    await storage.put('attempt',now)
    const r=await fetch('https://api.adsb.lol/v2/point/49.5467/16.5743/15',{headers:{Accept:'application/json','User-Agent':'Vanocni-Letovice/1.5.10'},signal:AbortSignal.timeout(8500)})
    if(!r.ok){
     const retry=Number(r.headers.get('Retry-After'))
     if(r.status===429)await storage.put('attempt',now+Math.max(600000,(Number.isFinite(retry)?retry:0)*1000)-180000)
     return null
    }
    const result=nearby(await r.json(),Date.now())
    await storage.put('last',result);return result
   })().finally(()=>{this.pending=null})
  }
  try{const result=await this.pending;if(result)return Response.json(result)}catch{}
  return Response.json({unavailable:true},{status:503})
 }
}
export default {async fetch(req,env){
 const origin=req.headers.get('Origin')
 const headers={'Access-Control-Allow-Origin':origins.has(origin)?origin:'https://reklubomir-creator.github.io','Vary':'Origin','Cache-Control':'no-store','Content-Type':'application/json'}
 if(req.method!=='GET'||new URL(req.url).pathname!=='/api/obloha')return new Response(null,{status:404,headers})
 if(origin&&!origins.has(origin))return new Response(null,{status:403,headers})
 const response=await env.RADAR.get(env.RADAR.idFromName('letovice')).fetch(req)
 return new Response(response.body,{status:response.status,headers})
}}
