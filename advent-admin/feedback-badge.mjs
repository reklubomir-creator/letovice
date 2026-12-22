// Scope-separated, revocable read-only credential; never an OAuth or admin-session token.
import {prepareSchema} from './feedback-store.mjs'
export const mapDestinations={custom:'https://letovice.lubarek.cz/',pages:'https://reklubomir-creator.github.io/letovice/'}
export const validBadgeFlow=(dest,state)=>Object.hasOwn(mapDestinations,dest)&&typeof state==='string'&&/^[a-f0-9]{32}$/.test(state)
const encoder=new TextEncoder(),base64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const key=secret=>crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])
const scope=(workerOrigin,payload)=>'map-feedback-count-v1|'+workerOrigin+'|'+payload
const schema=`CREATE TABLE IF NOT EXISTS feedback_badge_sessions (id TEXT PRIMARY KEY, session_nonce TEXT NOT NULL, expires INTEGER NOT NULL)`
const ready=new WeakMap()
async function setup(db){
 if(!ready.has(db))ready.set(db,db.batch([db.prepare(schema),db.prepare('CREATE INDEX IF NOT EXISTS feedback_badge_session ON feedback_badge_sessions(session_nonce)'),db.prepare('CREATE INDEX IF NOT EXISTS feedback_badge_expiry ON feedback_badge_sessions(expires)')]).catch(error=>{ready.delete(db);throw error}))
 return ready.get(db)
}
export async function issueBadge(db,secret,workerOrigin,session,dest,state){
 if(!db||!validBadgeFlow(dest,state))return null
 const [,expires,nonce]=session.split('.')
 if(!/^\d{13}$/.test(expires)||!/^[-_\w]{43}$/.test(nonce)||+expires<=Date.now())return null
 await setup(db)
 const id=base64url(crypto.getRandomValues(new Uint8Array(32))),payload=[dest,expires,id].join('.')
 const sig=base64url(await crypto.subtle.sign('HMAC',await key(secret),encoder.encode(scope(workerOrigin,payload))))
 await db.batch([db.prepare('DELETE FROM feedback_badge_sessions WHERE expires<=?').bind(Date.now()),db.prepare('INSERT INTO feedback_badge_sessions (id,session_nonce,expires) VALUES (?,?,?)').bind(id,nonce,+expires)])
 return mapDestinations[dest]+'#'+new URLSearchParams({badge:payload+'.'+sig,badgeState:state})
}
export async function revokeOwnerBadges(db,session){
 if(!db||!session)return
 await setup(db)
 await db.prepare('DELETE FROM feedback_badge_sessions WHERE session_nonce=?').bind(session.split('.')[2]).run()
}
const json=(value,status,headers={})=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}})
export async function badgeCount(request,db,secret,workerOrigin){
 const origin=request.headers.get('Origin'),dest=Object.keys(mapDestinations).find(d=>new URL(mapDestinations[d]).origin===origin)
 if(!dest)return json({error:'Nepovolený původ.'},403)
 const cors={'Access-Control-Allow-Origin':origin,'Vary':'Origin', 'Referrer-Policy':'no-referrer'}
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...cors,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization','Access-Control-Max-Age':'600'}})
 if(!['GET','POST'].includes(request.method))return json({error:'Nepovolená metoda.'},405,cors)
 const token=request.headers.get('Authorization')?.match(/^Bearer ((?:custom|pages)\.\d{13}\.[\w-]{43}\.[\w-]{43})$/)?.[1]
 if(!token)return json({error:'Přihlášení vyžadováno.'},401,cors)
 const [aud,expiry,id,mac]=token.split('.')
 if(aud!==dest||+expiry<=Date.now()||+expiry>Date.now()+900000||!secret)return json({error:'Přihlášení vypršelo.'},401,cors)
 let valid=false
 try{valid=await crypto.subtle.verify('HMAC',await key(secret),Uint8Array.from(atob(mac.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)),encoder.encode(scope(workerOrigin,[aud,expiry,id].join('.'))))}catch{}
 if(!valid)return json({error:'Přihlášení vyžadováno.'},401,cors)
 if(!db)return json({error:'Úložiště není dostupné.'},503,cors)
 try{
  await setup(db)
  const active=await db.prepare('SELECT 1 AS active FROM feedback_badge_sessions WHERE id=? AND expires=? AND expires>?').bind(id,+expiry,Date.now()).first()
  if(!active)return json({error:'Přihlášení vypršelo.'},401,cors)
  if(request.method==='POST'){
   await db.prepare('DELETE FROM feedback_badge_sessions WHERE id=?').bind(id).run()
   return json({ok:true},200,cors)
  }
  await prepareSchema(db)
  const row=await db.prepare('SELECT COUNT(*) AS count FROM map_feedback WHERE resolved=0').bind().first()
  return json({count:Number(row.count)},200,cors)
 }catch{return json({error:'Úložiště není dostupné.'},503,cors)}
}
