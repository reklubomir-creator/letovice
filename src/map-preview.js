import {read} from './map.js'
import {init,render} from './render.js'
import {camera,geo} from './geo.js'

export function previewLocation(search){
 const p=new URLSearchParams(search)
 if(!p.has('lat')||!p.has('lon'))return null
 const lat=Number(p.get('lat')),lon=Number(p.get('lon'))
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<49.510||lat>49.616||lon<16.495||lon>16.650)return null
 return {lat,lon,future:p.get('era')==='future'}
}
export async function showPreview(search=location.search){
 const status=document.getElementById('preview-status'),canvas=document.getElementById('preview-map')
 try{
  const loc=previewLocation(search)
  if(!loc)throw new Error('Neplatné místo')
  const [city,sq,reg,local,forest,buildingAttributes]=await Promise.all([
   ...['city.json','square.json','relief.bin','valley.bin','trees.bin'].map(n=>read(n,()=>{})),
   read('building-attributes.json',()=>{}).catch(()=>({schema:1,source:'unavailable',buildings:{}}))
  ])
  const ctx=init({city,sq,reg,local,forest,buildingAttributes})
  const [x,y]=geo([loc.lon,loc.lat]),w=620,h=350,s=8.3,q=0
  const [u,v]=camera(ctx.height,q).proj(x,y)
  const frame=render(ctx,{w,h,s,q,u,v:v-.15*h/s,t:0,future:loc.future,activityMode:'den',clockMinute:Math.floor(Date.now()/60000),preview:false})
  const c=canvas.getContext('2d',{alpha:false})
  c.drawImage(frame.canvas,0,0)
  // The marker points at the selected ground coordinate, not the camera or any device GPS.
  const X=w/2,Y=h*.65
  c.fillStyle='#c13b45';c.strokeStyle='#fff4db';c.lineWidth=2.5
  c.beginPath();c.moveTo(X,Y);c.lineTo(X-9,Y-15);c.lineTo(X+9,Y-15);c.closePath();c.fill();c.stroke()
  c.beginPath();c.arc(X,Y-22,12,0,Math.PI*2);c.fill();c.stroke()
  c.fillStyle='#fff4db';c.beginPath();c.arc(X,Y-22,4,0,Math.PI*2);c.fill()
  status.hidden=true;canvas.hidden=false;canvas.dataset.ready='true';window.vlPreviewReady?.()
 }catch(error){if(window.vlPreviewRecover)window.vlPreviewRecover(error);else{status.textContent='Výřez se nepodařilo načíst. Celou mapu lze otevřít odkazem.';console.error(error)}}
}
if(typeof document!=='undefined')showPreview()
