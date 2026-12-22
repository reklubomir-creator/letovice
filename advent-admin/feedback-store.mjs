const allowed=new Set(['https://letovice.lubarek.cz','https://reklubomir-creator.github.io'])
const day=86_400_000, hour=3_600_000, maxBytes=4096
const schema=["CREATE TABLE IF NOT EXISTS map_feedback(\n id TEXT PRIMARY KEY, created INTEGER NOT NULL, lat REAL NOT NULL, lon REAL NOT NULL,\n era TEXT NOT NULL CHECK(era IN ('now','future')), source TEXT NOT NULL CHECK(source IN ('center','selected')),\n message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 700), fingerprint TEXT NOT NULL,\n resolved INTEGER NOT NULL DEFAULT 0 CHECK(resolved IN (0,1))\n)", "\nCREATE INDEX IF NOT EXISTS map_feedback_created ON map_feedback(created)", "\nCREATE INDEX IF NOT EXISTS map_feedback_fingerprint ON map_feedback(fingerprint,created)"]
const ready=new WeakMap()
export async function prepareSchema(db){
 if(!ready.has(db))ready.set(db,db.batch(schema.map(sql=>db.prepare(sql))).catch(error=>{ready.delete(db);throw error}))
 return ready.get(db)
}
const json=(value,status=200,extra={})=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}})
async function readJson(request){
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')throw new Error('type')
 if(Number(request.headers.get('Content-Length'))>maxBytes)throw new Error('size')
 const reader=request.body?.getReader();if(!reader)throw new Error('empty')
 const chunks=[];let size=0
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>maxBytes){await reader.cancel();throw new Error('size')}chunks.push(value)}
 const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
}
export function validateFeedback(body){
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!['lat','lon','era','source','message','website'].includes(k)))return null
 const {lat,lon,era,source,message,website}=body
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<49.510||lat>49.616||lon<16.495||lon>16.650||!['now','future'].includes(era)||!['center','selected'].includes(source)||website!==''||typeof message!=='string')return null
 const text=message.normalize('NFC').trim().replace(/\r\n?/g,'\n')
 if(text.length<10||text.length>700||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text))return null
 return {lat:+lat.toFixed(5),lon:+lon.toFixed(5),era,source,text}
}
const fingerprint=async p=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode([p.lat.toFixed(4),p.lon.toFixed(4),p.era,p.text.toLowerCase().replace(/\s+/g,' ')].join('|')))),v=>v.toString(16).padStart(2,'0')).join('')
export async function feedbackPublic(request,db){
 const origin=request.headers.get('Origin')
 if(!allowed.has(origin))return json({error:'Nepovolený původ.'},403)
 const cors={'Access-Control-Allow-Origin':origin,'Vary':'Origin'}
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...cors,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}})
 if(request.method!=='POST')return json({error:'Nepovolená metoda.'},405,cors)
 if(!db)return json({error:'Úložiště není dostupné.'},503,cors)
 let p;try{p=validateFeedback(await readJson(request))}catch{}
 if(!p)return json({error:'Neplatný podnět.'},400,cors)
 try{
  await prepareSchema(db)
  const now=Date.now(),hash=await fingerprint(p)
  // Atomic INSERT caps arrivals globally without storing IPs, cookies or identities.
  const result=await db.prepare(`INSERT INTO map_feedback (id,created,lat,lon,era,source,message,fingerprint)
   SELECT ?,?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM map_feedback WHERE fingerprint=? AND created>?)
   AND (SELECT COUNT(*) FROM map_feedback WHERE created>?)<60
   AND (SELECT COUNT(*) FROM map_feedback WHERE created>?)<300`).bind(crypto.randomUUID(),now,p.lat,p.lon,p.era,p.source,p.text,hash,hash,now-day,now-hour,now-day).run()
  if(!result.meta.changes){
   const duplicate=await db.prepare('SELECT 1 AS found FROM map_feedback WHERE fingerprint=? AND created>?').bind(hash,now-day).first()
   if(duplicate)return json({ok:true},200,cors)
   return json({error:'Limit podnětů.'},429,{...cors,'Retry-After':'3600'})
  }
  return json({ok:true},201,cors)
 }catch{return json({error:'Úložiště není dostupné.'},503,cors)}
}
// Caller is the Worker owner-only authentication gate; same-origin checked for all writes.
export async function feedbackAdmin(request,db,path){
 if(!db)return json({error:'Úložiště není dostupné.'},503)
 await prepareSchema(db)
 if(request.method==='GET'&&path==='/admin/feedback'){
  const url=new URL(request.url),resolved=url.searchParams.get('resolved')==='1'?1:0
  const offsetText=url.searchParams.get('offset')||'0'
  if(!/^\d{1,6}$/.test(offsetText))return json({error:'Neplatná stránka.'},400)
  const offset=Number(offsetText)
  const {results}=await db.prepare('SELECT id,created,lat,lon,era,source,message,resolved FROM map_feedback WHERE resolved=? ORDER BY created DESC,id LIMIT 51 OFFSET ?').bind(resolved,offset).all()
  return json({items:results.slice(0,50),more:results.length>50})
 }
 if(request.method==='POST'){
  const id=path.match(/^\/admin\/feedback\/([a-f0-9-]{36})$/)?.[1];if(!id)return json({error:'Nenalezeno.'},404)
  let body;try{body=await readJson(request)}catch{}
  if(!body||Object.keys(body).length!==1)return json({error:'Neplatný stav.'},400)
  if(body.delete===true){
   const result=await db.prepare('DELETE FROM map_feedback WHERE id=?').bind(id).run()
   return result.meta.changes?json({ok:true}):json({error:'Nenalezeno.'},404)
  }
  if(typeof body.resolved!=='boolean')return json({error:'Neplatný stav.'},400)
  const result=await db.prepare('UPDATE map_feedback SET resolved=? WHERE id=?').bind(+body.resolved,id).run()
  return result.meta.changes?json({ok:true}):json({error:'Nenalezeno.'},404)
 }
 return json({error:'Nenalezeno.'},404)
}
