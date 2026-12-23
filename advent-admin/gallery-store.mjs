import {importHash} from './gallery-import-hash.mjs'
import {checkPhoto} from './admin-store.mjs'
const releaseAt=Date.parse('2026-12-24T12:00:00+01:00')
const importUntil=Date.parse('2026-12-25T00:00:00+01:00')
const encoder=new TextEncoder()
const allowedOrigins=new Set(['https://letovice.lubarek.cz','https://reklubomir-creator.github.io'])
const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
const fromHex=h=>Uint8Array.from(h.match(/../g)||[],s=>parseInt(s,16))
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)))
const key=s=>crypto.subtle.importKey('raw',encoder.encode(s),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])
async function makeTicket(secret,now){
 const payload=(now+2*3600000)+'.'+hex(crypto.getRandomValues(new Uint8Array(16)))
 return payload+'.'+hex(await crypto.subtle.sign('HMAC',await key(secret),encoder.encode('advent-gallery|'+payload)))
}
async function validTicket(ticket,secret,now){
 if(!secret||!/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(ticket||''))return false
 const [expires,nonce,mac]=ticket.split('.')
 if(Number(expires)<=now||Number(expires)>now+2*3600000)return false
 return crypto.subtle.verify('HMAC',await key(secret),fromHex(mac),encoder.encode('advent-gallery|'+expires+'.'+nonce))
}
const validDay=n=>Number.isInteger(n)&&n>=1&&n<=24
const schema='CREATE TABLE IF NOT EXISTS advent_gallery_2026 (day INTEGER PRIMARY KEY CHECK(day BETWEEN 1 AND 24), address TEXT NOT NULL, part TEXT NOT NULL, place TEXT NOT NULL, photo TEXT, hint TEXT)'
export async function galleryRoute(request,db,secret,now=Date.now()){
 const {pathname,searchParams}=new URL(request.url),method=request.method
 if(!pathname.startsWith('/api/gallery'))return null
 const origin=request.headers.get('Origin')
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin',...(allowedOrigins.has(origin)?{'Access-Control-Allow-Origin':origin}:{} )}
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}})
 if(method==='OPTIONS'&&allowedOrigins.has(origin))return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}})
 if(origin&&!allowedOrigins.has(origin))return json({error:'Nepovolený původ.'},403)
 if(!db||!secret)return json({error:'Galerie není dostupná.'},503)
 try{
  if(pathname==='/api/gallery/import'&&method==='POST'){
   const bearer=request.headers.get('Authorization')||''
   if(now>=importUntil||!bearer.startsWith('Bearer ')||await sha(bearer.slice(7))!==importHash)return json({error:'Přístup odepřen.'},403)
   if(Number(request.headers.get('Content-Length')||0)>650000)return json({error:'Snímek příliš velký.'},413)
   const {day,address,part,place='',photo=null,hint=null}=await request.json()
   if(!validDay(day)||typeof address!=='string'||!address||address.length>100||part!=='Letovice'||(day===24?place!=='namesti':place!=='')||
    (day!==24&&!photo)||![photo,hint].every(p=>p===null||checkPhoto(p)))return json({error:'Neplatný záznam.'},400)
   await db.prepare(schema).run()
   await db.prepare('INSERT INTO advent_gallery_2026(day,address,part,place,photo,hint) VALUES(?,?,?,?,?,?) ON CONFLICT(day) DO UPDATE SET address=excluded.address,part=excluded.part,place=excluded.place,photo=excluded.photo,hint=excluded.hint').bind(day,address,part,place,photo,hint).run()
   return json({ok:true,day,photo:photo!==null,hint:hint!==null})
  }
  const open=now>=releaseAt
  if(pathname==='/api/gallery'&&(method==='GET'||method==='POST')){
   if(!open){
    if(method!=='POST')return json({error:'Galerie je zatím zamčená.'},403)
    const {password}=await request.json()
    if(password!=='2026')return json({error:'Nesprávné heslo.'},403)
   }
   const {results}=await db.prepare('SELECT day,address,part,place,photo IS NOT NULL AS hasPhoto,hint IS NOT NULL AS hasHint FROM advent_gallery_2026 ORDER BY day').all()
   return json({windows:results,ticket:open?null:await makeTicket(secret,now)})
  }
  const match=pathname.match(/^\/api\/gallery\/photo\/(\d{1,2})\/(window|hint)$/)
  if(match&&method==='GET'){
   if(!open&&!await validTicket(searchParams.get('ticket'),secret,now))return json({error:'Galerie je zatím zamčená.'},403)
   const day=Number(match[1]);if(!validDay(day))return json({error:'Nenalezeno.'},404)
   const col=match[2]==='window'?'photo':'hint'
   const row=await db.prepare('SELECT '+col+' AS image FROM advent_gallery_2026 WHERE day=?').bind(day).first()
   if(!row?.image)return json({error:'Nenalezeno.'},404)
   const bytes=Uint8Array.from(atob(row.image),c=>c.charCodeAt(0))
   return new Response(bytes,{headers:{...headers,'Content-Type':'image/jpeg','Cross-Origin-Resource-Policy':'cross-origin','Cache-Control':open?'public, max-age=60':'no-store','Referrer-Policy':'no-referrer'}})
  }
  return json({error:'Nenalezeno.'},404)
 }catch{return json({error:'Galerie není momentálně dostupná.'},503)}
}
