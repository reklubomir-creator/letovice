import {nearby} from './tools/sky.mjs'

const origins=new Set(['https://reklubomir-creator.github.io','https://letovice.lubarek.cz'])
const upstream='https://api.adsb.lol/v2/point/49.5467/16.5743/15'
const source={name:'adsb.lol',url:'https://www.adsb.lol/',license:'ODbL 1.0'}
const refreshMs=120000,freshMs=165000
const fresh=(last,now)=>last&&Number.isFinite(last.time)&&Math.abs(now-last.time)<=freshMs
export function retryAt(value,now){
 const delay=value?.trim()
 if(!delay)return now+refreshMs
 const date=/^\d+$/.test(delay)?now+Number(delay)*1000:Date.parse(delay)
 return Number.isFinite(date)?Math.max(now+refreshMs,date):now+refreshMs
}
export class RadarCache {
 constructor(state,env){this.storage=state.storage;this.env=env;this.pending=null}
 async sample(){
  const {storage}=this, now=Date.now()
  const [last,after,reason]=await Promise.all([storage.get('adsblol:last'),storage.get('adsblol:nextAttempt'),storage.get('adsblol:reason')])
  if(Number.isFinite(after)&&now<after)return {last,after,reason}
  let nextAttempt=now+refreshMs
  const fail=async reason=>{await storage.put('adsblol:reason',reason);return {last,after:nextAttempt,reason}}
  await storage.put('adsblol:nextAttempt',nextAttempt)
  try{
   const key=this.env?.ADSB_LOL_API_KEY
   if(typeof key!=='string'||!key.trim()){
    nextAttempt=now+3600000;await storage.put('adsblol:nextAttempt',nextAttempt);return fail('missing-key')
   }
   const r=await fetch(upstream,{headers:{Accept:'application/json','x-api-key':key},redirect:'manual',signal:AbortSignal.timeout(8500)}).catch(e=>{throw new Error(e?.name==='TimeoutError'?'upstream-timeout':'upstream-connection')})
   if(!r.ok){
    if(r.status===401||r.status===403){
     nextAttempt=now+3600000;await storage.put('adsblol:nextAttempt',nextAttempt)
    }else if(r.status===429||r.status===503){
     nextAttempt=retryAt(r.headers.get('Retry-After'),Date.now())
     await storage.put('adsblol:nextAttempt',nextAttempt)
    }
    return fail('http-'+r.status)
   }
   let data;try{data=await r.json()}catch{return fail('invalid-json')}
   const stamp=Number.isFinite(data?.now)&&data.now<1e12?data.now*1000:data?.now
   let result;try{result={...nearby({...data,now:stamp},Date.now()),source}}catch{return fail('invalid-or-stale-feed')}
   await storage.put('adsblol:last',result)
   await storage.put('adsblol:reason',null)
   return {last:result,after:nextAttempt}
  }catch(e){return fail(['upstream-timeout','upstream-connection'].includes(e?.message)?e.message:'relay-error')}
 }
 async fetch(){
  this.pending??=this.sample().finally(()=>{this.pending=null})
  let result
  try{result=await this.pending}catch{}
  const now=Date.now()
  if(fresh(result?.last,now))return Response.json(result.last)
  const seconds=Math.max(1,Math.ceil(((result?.after??(now+refreshMs))-now)/1000))
  return Response.json({unavailable:true,source,reason:result?.reason??'relay-error'},{status:503,headers:{'Retry-After':String(seconds)}})
 }
}
export default {async fetch(req,env){
 const origin=req.headers.get('Origin')
 const headers=new Headers({'Vary':'Origin','Cache-Control':'no-store','Content-Type':'application/json'})
 if(origin&&origins.has(origin)){
  headers.set('Access-Control-Allow-Origin',origin)
  headers.set('Access-Control-Expose-Headers','Retry-After')
 }
 const url=new URL(req.url)
 if(url.pathname!=='/api/obloha'||url.search)return new Response(null,{status:404,headers})
 if(req.method!=='GET')return new Response(null,{status:405,headers})
 if(origin&&!origins.has(origin))return new Response(null,{status:403,headers})
 let response
 try{response=await env.RADAR.get(env.RADAR.idFromName('letovice')).fetch('https://radar.internal/api/obloha')}
 catch{return Response.json({unavailable:true,source},{status:503,headers:{...Object.fromEntries(headers),'Retry-After':'120'}})}
 const retry=response.headers.get('Retry-After')
 if(retry)headers.set('Retry-After',retry)
 return new Response(response.body,{status:response.status,headers})
}}
