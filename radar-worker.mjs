import {nearby} from './tools/sky.mjs'

const origins=new Set(['https://reklubomir-creator.github.io','https://letovice.lubarek.cz'])
const upstream='https://opendata.adsb.fi/api/v3/lat/49.5467/lon/16.5743/dist/15'
const source={name:'adsb.fi',url:'https://adsb.fi/'}
const refreshMs=45000,freshMs=90000
const fresh=(last,now)=>last&&Number.isFinite(last.time)&&Math.abs(now-last.time)<=freshMs
export function retryAt(value,now){
 const delay=value?.trim()
 if(!delay)return now+refreshMs
 const date=/^\d+$/.test(delay)?now+Number(delay)*1000:Date.parse(delay)
 return Number.isFinite(date)?Math.max(now+refreshMs,date):now+refreshMs
}
export class RadarCache {
 constructor(state){this.storage=state.storage;this.pending=null}
 async sample(){
  const {storage}=this, now=Date.now()
  const [last,after]=await Promise.all([storage.get('last'),storage.get('nextAttempt')])
  if(Number.isFinite(after)&&now<after)return {last,after}
  let nextAttempt=now+refreshMs
  await storage.put('nextAttempt',nextAttempt)
  try{
   const r=await fetch(upstream,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(8500)})
   if(!r.ok){
    if(r.status===429||r.status===503){
     nextAttempt=retryAt(r.headers.get('Retry-After'),Date.now())
     await storage.put('nextAttempt',nextAttempt)
    }
    return {last,after:nextAttempt}
   }
   const data=await r.json()
   const stamp=Number.isFinite(data?.now)&&data.now<1e12?data.now*1000:data?.now
   const result={...nearby({...data,now:stamp},Date.now()),source}
   await storage.put('last',result)
   return {last:result,after:nextAttempt}
  }catch{return {last,after:nextAttempt}}
 }
 async fetch(){
  this.pending??=this.sample().finally(()=>{this.pending=null})
  let result
  try{result=await this.pending}catch{}
  const now=Date.now()
  if(fresh(result?.last,now))return Response.json(result.last)
  const seconds=Math.max(1,Math.ceil(((result?.after??(now+refreshMs))-now)/1000))
  return Response.json({unavailable:true,source},{status:503,headers:{'Retry-After':String(seconds)}})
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
 catch{return Response.json({unavailable:true,source},{status:503,headers:{...Object.fromEntries(headers),'Retry-After':'45'}})}
 const retry=response.headers.get('Retry-After')
 if(retry)headers.set('Retry-After',retry)
 return new Response(response.body,{status:response.status,headers})
}}
