import {clock} from './weather.js'
const flightMap='https://www.flightradar24.com/49.55,16.57/11'
const radius=25
const format=n=>n.toLocaleString('cs-CZ')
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
export function aircraftPanel(M,{open,close,active,panel,element,small}){
 const button=document.getElementById('air')
 let last=null,retry=0,pending=false
 const link=(where,title,url)=>{const a=element('a',where,title);a.href=url;a.rel='noopener noreferrer';a.target='_blank'}
 function show(){
  open('air','Letadla nad Letovicemi','Okolí do '+radius+' km · sever nahoře')
  button.setAttribute('aria-expanded','true')
  const box=element('div',panel)
  const footer=element('div',panel,null,'air-links')
  link(footer,'Flightradar24 ↗',flightMap)
  link(footer,'ADS-B · adsb.lol ↗','https://www.adsb.lol/')
  function draw(){
   if(!box.isConnected)return
   box.replaceChildren()
   const now=Date.now()
   if(!last||Math.abs(last.time-now)>90000){
    element('p',box,pending?'Načítám hlášené polohy…':'Polohy teď nejsou dostupné. Zkus otevřít Flightradar24.')
    return
   }
   const flights=last.flights.filter(f=>now-f.time<90000)
   const canvas=element('canvas',box,null,'radar')
   canvas.width=canvas.height=480;canvas.setAttribute('aria-label','Polohy letadel v okolí Letovic')
   radar(canvas,flights)
   element('small',box,'Hlášení v '+clock(last.time)+' · pouze zachycené civilní lety')
   if(!flights.length)element('p',box,'V okruhu 25 km teď nemáme hlášený žádný let.')
   for(const f of flights){
    const row=element('div',box,null,'flight')
    const name=element('strong',row,[f.name||'Let bez označení',f.model].filter(Boolean).join(' · '))
    element('small',row,format(f.alt)+' m n. m. · '+format(f.speed)+' km/h · '+Math.round(Math.hypot(f.x,f.y))+' km od centra')
   }
  }
  async function refresh(){
   if(!box.isConnected||document.hidden)return
   if(!pending&&Date.now()>=retry){
    pending=true;retry=Date.now()+30000;draw()
    try{
     const r=await fetch('./api/obloha',{cache:'no-store',credentials:'omit'})
     if(!r.ok)throw Error()
     const data=await r.json()
     if(!Number.isFinite(data.time)||!Array.isArray(data.flights))throw Error()
     last=data
    }catch{retry=Date.now()+60000}
    finally{pending=false}
   }
   draw()
  }
  refresh()
  const timer=setInterval(()=>{if(!box.isConnected)clearInterval(timer);else refresh()},5000)
 }
 button.onclick=()=>active()?close():show()
}
