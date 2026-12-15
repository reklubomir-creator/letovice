const url='https://api.open-meteo.com/v1/forecast?latitude=49.54676&longitude=16.57395&current=temperature_2m,apparent_temperature,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&timeformat=unixtime'
const cache='letovice.pocasi.v1'
export function currentConditions(obj,now=Date.now()){
 const p=obj?.current
 if(!p||!['time','temperature_2m','weather_code','wind_speed_10m','wind_direction_10m','cloud_cover','precipitation','snowfall','apparent_temperature'].every(k=>Number.isFinite(p[k])))return null
 const age=now/1000-p.time
 if(age>2700||age< -300)return null
 const code=p.weather_code
 let snow=p.snowfall>0||[71,73,75,77,85,86].includes(code),rain=!snow&&(p.precipitation>0||(code>=51&&code<=67)||[80,81,82].includes(code)||code>=95)
 const fog=code===45||code===48
 const name=code>=95?'Bouřka':snow?'Sněžení':rain?code<60?'Mrholení':'Déšť':fog?'Mlha':['Jasno','Skoro jasno','Polojasno','Zataženo'][code]||'Oblačno'
 return {...p,rain,snow,fog,name}
}
export const clock=d=>new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',hourCycle:'h23',hour:'2-digit',minute:'2-digit'}).format(d)
const number=n=>n.toLocaleString('cs-CZ',{maximumFractionDigits:1})
export function weather(M,ui){
 const button=document.getElementById('sky')
 let data=null,stale=false,fetching=false,retry=0
 const display=()=>{
  const p=M.weather=currentConditions(data)
  button.querySelector('b').textContent=p?number(p.temperature_2m)+' °C':'Počasí'
  button.querySelector('small').textContent=p?p.name:fetching?'Načítám…':'Bez dat'
  button.querySelector('i').innerHTML=ui.icon(!p?'cloud':p.snow?'snow':p.rain?'rain':p.weather_code<2?(M.t>.5?'moon':'sun'):'cloud')
  button.title=p?'Letovice · '+p.name+' · '+clock(p.time*1000):'Počasí v Letovicích'
  const manual=M.config.weather==='winter'
  const label=M.config.snow?(manual?'Vypnout sněžení':'Vypnout srážky'):(manual?'Zapnout sněžení':'Zapnout srážky')
  const s=document.getElementById('snow')
  s.title=label;s.setAttribute('aria-label',label)
  M.update()
 }
 async function refresh(force=false){
  if(fetching||document.hidden)return
  try{const x=JSON.parse(localStorage.getItem(cache));if(currentConditions(x)&&(!data||x.current.time>data.current.time))data=x}catch{}
  display()
  if(!force&&(Date.now()<retry||data&&Date.now()/1000-data.current.time<915))return
  fetching=true;display()
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000)
  try{
   const res=await fetch(url,{signal:controller.signal,referrerPolicy:'no-referrer',credentials:'omit'})
   if(!res.ok)throw Error()
   const j=await res.json()
   if(!currentConditions(j))throw Error()
   data=j;stale=false
   try{localStorage.setItem(cache,JSON.stringify(j))}catch{}
  }catch{stale=true}
  finally{clearTimeout(timeout);retry=Date.now()+(stale?300000:120000);fetching=false;display();if(ui.active())open()}
 }
 function open(){
  ui.open('sky','Počasí v Letovicích','Aktuální podmínky')
  const p=M.weather
  if(p){
   ui.para(p.name+' · '+number(p.temperature_2m)+' °C · pocitově '+number(p.apparent_temperature)+' °C')
   ui.para('Vítr '+number(p.wind_speed_10m)+' km/h · oblačnost '+p.cloud_cover+' % · srážky '+number(p.precipitation)+' mm za 15 min')
  }else ui.para(fetching?'Zjišťuji aktuální podmínky…':'Aktuální data nejsou dostupná. Mapa sama žádné srážky nepředpokládá.')
  ui.small((p?clock(p.time*1000)+' · ':'')+(stale&&p?'Poslední dostupný údaj · ':'')+'Model pro centrum města · ').append(Object.assign(document.createElement('a'),{href:'https://open-meteo.com/',textContent:'Open-Meteo',target:'_blank',rel:'noopener'}))
  ui.para('Aktuální počasí mění srážky, vítr a oblohu. Sníh na střechách je součástí vánoční výzdoby.')
  for(const [k,l] of [['real','Podle počasí'],['winter','Vánoční sněžení']]){
   const b=document.createElement('button')
   b.className='row';b.textContent=l+(M.config.weather===k?'  ✓':'')
   b.onclick=()=>{M.config.weather=k;M.config.snow=true;ui.mode();display();open()}
   ui.panel.append(b)
  }
  if(!p&&!fetching)ui.action('Zkusit znovu',()=>refresh(true))
 }
 M.refreshWeather=display
 button.onclick=()=>ui.active()?ui.close():open()
 refresh()
 setInterval(refresh,60000)
 document.addEventListener('visibilitychange',()=>refresh())
}
