// Advent administration 1.9.13: authenticated drafts and explicit publication.
import {storageRoute} from './admin-store.mjs'
import {galleryRoute} from './gallery-store.mjs'
import {feedbackPublic,feedbackAdmin} from './feedback-store.mjs'
import {badgeCount,issueBadge,revokeOwnerBadges,validBadgeFlow} from './feedback-badge.mjs'
// Separate origin, top-level navigation only. No GitHub token in browser storage.
const owner=340604736 // reklubomir-creator, verified via GitHub repository metadata
const encoder=new TextEncoder()
const base64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const random=()=>base64url(crypto.getRandomValues(new Uint8Array(32)))
const digest=async value=>base64url(await crypto.subtle.digest('SHA-256',encoder.encode(value)))
const key=secret=>crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])
const cookie=(name,value,age)=>`__Host-${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`
function readCookie(request,name){
 return request.headers.get('Cookie')?.split(/;\s*/).find(s=>s.startsWith('__Host-'+name+'='))?.split('=')[1]
}
async function session(secret,origin){
 const payload=owner+'.'+(Date.now()+900000)+'.'+random()
 const signature=await crypto.subtle.sign('HMAC',await key(secret),encoder.encode(origin+'|'+payload))
 return payload+'.'+base64url(signature)
}
async function authenticated(request,secret,origin){
 const value=readCookie(request,'advent')
 if(!value||!/^\d+\.\d{13}\.[\w-]{43}\.[\w-]{43}$/.test(value))return false
 const [id,expires,nonce,mac]=value.split('.')
 if(Number(id)!==owner||Number(expires)<=Date.now())return false
 const signature=Uint8Array.from(atob(mac.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 return crypto.subtle.verify('HMAC',await key(secret),signature,encoder.encode(origin+'|'+[id,expires,nonce].join('.')))
}
function reply(status,message,cookies=[],location){
 const headers=new Headers({'Cache-Control':'no-store','Content-Type':'text/plain; charset=utf-8',
  'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
  'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; base-uri 'none'"})
 for(const c of cookies)headers.append('Set-Cookie',c)
 if(location)headers.set('Location',location)
 return new Response(message,{status,headers})
}
const clearFlow=cookie('flow','',0)
async function handle(request,env){
 const {origin,pathname,searchParams,protocol}=new URL(request.url)
 const get=request.method==='GET'
 if(protocol!=='https:')return reply(403,'Použijte HTTPS.')
 if(get&&pathname==='/health')return reply(200,'letovice-advent')
 if(pathname.startsWith('/api/gallery'))return galleryRoute(request,env.ADVENT_DB,env.GITHUB_CLIENT_SECRET)
 if(pathname==='/api/feedback')return feedbackPublic(request,env.ADVENT_DB)
 if(pathname==='/api/feedback/count')return badgeCount(request,env.ADVENT_DB,env.GITHUB_CLIENT_SECRET,origin)
 if(get&&env.ADVENT_DB&&(pathname==='/api/published'||pathname.startsWith('/api/photos/'))){
  const response=await storageRoute(request,env.ADVENT_DB,pathname)
  if(response)return response
 }
 const {GITHUB_CLIENT_ID:id,GITHUB_CLIENT_SECRET:secret}=env
 if(!id||!secret)return reply(503,'Správa zatím není nastavena.')
 const callback=origin+'/callback'
 if(get&&pathname==='/badge/connect'){
  const dest=searchParams.get('badge'),state=searchParams.get('badgeState')
  if(!validBadgeFlow(dest,state))return reply(400,'Neplatný návrat do mapy.')
  if(!await authenticated(request,secret,origin))return reply(303,'',[], '/login?'+new URLSearchParams({badge:dest,badgeState:state}))
  const url=await issueBadge(env.ADVENT_DB,secret,origin,readCookie(request,'advent'),dest,state)
  return url?reply(303,'',[],url):reply(503,'Oznámení nejsou dostupná.')
 }
 if(get&&pathname==='/badge/review')return reply(303,'',[],await authenticated(request,secret,origin)?'/#feedback-review':'/login')
 if(get&&pathname==='/login'){
  const dest=searchParams.get('badge'),badgeState=searchParams.get('badgeState')
  if((dest!==null||badgeState!==null)&&!validBadgeFlow(dest,badgeState))return reply(400,'Neplatný návrat do mapy.')
  const verifier=random(),state=random()
  const query=new URLSearchParams({client_id:id,redirect_uri:callback,state,
   code_challenge:await digest(verifier),code_challenge_method:'S256',scope:''})
  return reply(303,'',[cookie('flow',[state,verifier,...(dest?[dest,badgeState]:[])].join('.'),600)],'https://github.com/login/oauth/authorize?'+query)
 }
 if(get&&pathname==='/callback'){
  const [state,verifier,dest,badgeState]=(readCookie(request,'flow')||'').split('.')
  const code=searchParams.get('code')
  if(!state||!verifier||state!==searchParams.get('state')||!code)return reply(403,'Neplatné přihlášení.',[clearFlow])
  const headers={Accept:'application/json','User-Agent':'letovice-advent'}
  const exchange=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers,redirect:'manual',
   body:new URLSearchParams({client_id:id,client_secret:secret,code,redirect_uri:callback,code_verifier:verifier})})
  const token=exchange.ok?await exchange.json():null
  if(!token?.access_token||token.scope)return reply(403,'Přihlášení odmítnuto.',[clearFlow])
  const user=await fetch('https://api.github.com/user',{redirect:'manual',headers:{...headers,Authorization:'Bearer '+token.access_token}})
  if(!user.ok||(await user.json()).id!==owner)return reply(403,'Přístup odepřen.',[clearFlow])
  const value=await session(secret,origin),cookies=[clearFlow,cookie('advent',value,900)]
  if(dest){
   const url=await issueBadge(env.ADVENT_DB,secret,origin,value,dest,badgeState)
   return url?reply(303,'',cookies,url):reply(503,'Oznámení nejsou dostupná.',cookies)
  }
  return reply(303,'',cookies,'/')
 }
 if(!get&&request.headers.get('Origin')!==origin)return reply(403,'Nepovolený původ.')
 if(!await authenticated(request,secret,origin))return reply(401,'Přihlaste se na /login.')
 if(pathname==='/admin/feedback'||pathname.startsWith('/admin/feedback/'))return feedbackAdmin(request,env.ADVENT_DB,pathname)
 if(request.method==='POST'&&pathname==='/logout'){
  await revokeOwnerBadges(env.ADVENT_DB,readCookie(request,'advent'))
  return reply(200,'Odhlášeno.',[cookie('advent','',0)])
 }
 if(env.ADVENT_DB&&((get&&pathname==='/')||pathname.startsWith('/admin/'))){
  const {document,css,script,addresses}=await import('./ui.bundle.mjs')
  const page=(body,type)=>new Response(body,{headers:{
   'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
   'Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src data: blob:; frame-src https://letovice.lubarek.cz; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"}})
  if(get&&pathname==='/')return page(document,'text/html')
  if(get&&pathname==='/admin/style.css')return page(css,'text/css')
  if(get&&pathname==='/admin/form.js')return page(script,'text/javascript')
  if(get&&pathname==='/admin/addresses')return page(JSON.stringify(addresses),'application/json')
  const response=await storageRoute(request,env.ADVENT_DB,pathname,addresses)
  if(response)return response
 }
 if(get&&pathname==='/')return reply(200,'Přihlášení správce ověřeno. Úložiště zatím není připojené.')
 return reply(404,'Nenalezeno.')
}
export default {async fetch(request,env){
 try{return await handle(request,env)}catch{return reply(502,'Ověření není dostupné.',[clearFlow])}
}}
