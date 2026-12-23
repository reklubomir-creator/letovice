const maxBody=1_300_000,maxPhoto=260_000
const validDay=n=>Number.isInteger(n)&&n>=1&&n<=24
const safeRevision=/^[a-f0-9-]{36}$/
const json=(value,status=200,extra={})=>new Response(JSON.stringify(value),{status,headers:{
 'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}})
const publishedHeaders={'Access-Control-Allow-Origin':'*','Cache-Control':'public, max-age=30'}
class BadInput extends Error {}
async function readJson(request){
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')throw new BadInput('Chybí údaje formuláře.')
 const reader=request.body?.getReader(),chunks=[]
 if(!reader)throw new BadInput('Prázdný požadavek.')
 let size=0
 try{
  for(;;){
   const {value,done}=await reader.read()
   if(done)break
   size+=value.length
   if(size>maxBody){await reader.cancel();throw new BadInput('Fotografie jsou příliš velké.')}
   chunks.push(value)
  }
  const bytes=new Uint8Array(size)
  let position=0
  for(const chunk of chunks){bytes.set(chunk,position);position+=chunk.length}
  return JSON.parse(new TextDecoder().decode(bytes))
 }catch(err){
  if(err instanceof BadInput)throw err
  throw new BadInput('Údaje se nepodařilo načíst.')
 }
}
export function checkPhoto(s){
 if(typeof s!=='string'||s.length>maxPhoto||!/^[A-Za-z0-9+/]+={0,2}$/.test(s)||s.length%4!==0)return false
 let b
 try{b=atob(s)}catch{return false}
 const byte=i=>b.charCodeAt(i)
 if(b.length<28||byte(0)!==255||byte(1)!==216||byte(b.length-2)!==255||byte(b.length-1)!==217)return false
 let i=2,foundFrame=false
 while(i+4<b.length){
  if(byte(i++)!==255)return false
  let marker=byte(i++)
  while(marker===255&&i<b.length)marker=byte(i++)
  // Reject EXIF, XMP, IPTC and comment segments before image data. Browser canvas re-encodes photos.
  if((marker>=225&&marker<=239)||marker===254)return false
  const length=byte(i)*256+byte(i+1)
  if(length<2||i+length>b.length)return false
  if(marker===192||marker===194){
   if(length<8)return false
   const h=byte(i+3)*256+byte(i+4),w=byte(i+5)*256+byte(i+6)
   if(w<1||h<1||w>1400||h>1400)return false
   foundFrame=true
  }
  if(marker===218)return foundFrame
  i+=length
 }
 return false
}
const draftSql='SELECT day,address,part,alt,photos,rev FROM advent_entries WHERE day=? AND published=0'
const publicSql='SELECT day,address,part,alt,photo_count AS count,rev,(json_type(photos)=\'object\') AS paired FROM advent_entries WHERE published=1 ORDER BY day'
async function routeStorage(request,db,path,addresses){
 const get=request.method==='GET'
 if(get&&path==='/api/published'){
  const {results}=await db.prepare(publicSql).all()
  return json({windows:results},200,publishedHeaders)
 }
 const photo=path.match(/^\/api\/photos\/(\d{1,2})\/([a-f0-9-]{36})\/([0-3])$/)
 if(get&&photo){
  const [,day,rev,slot]=photo
  if(!validDay(Number(day)))return json({error:'Nenalezeno.'},404)
  const pairPath=slot==='0'?'$.window':slot==='1'?'$.hint':'$.unused'
  const entry=await db.prepare(`SELECT json_extract(photos,CASE WHEN json_type(photos)='object' THEN ? ELSE ? END) AS data
    FROM advent_entries WHERE day=? AND published=1 AND rev=?`).bind(pairPath,'$['+slot+']',Number(day),rev).first()
  if(!entry?.data)return json({error:'Nenalezeno.'},404)
  const raw=atob(entry.data),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  return new Response(bytes,{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff',
   'Content-Security-Policy':"default-src 'none'",'Cache-Control':'public,max-age=60','Cross-Origin-Resource-Policy':'cross-origin'}})
 }
 const endpoint=path.match(/^\/admin\/entries\/(\d{1,2})(?:\/(publish|unpublish))?$/)
 if(!endpoint||!validDay(Number(endpoint[1])))return null
 const day=Number(endpoint[1]),action=endpoint[2]
 if(get&&!action){
  const row=await db.prepare(draftSql).bind(day).first()
  const live=await db.prepare('SELECT rev FROM advent_entries WHERE day=? AND published=1').bind(day).first()
  const {photos,...entry}=row??{}
  const saved=row?JSON.parse(photos):null
  const draft=row?{...entry,windowPhoto:Array.isArray(saved)?saved[0]??null:saved.window??null,hintPhoto:saved.hint??null}:null
  return json({draft,published:live?.rev??null})
 }
 if(request.method!=='POST')return json({error:'Nepovolená metoda.'},405)
 const input=await readJson(request)
 if(!input||typeof input!=='object')throw new BadInput('Neplatné údaje.')
 if(action==='unpublish'){
  if(!safeRevision.test(input.rev??''))throw new BadInput('Nejdřív obnov stav okénka.')
  const r=await db.prepare('DELETE FROM advent_entries WHERE day=? AND published=1 AND rev=?').bind(day,input.rev).run()
  return r.meta.changes?json({ok:true}):json({error:'Okénko se změnilo. Načti ho znovu.'},409)
 }
 if(action==='publish'){
  if(!safeRevision.test(input.rev??''))throw new BadInput('Nejdřív ulož návrh.')
  const r=await db.prepare(`INSERT INTO advent_entries(day,published,address,part,alt,photos,photo_count,rev)
    SELECT day,1,address,part,alt,photos,photo_count,rev FROM advent_entries WHERE day=? AND published=0 AND rev=? AND photo_count=2 AND json_type(photos)='object'
    ON CONFLICT(day,published) DO UPDATE SET address=excluded.address,part=excluded.part,alt=excluded.alt,photos=excluded.photos,photo_count=excluded.photo_count,rev=excluded.rev`).bind(day,input.rev).run()
  return r.meta.changes?json({ok:true}):json({error:'K zveřejnění ulož oba snímky. Pokud se návrh mezitím změnil, načti ho znovu.'},409)
 }
 const {address,part,windowPhoto,hintPhoto,rev}=input
 if(typeof address!=='string'||typeof part!=='string'||!addresses.some(a=>a[0]===address&&a[1]===part))
  throw new BadInput('Vyber platnou adresu z katalogu Letovic.')
 if(![windowPhoto,hintPhoto].every(value=>value===null||checkPhoto(value)))
  throw new BadInput('Každý snímek musí být připravená fotografie JPG. Pokud máš starý formulář, obnov stránku.')
 const photos={window:windowPhoto,hint:hintPhoto}
 const count=Number(windowPhoto!==null)+Number(hintPhoto!==null)
 const alt='Adventní okénko '+day
 if(rev!==null&&(typeof rev!=='string'||!safeRevision.test(rev)))throw new BadInput('Neplatná verze návrhu.')
 const id=crypto.randomUUID()
 const r=await db.prepare(`INSERT INTO advent_entries(day,published,address,part,alt,photos,photo_count,rev)
  SELECT ?,0,?,?,?,?,?,? WHERE ? IS NULL OR EXISTS (SELECT 1 FROM advent_entries WHERE day=? AND published=0 AND rev=?)
  ON CONFLICT(day,published) DO UPDATE SET address=excluded.address,part=excluded.part,alt=excluded.alt,photos=excluded.photos,photo_count=excluded.photo_count,rev=excluded.rev
  WHERE advent_entries.rev=?`).bind(day,address,part,alt,JSON.stringify(photos),count,id,rev,day,rev,rev).run()
 return r.meta.changes?json({rev:id}):json({error:'Návrh byl mezitím změněn. Načti ho znovu.'},409)
}
export async function storageRoute(request,db,path,addresses=[]){
 try{return await routeStorage(request,db,path,addresses)}
 catch(error){return error instanceof BadInput?json({error:error.message},400):json({error:'Úložiště je momentálně nedostupné.'},503)}
}
