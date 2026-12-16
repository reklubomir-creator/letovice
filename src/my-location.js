import {geo,inside} from './geo.js'

// Same accessible region as the map camera. Never clamp a GPS fix to its edge.
export const locationBounds=[-5630,-7540,5300,3800]
export function locationFix(position){
 const {longitude,latitude,accuracy}=position?.coords||{}
 if(!Number.isFinite(longitude)||!Number.isFinite(latitude)||Math.abs(longitude)>180||Math.abs(latitude)>90)return null
 const xy=geo([longitude,latitude])
 return {xy,inside:inside(xy,locationBounds),accuracy:Number.isFinite(accuracy)&&accuracy>=0?Math.ceil(accuracy):null}
}
export function locationWatch(geolocation,onFix,onState){
 let active=false,watch=null,generation=0
 function stop(state='off'){
  active=false;generation++
  if(watch!==null){geolocation.clearWatch(watch);watch=null}
  onState(state)
 }
 function start(){
  if(active)return
  if(!geolocation?.watchPosition){onState('unsupported');return}
  active=true;const token=++generation
  onState('pending')
  try{
   const id=geolocation.watchPosition(position=>{
    if(!active||token!==generation)return
    const fix=locationFix(position)
    if(!fix){onState('unavailable');return}
    onState(fix.inside?'active':'outside');onFix(fix)
   },error=>{
    if(!active||token!==generation)return
    if(error.code===1)stop('denied')
    else onState('unavailable')
   },{enableHighAccuracy:true,maximumAge:0,timeout:15000})
   if(active&&token===generation)watch=id
   else geolocation.clearWatch(id)
  }catch{stop('unsupported')}
 }
 return {start,stop,get active(){return active}}
}
export function bindMyLocation(M,{button,marker,label,notify,close}){
 let fix=null,centered=false,state='off'
 const messages={pending:'Čekám na povolení a zjištění polohy…',outside:'Tvoje poloha je mimo oblast mapy.',denied:'Přístup k poloze byl zamítnut. Povol ho v nastavení prohlížeče.',unsupported:'Poloha není dostupná. Otevři mapu přes HTTPS v podporovaném prohlížeči.',unavailable:'Poloha se zatím nepodařila zjistit. Zkus se přesunout na místo s lepším signálem.',off:'Sledování polohy vypnuto.'}
 function draw(){
  if(!fix?.inside||state!=='active'){marker.hidden=true;return}
  const [x,y]=M.screen(...fix.xy)
  if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>M.w||y<0||y>M.h){marker.hidden=true;return}
  marker.style.left=x+'px';marker.style.top=y+'px'
  marker.hidden=false
 }
 function onState(next){
  const previous=state;state=next
  button.dataset.state=next
  const running=['pending','active','outside','unavailable'].includes(next)
  button.setAttribute('aria-pressed',String(running))
  button.title=next==='active'?'Vypnout sledování polohy':running?'Vypnout zjišťování polohy':'Moje poloha'
  button.setAttribute('aria-label',button.title)
  if(next!=='active'){fix=null;marker.hidden=true;M.update()}
  if(next!==previous&&messages[next])notify(messages[next])
 }
 const tracker=locationWatch(globalThis.navigator?.geolocation,next=>{
  fix=next
  if(!next.inside)return
  const accuracy=next.accuracy===null?'přesnost neznámá':'± '+next.accuracy+' m'
  label.textContent='Já · '+accuracy
  marker.setAttribute('aria-label','Moje poloha, '+accuracy)
  if(!centered){centered=true;marker.hidden=true;close();M.fly(...next.xy,Math.max(6,M.z))}
  M.update()
 },onState)
 // Draw after the actual displayed camera pose, including rotation preview.
 const oldDraw=M.onDraw,oldEffect=M.effect
 M.onDraw=(...args)=>{oldDraw(...args);draw()}
 M.effect=(...args)=>{oldEffect(...args);draw()}
 button.onclick=()=>{
  if(tracker.active){tracker.stop();return}
  centered=false
  if(!globalThis.isSecureContext){onState('unsupported');return}
  tracker.start()
 }
 globalThis.addEventListener('pagehide',()=>{if(tracker.active)tracker.stop()})
 return tracker
}
