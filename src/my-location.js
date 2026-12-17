import {geo,inside} from './geo.js'

// Same accessible region as the map camera. Never clamp a GPS fix to its edge.
export const locationBounds=[-5630,-7540,5300,3800]
export function locationFix(position){
 const {longitude,latitude,accuracy,speed}=position?.coords||{}
 if(!Number.isFinite(longitude)||!Number.isFinite(latitude)||Math.abs(longitude)>180||Math.abs(latitude)>90)return null
 const xy=geo([longitude,latitude])
 return {xy,inside:inside(xy,locationBounds),accuracy:Number.isFinite(accuracy)&&accuracy>=0?Math.ceil(accuracy):null,speed:Number.isFinite(speed)&&speed>=0?speed:null,time:Number.isFinite(position.timestamp)?position.timestamp:Date.now()}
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
export function movementMode(previous,fix,last){
 if(fix.accuracy===null||fix.accuracy>35)return previous
 let speed=fix.speed
 if(speed===null&&last){
  const dt=(fix.time-last.time)/1000
  if(dt>=1&&dt<=30&&last.accuracy!==null&&last.accuracy<=35){
   const distance=Math.hypot(fix.xy[0]-last.xy[0],fix.xy[1]-last.xy[1])
   if(distance>Math.max(fix.accuracy,last.accuracy))speed=distance/dt
  }
 }
 if(speed===null)return previous
 if(speed>=7)return 'vehicle'
 if(previous==='vehicle'&&speed>=3)return previous
 if(speed>=3)return 'bike'
 if(speed>=0.7)return 'walk'
 return previous
}
// Use a short baseline when devices omit speed. Between adjacent one-second
// observations a real displacement can be smaller than the reported accuracy.
export function positionHistory(){
 const samples=[]
 return (mode,fix)=>{
  while(samples.length&&fix.time-samples[0].time>15000)samples.shift()
  const newest=samples.at(-1)
  if(newest&&fix.time<=newest.time)return mode
  const proposed=movementMode(mode,fix,samples[0])
  if(fix.accuracy!==null&&fix.accuracy<=35&&(!newest||fix.time-newest.time>=1000))samples.push(fix)
  return proposed
 }
}
export function bindMyLocation(M,{button,marker,label,notify,close,onCameraStart=()=>{}}){
 let fix=null,centered=false,state='off',following=true,mode='walk',estimate=positionHistory(),candidate=null,count=0
 const messages={pending:'Čekám na povolení a zjištění polohy…',outside:'Tvoje poloha je mimo oblast mapy.',denied:'Přístup k poloze byl zamítnut. Povol ho v nastavení prohlížeče.',unsupported:'Poloha není dostupná. Otevři mapu přes HTTPS v podporovaném prohlížeči.',unavailable:'Poloha se zatím nepodařila zjistit. Zkus se přesunout na místo s lepším signálem.',off:'Sledování polohy vypnuto.'}
 function draw(){
  if(!fix?.inside||state!=='active')return
  const [x,y]=M.screen(...fix.xy)
  if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>M.w||y<0||y>M.h){if(!marker.hidden)marker.hidden=true;return}
  marker.style.left=x+'px';marker.style.top=y+'px'
  if(marker.hidden)marker.hidden=false
 }
 function onState(next){
  if(next===state)return
  state=next
  button.dataset.state=next
  const running=['pending','active','outside','unavailable'].includes(next)
  button.setAttribute('aria-pressed',String(running))
  button.title=next==='active'?(following?'Vypnout sledování polohy':'Znovu sledovat polohu'):running?'Vypnout zjišťování polohy':'Moje poloha'
  button.setAttribute('aria-label',button.title)
  if(next!=='active'){fix=null;marker.hidden=true;M.update()}
  if(messages[next])notify(messages[next])
 }
 const flyToFix=M.fly.bind(M)
 const tracker=locationWatch(globalThis.navigator?.geolocation,next=>{
  const proposed=estimate(mode,next)
  if(proposed!==mode){if(candidate===proposed)count++;else{candidate=proposed;count=1}if(count>=3){mode=proposed;count=0}}else{candidate=null;count=0}
  fix=next
  if(!next.inside)return
  const accuracy=next.accuracy===null?'přesnost neznámá':'± '+next.accuracy+' m'
  marker.dataset.mode=mode
  label.textContent='Já · '+({walk:'pěšky',bike:'kolo?',vehicle:'vozidlo?'})[mode]+' · '+accuracy
  marker.setAttribute('aria-label',label.textContent)
  if(following&&(!centered||next.accuracy===null||next.accuracy<=35)){const first=!centered;centered=true;if(first)close();flyToFix(...next.xy,first?Math.max(6,M.z):M.z)}
  M.update()
 },onState)
 // Draw after the actual displayed camera pose, including rotation preview.
 const oldMove=M.onMove
 function pauseCamera(){
  if(!tracker.active||!following)return
  following=false
  button.dataset.follow='paused'
  button.title='Znovu sledovat polohu'
  button.setAttribute('aria-label',button.title)
 }
 M.pauseMyLocation=pauseCamera
 M.onMove=(...args)=>{oldMove(...args);pauseCamera()}
 // Selecting a search result, shortcut or service explicitly changes the destination.
 M.fly=(...args)=>{pauseCamera();return flyToFix(...args)}
 const oldDraw=M.onDraw,oldEffect=M.effect
 M.onDraw=(...args)=>{oldDraw(...args);draw()}
 M.effect=(time,dt,changed,now)=>{
  oldEffect(time,dt,changed,now)
  if(changed)draw()
 }
 button.onclick=()=>{
  if(tracker.active){if(!following){onCameraStart();following=true;button.dataset.follow='active';button.title='Vypnout sledování polohy';button.setAttribute('aria-label',button.title);if(fix?.inside)flyToFix(...fix.xy,M.z);return}tracker.stop();return}
  onCameraStart();centered=false;following=true;mode='walk';estimate=positionHistory();candidate=null;count=0;button.dataset.follow='active'
  if(!globalThis.isSecureContext){onState('unsupported');return}
  tracker.start()
 }
 globalThis.addEventListener('pagehide',()=>{if(tracker.active)tracker.stop()})
 return tracker
}
