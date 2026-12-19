import {clock} from './weather.js'
import {aircraftName,airlineName,textField,routeLookup} from './air-info.js'
const flightMap='https://www.flightradar24.com/49.55,16.57/11'
const radius=25
// Set only after validating the live HTTPS Worker /api/obloha and CORS.
const ownRadar=''
const format=n=>n.toLocaleString('cs-CZ')
export function retryDelay(raw,now){
 const t=raw?.trim()
 if(!t)return 0
 const ms=/^\d+$/.test(t)?Number(t)*1000:Date.parse(t)-now
 return Number.isFinite(ms)?Math.max(0,ms):0
}
function radar(canvas,flights){
 const c=canvas.getContext('2d')
 c.translate(240,240)
 c.fillStyle='#102039';c.fillRect(-240,-240,480,480)
 c.strokeStyle='#405d72';c.lineWidth=1.5
 for(const r of [80,160,200]){
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
 }
 c.beginPath();c.moveTo(-200,0);c.lineTo(200,0);c.moveTo(0,-200);c.lineTo(0,200);c.stroke()
 c.textAlign='center';c.font='bold 20px system-ui';c.fillStyle='#9db9ca'
 c.fillText('S',0,-209);c.fillText('25 km',0,228)
 c.fillStyle='#ffcf73';c.fillRect(-5,-5,10,10);c.fillText('Letovice',0,29)
 for(const f of flights){
  const x=f.x*8,y=f.y*8
  c.save();c.translate(x,y);c.rotate(f.course*Math.PI/180)
  c.beginPath()
  for(const [a,b]of [[0,-18],[3,-12],[3,-4],[15,4],[15,7],[3,4],[2,11],[7,15],[7,17],[0,15],[-7,17],[-7,15],[-2,11],[-3,4],[-15,7],[-15,4],[-3,-4],[-3,-12]])c.lineTo(a,b)
  c.closePath();c.fillStyle='#76f4df';c.strokeStyle='#102039';c.lineWidth=3;c.stroke();c.fill();c.restore()
  if(f.name){
   c.fillStyle='#fff';c.font='bold 19px monospace';c.strokeStyle='#102039';c.lineWidth=5
   const left=Math.max(-181,Math.min(181,x)),top=y>5?y+32:y-21
   c.strokeText(f.name,left,top);c.fillText(f.name,left,top)
  }
 }
}
export function publicFeed(data,now){
 const stamp=data.now<1e12?data.now*1000:data.now
 if(!Array.isArray(data.ac)||!Number.isFinite(stamp)||Math.abs(stamp-now)>90000)throw Error('Stale feed')
 const flights=[]
 for(const a of data.ac){
  if((a.dbFlags&1)||a.type!=='adsb_icao'||![a.lat,a.lon,a.track,a.gs,a.alt_baro,a.seen_pos].every(Number.isFinite)||a.seen_pos<0||a.seen_pos>45||a.alt_baro<1)continue
  const x=(a.lon-16.574317)*72.36,y=(49.54668-a.lat)*111.23
  if(Math.hypot(x,y)>radius)continue
  const clean=t=>typeof t==='string'?t.trim().replace(/[^A-Z0-9-]/g,'').slice(0,10):''
  flights.push({x,y,course:a.track,speed:Math.round(a.gs*1.852),alt:Math.round(a.alt_baro*.3048),name:clean(a.flight),model:clean(a.t),description:textField(a.desc),registration:clean(a.r),time:stamp-1000*a.seen_pos})
 }
 return {time:stamp,flights:flights.sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y))}
}
export function aircraftPanel(M,{open,close,active,panel,element,small}){
 const button=document.getElementById('air')
 let last=null,retry=0,pending=false,failed=false
 const lookup=routeLookup()
 const link=(where,title,url)=>{const a=element('a',where,title);a.href=url;a.rel='noopener noreferrer';a.target='_blank'}
 function show(){
  open('air','Letadla nad Letovicemi','Okolí do '+radius+' km · sever nahoře')
  button.setAttribute('aria-expanded','true')
  const box=element('div',panel)
  const footer=element('div',panel,null,'air-links')
  link(footer,'Flightradar24 ↗',flightMap)
  if(ownRadar)link(footer,'ADS-B · adsb.fi ↗','https://adsb.fi/')
  else link(footer,'ADS-B · adsb.lol ↗','https://www.adsb.lol/')
  link(footer,'Trasy · VRS ↗','https://github.com/vradarserver/standing-data')
  function draw(){
   if(!box.isConnected)return
   box.replaceChildren()
   const now=Date.now()
   if(!last||Math.abs(last.time-now)>90000){
    element('p',box,pending?'Načítám hlášené polohy…':'Aktuální letecká data jsou dočasně nedostupná.')
    if(last)element('small',box,'Poslední úspěšné hlášení: '+clock(last.time)+' (již neaktuální)')
    if(retry>now&&!pending)element('small',box,'Další pokus v '+clock(retry))
    return
   }
   const flights=last.flights.filter(f=>now-f.time<90000)
   const canvas=element('canvas',box,null,'radar')
   canvas.width=canvas.height=480;canvas.setAttribute('aria-label','Polohy letadel v okolí Letovic')
   radar(canvas,flights)
   element('small',box,'Hlášení v '+clock(last.time)+' · pouze zachycené civilní lety')
   if(failed)element('small',box,'Aktualizace se nezdařila; zobrazeno poslední čerstvé hlášení.')
   if(!flights.length)element('p',box,failed?'V posledním čerstvém hlášení nebylo zachyceno žádné letadlo.':'V okruhu 25 km od Letovic se aktuálně nenachází žádné hlášené letadlo.')
   for(const f of flights){
    const row=element('div',box,null,'flight')
    element('strong',row,[f.name||'Let bez označení',airlineName(f)].filter(Boolean).join(' · '))
    element('small',row,[aircraftName(f),f.model&&aircraftName(f)!==f.model?'('+f.model+')':'',f.registration?'· '+f.registration:''].filter(Boolean).join(' '))
    const route=lookup(f.name,draw)
    if(route.value){
     element('div',row,route.value.origin+' → '+route.value.destination)
     if(route.value.via.length)element('small',row,'Přes: '+route.value.via.join(', '))
     element('small',row,'Trasa z databáze VRS · dnešní let není ověřen')
    }else element('small',row,route.pending?'Zjišťuji trasu…':'Trasa není dostupná')
    if(f.name)link(row,'Flightradar24 ↗','https://www.flightradar24.com/data/flights/'+encodeURIComponent(f.name.toLowerCase()))
    element('small',row,format(f.alt)+' m n. m. · '+format(f.speed)+' km/h · '+Math.round(Math.hypot(f.x,f.y))+' km od centra')
   }
  }
  async function refresh(){
   if(!box.isConnected||document.hidden)return
   if(!pending&&Date.now()>=retry){
    const interval=ownRadar?45000:60000
    pending=true;retry=Date.now()+interval;draw()
    try{
     let data
     try{
      const r=await fetch(ownRadar||'./api/obloha',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8500)})
      if(!r.ok){
       if(ownRadar){const now=Date.now();retry=Math.max(retry,now+retryDelay(r.headers.get('Retry-After'),now))}
       throw Error()
      }
      data=await r.json()
      if(!Number.isFinite(data.time)||!Array.isArray(data.flights))throw Error()
     }catch{
      if(ownRadar)throw Error('Configured relay unavailable')
      // GitHub Pages has no API runtime. The fixed public query goes through
      // a CORS proxy, with no visitor coordinates, cookies or API keys.
      const r=await fetch('https://proxy.cors.dev/https://api.adsb.lol/v2/point/49.5467/16.5743/15',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8500)})
      if(!r.ok){
       const now=Date.now(),delay=retryDelay(r.headers.get('Retry-After'),now)
       retry=now+Math.max(r.status===429?600000:60000,delay)
       throw Error('Feed unavailable')
      }
      data=publicFeed(await r.json(),Date.now())
     }
     if(Math.abs(data.time-Date.now())>90000)throw Error('Stale feed')
     last=data;failed=false
    }catch{failed=true;retry=Math.max(retry,Date.now()+interval)}
    finally{pending=false}
   }
   draw()
  }
  refresh()
  const timer=setInterval(()=>{if(!box.isConnected)clearInterval(timer);else refresh()},5000)
 }
 button.onclick=()=>active()?close():show()
}
