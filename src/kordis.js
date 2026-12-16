import {geo} from './geo.js'

// Schema: https://gis.brno.cz/ags4/rest/services/Kordis_stream/StreamServer
export const kordisUrl='wss://gis.brno.cz/geoevent/ws/services/Kordis_stream/StreamServer/subscribe'
const maxAge=90000
export const freshGps=(stamp,now=Date.now())=>Number.isFinite(stamp)&&stamp>=now-maxAge&&stamp<=now+30000
export const receivingGps=(M,now=Date.now())=>M.gpsStatus==='live'&&freshGps(M.gpsLastData,now)
const number=value=>value==null||String(value).trim()===''?NaN:Number(value)
const lineName=value=>String(value??'').trim().toUpperCase().replace(/\s/g,'')

export function parseKordis(message){
 const feature=message?.feature??message
 const a=feature?.attributes??feature
 if(!a||typeof a!=='object')return null
 const v=Object.fromEntries(Object.entries(a).map(([k,val])=>[k.toLowerCase(),val]))
 const geometry=feature.geometry
 // Live GeoEvent uses Lng and TimeUpdated. The archived feed uses lon and lastupdate.
 const lat=number(v.lat??geometry?.y),lon=number(v.lng??v.lon??geometry?.x)
 const time=v.timeupdated??v.lastupdate,n=number(time)
 const stamp=Number.isFinite(n)?(n<1e12?n*1000:n):Date.parse(time)
 if(!Number.isFinite(number(v.id))||!Number.isFinite(stamp))return null
 const id=String(v.id)
 if(/^(true|1)$/i.test(String(v.isinactive).trim()))return {id,stamp,inactive:true}
 if(!(Math.abs(lat)<=90&&Math.abs(lon)<=180)||(!lat&&!lon))return null
 const type=number(v.vtype),bearing=number(v.bearing),delay=number(v.delay)
 const line=lineName(v.linename)
 // The live stream distinguishes city (2) and regional (4) buses.
 // Also accept the older bus code (3) on a matching public transit line.
 const local=Math.abs(lat-49.54668)<=.08&&Math.abs(lon-16.574317)<=.12
 const usable=local&&line&&([2,4,5].includes(type)||type===3&&/^\d+$/.test(line))
 if(!usable)return {id,stamp}
 return {id,stamp,line,train:type===5,xy:geo([lon,lat]),
  bearing:bearing>=0&&bearing<360?bearing:NaN,delay:Number.isFinite(delay)?delay:null,
  lastStop:number(v.laststopid),finalStop:number(v.finalstopid)}
}

export function createFeed(M){
 const fixes=new Map()
 function receive(message,now=Date.now()){
  const f=parseKordis(message)
  if(!f||!freshGps(f.stamp,now)){
   if(!freshGps(M.gpsLastData,now))M.gpsStatus=f?'stale':'invalid'
   return
  }
  if(!f.inactive){
   M.gpsLastData=Math.max(M.gpsLastData||0,f.stamp)
   M.gpsStatus='live'
  }
  const previous=fixes.get(f.id)
  if(previous&&previous.stamp>f.stamp)return
  if(f.xy){
   fixes.set(f.id,f)
   M.gpsLastLocal=Math.max(M.gpsLastLocal||0,f.stamp)
  }else if(!fixes.delete(f.id))return
  // A paused map still refreshes static vehicle positions on a new report.
  M.gpsRevision=(M.gpsRevision||0)+1
  if(M.config?.motion===false)M.update()
 }
 function current(now=Date.now()){
  for(const [id,f] of fixes)if(!freshGps(f.stamp,now))fixes.delete(id)
  M.gpsLocalCount=fixes.size
  return [...fixes.values()]
 }
 return {receive,current}
}

export function connectKordis(M){
 const feed=createFeed(M)
 if(typeof window==='undefined'||typeof WebSocket==='undefined'){
  M.gpsStatus='offline'
  return feed.current
 }
 let socket,timer
 function disconnect(){
  clearTimeout(timer)
  const old=socket
  socket=null
  old?.close()
 }
 function retry(){
  disconnect()
  M.gpsStatus='offline'
  timer=setTimeout(connect,15000)
 }
 function connect(){
  disconnect()
  M.gpsStatus='connecting'
  let ws
  try{ws=socket=new WebSocket(kordisUrl)}catch{retry();return}
  timer=setTimeout(retry,20000)
  function watchdog(){
   clearTimeout(timer)
   timer=setTimeout(retry,maxAge+5000)
  }
  ws.onopen=()=>{
   if(ws!==socket)return
   M.gpsStatus='connected'
   watchdog()
  }
  ws.onmessage=e=>{
   if(ws!==socket)return
   let data
   try{data=JSON.parse(e.data)}catch{data=null}
   const previous=M.gpsLastData
   for(const item of Array.isArray(data)?data:Array.isArray(data?.features)?data.features:[data])
    feed.receive(item)
   if(previous!==M.gpsLastData)watchdog()
  }
  ws.onerror=ws.onclose=()=>{if(ws===socket)retry()}
 }
 // Safari can restore the same document from the back-forward cache.
 window.addEventListener('pagehide',disconnect)
 window.addEventListener('pageshow',e=>{if(e.persisted)connect()})
 window.addEventListener('online',()=>{if(!socket)connect()})
 connect()
 return feed.current
}

export function gpsSummary(M,now=Date.now()){
 const runs=(M.live||[]).filter(v=>!v.empty&&v.xy)
 const total=runs.length,n=runs.filter(v=>freshGps(v.gpsFix?.stamp,now)).length
 const state={
  connecting:'Připojuji se k IDS JMK',connected:'Čekám na první polohy',
  offline:'Spojení s IDS JMK přerušeno',stale:'Data jsou zastaralá',
  invalid:'Formát dat nelze přečíst',live:receivingGps(M,now)?'Přijímám data IDS JMK':'Data jsou zastaralá'
 }[M.gpsStatus]||'Načítám dopravu'
 const local=freshGps(M.gpsLastLocal,now)?M.gpsLocalCount||0:0
 const mode=!n?'Jízdní řád':n===total?'GPS':'GPS + jízdní řád'
 return {state,mode,n,total,local,source:M.gpsLastData,last:M.gpsLastLocal}
}
