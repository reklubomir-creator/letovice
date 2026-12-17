import {opening} from './opening.js'
import {register} from './place-register.js'
import {formatHours,safeWebsite} from './osm-places.js'
import {osmStatus} from './osm-status.js'
import {number as standNumber} from './square-stops.js'
import {aircraftPanel} from './air.js'
import {calendar,windows,adventPublic,adventAccess} from './advent.js'
import {livery} from './livery.js'
import {delayReport,serviceTime,timetableRows} from './timetable.js'
import {hm,findLiveRun,clockAt} from './traffic.js'
import {gpsSummary,freshGps,receivingGps} from './kordis.js'
import {load,createMap} from './map.js'
import {pixel,icon} from './icons.js'
import {futureProjects,futureById,futureHit} from './future.js'
import {tourPose} from './cinematic.js'
import {followSelection} from './follow-run.js'
import {bindMyLocation} from './my-location.js'
import {normalizeAppearance,applyAppearance,watchAppearance} from './appearance.js'
const $=id=>document.getElementById(id)
for(let e of document.querySelectorAll('[data-px]'))e.innerHTML=pixel(e.dataset.px)
for(let e of document.querySelectorAll('[data-icon]')){e.innerHTML=icon(e.dataset.icon);if(e.title)e.setAttribute('aria-label',e.title)}
const fail=e=>{console.error(e);$('status').textContent='Mapu se nepodařilo načíst. '+e.message;$('loading').hidden=false}
import {makeSearch,places,byId} from './places.js'
import {animate} from './life.js'
import {weather} from './weather.js'
import {tree,wgs,geo,clamp} from './geo.js'
const version='__VERSION__',config={motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,time:'auto',snow:true,labels:true,districts:true,weather:'real',future:false,hand:'right',theme:'system'}
const times={auto:'Podle času v Letovicích',den:'Den',vecer:'Soumrak',noc:'Noc'}
try{
 const cfg=JSON.parse(localStorage.getItem('vl.options.1.1')||'{}')
 for(const k in config)if(typeof cfg[k]===typeof config[k])config[k]=cfg[k]
 if(!Object.hasOwn(times,config.time))config.time='auto'
}catch{}
Object.assign(config,normalizeAppearance(config))
const save=()=>{try{localStorage.setItem('vl.options.1.1',JSON.stringify(config))}catch{}}
const appearanceMedia=matchMedia('(prefers-color-scheme: dark)')
const updateAppearance=()=>applyAppearance(document.documentElement,config,appearanceMedia.matches,document.querySelector('meta[name="theme-color"]'))
watchAppearance(appearanceMedia,updateAppearance)
updateAppearance()
function bind(M){
 const gpsBadge=$('gpsBadge'),osmBadge=$('osmBadge')
 let osmKey='',osmPanelKey=''
 const formatGps=new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',timeStyle:'medium',hourCycle:'h23'})
 const gpsTime=t=>t?formatGps.format(t):'—'
 function updateGpsBadge(){
  // The footer indicates reception. Individual trips can still use the timetable.
  const live=receivingGps(M)
  gpsBadge.dataset.live=live?'yes':'no'
  gpsBadge.setAttribute('aria-label',live?'GPS · aktuální data IDS JMK':'GPS · bez aktuálních dat')
  if(type==='transit'&&vehicleSource)refreshTimetable()
  if(type==='stand')updateStand()
  refreshConnections()
  updateOsmBadge()
 }

 animate(M)
 const index=makeSearch(M.data,M.index,M.osmPlaces,register),panel=$('panel'),query=$('query'),results=$('results'),finder=$('finder')
 let type='',timer,section=null,selected=-1,found=[],clicked=null,block=false,connectionBody=null,connectionKey=''
 let vehicleSource=null
 const follow=followSelection(),followBar=$('followRun'),followText=$('followRunText')
 const panelHistory=[]
 let preservingNavigation=false
 function preserve(fn){
  const previous=preservingNavigation;preservingNavigation=true
  try{return fn()}finally{preservingNavigation=previous}
 }
 function navigate(fn){
  if(!panel.hidden){
   panelHistory.push({type,nodes:[...panel.childNodes],className:panel.className,scroll:panel.scrollTop,section,clicked,pin:M.pin,vehicleSource,connectionBody,connectionKey,board,expanded:['sky','settings','air','transit','gpsBadge','osmBadge','projectsToggle'].map(id=>[id,$(id).getAttribute('aria-expanded')]),transitTitle:$('transit').title})
  }else if(!results.hidden){
   panelHistory.push({type:'search',value:query.value,scroll:results.scrollTop,selected})
  }
  return preserve(fn)
 }
 function backPanel(){
  const previous=panelHistory.pop()
  if(!previous){close();return}
  preserve(()=>{
   close()
   if(previous.type==='search'){
    query.value=previous.value;search();selected=previous.selected
    if(selected>=0&&found[selected]){
     for(const [i,b] of [...results.children].entries())b.setAttribute('aria-selected',String(i===selected))
     query.setAttribute('aria-activedescendant','opt'+selected)
    }
    results.scrollTop=previous.scroll;return
   }
   if(previous.type==='settings'){settings();panel.scrollTop=previous.scroll;return}
   type=previous.type;section=previous.section;clicked=previous.clicked;M.pin=previous.pin
   vehicleSource=previous.vehicleSource;connectionBody=previous.connectionBody;connectionKey=previous.connectionKey;board=previous.board
   panel.className=previous.className;panel.hidden=false;panel.replaceChildren(...previous.nodes)
   for(const [id,value] of previous.expanded)$(id).setAttribute('aria-expanded',value||'false')
   $('transit').title=previous.transitTitle;$('transit').setAttribute('aria-label',previous.transitTitle)
   if(type==='transit'&&vehicleSource)refreshTimetable()
   if(type==='stand')updateStand()
   if(type==='connections')refreshConnections(true)
   panel.scrollTop=previous.scroll;M.update()
  })
 }
 setInterval(updateGpsBadge,1000)
 updateGpsBadge()
 const futureLayer=$('futureLayer'),futureToggle=$('futureToggle'),projectsToggle=$('projectsToggle')
 const futureMarkers=futureProjects.map(p=>{const b=element('button',futureLayer,p.label,'future-marker '+p.status);b.type='button';b.title=p.name+' · '+p.sub;b.setAttribute('aria-label',b.title);b.onclick=()=>futureInfo(p);return [p,b]})
 function element(tag,parent,txt,cls){
  let e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e
 }
 function toast(s){
  $('toast').hidden=false;$('toast').textContent=s;clearTimeout(timer)
  timer=setTimeout(()=>$('toast').hidden=true,2800)
 }
 function done(){
  results.hidden=true;finder.classList.remove('open');query.blur();query.value='';query.setAttribute('aria-expanded','false');query.removeAttribute('aria-activedescendant')
 }
 function close(){
  if(!preservingNavigation)panelHistory.length=0
  M.arrived=null
  vehicleSource=null
  type='';panel.hidden=true;panel.replaceChildren();if(!follow.active){M.pin=null;M.focusVehicle=null}clicked=null;connectionBody=null;connectionKey='';M.update()
  for(let id of ['sky','settings','air','transit','gpsBadge','osmBadge','projectsToggle'])$(id).setAttribute('aria-expanded','false')
  $('transit').title='Zobrazit jízdní řády a aktuální spoje'
  $('transit').setAttribute('aria-label',$('transit').title)
 }
 function open(kind,title,sub){
  close();done();section=null;type=kind;panel.hidden=false;panel.className=kind==='place'?'glass place':'glass'
  let x=element('button',panel,null,'close');x.innerHTML=icon('close');x.setAttribute('aria-label','Zavřít');x.onclick=close
  if(panelHistory.length){
   const back=element('button',panel,'← Zpět','btn panel-back')
   back.type='button';back.title='Zpět o jednu úroveň';back.setAttribute('aria-label',back.title)
   back.style.cssText='width:auto;min-height:44px;margin:0 40px 5px -5px;justify-content:flex-start';back.onclick=backPanel
  }
  if(sub)element('span',panel,sub,'meta')
  element('h2',panel,title)
  panel.scrollTop=0
  if(kind==='sky')$('sky').setAttribute('aria-expanded','true')
  if(kind==='osm')osmBadge.setAttribute('aria-expanded','true')
  if(kind==='future')projectsToggle.setAttribute('aria-expanded','true')
  if(['settings','light'].includes(kind))$('settings').setAttribute('aria-expanded','true')
  if(['connections','transit'].includes(kind)){
   $('transit').setAttribute('aria-expanded','true')
   gpsBadge.setAttribute('aria-expanded','true')
   $('transit').title='Skrýt jízdní řády a aktuální spoje'
   $('transit').setAttribute('aria-label',$('transit').title)
  }
 }
 function action(label,fn,ic,primary=false){
  if(!section)section=element('div',panel,null,'buttons')
  const b=element('button',section,null,'btn'+(primary?' main':''))
  if(ic)b.innerHTML=icon(ic)
  element('span',b,label);b.onclick=fn
 }
 const para=t=>element('p',panel,t),small=t=>element('small',panel,t)
 aircraftPanel(M,{open,close,element,panel,active:()=>type==='air'})
 weather(M,{open,close,para,small,action,icon,panel,mode,active:()=>type==='sky'})
 function syncFuture(){
  futureToggle.textContent=config.future?'Vize':'2026'
  futureToggle.title=config.future?'Budoucnost – přepnout na současnost':'Současnost 2026 – přepnout na budoucnost'
  futureToggle.setAttribute('aria-label',futureToggle.title)
  futureToggle.setAttribute('aria-pressed',String(config.future))
  projectsToggle.hidden=!config.future
  if(!config.future)futureLayer.hidden=true
 }
 function setFuture(active){
  stopFollow()
  close();done();config.future=!!active;futureLayer.hidden=true;mode()
 }
 function drawFutureMarkers(){
  futureLayer.hidden=!config.future||M.waiting||!M.view?.spec.future
  if(futureLayer.hidden)return
  const used=[]
  for(const [p,b] of futureMarkers){
   const [x,y]=M.screen(p.x,p.y,p.up)
   const show=x>60&&x<M.w-60&&y>95&&y<M.h-95&&!used.some(([u,v])=>Math.abs(u-x)<120&&Math.abs(v-y)<34)
   b.hidden=!show
   if(show){used.push([x,y]);b.style.left=x+'px';b.style.top=y+'px'}
  }
 }
 function futureInfo(p){
  open('place',p.name,p.sub);clicked=p;M.pin=p
  para(p.text)
  for(const [label,url] of p.links){const s=small('');const a=element('a',s,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
  action('Přiblížit',()=>{M.fly(p.x,p.y,p.z,p.up);M.pin=p},'plus')
  action('Všechny projekty',()=>panelHistory.at(-1)?.type==='future'?backPanel():navigate(futureList))
  action('Sdílet',share,'share');M.update()
 }
 function futureList(){
  if(!config.future)setFuture(true)
  open('future','Letovice budoucnosti','Studie, připravované stavby a záměry')
  para('Nejde o předpověď konkrétního roku. Modelované objekty jsou orientační, ostatní projekty mají informační značku.')
  for(const p of futureProjects){const b=element('button',panel,p.name,'row');element('small',b,p.sub);b.onclick=()=>navigate(()=>{M.fly(p.x,p.y,p.z,p.up);futureInfo(p)})}
  action('Zpět do současnosti',()=>{setFuture(false);toast('Současnost 2026')},null,true)
 }
 function mode(){
  syncFuture()
  M.refreshWeather?.()
  save();M.update()
 }
 function toggle(k){config[k]=!config[k];mode()}
 function light(){
  open('light','Denní doba','Osvětlení a ilustrační denní rytmus')
  for(const [k,v] of Object.entries(times)){
   let b=element('button',panel,v,'row')
   b.setAttribute('aria-current',k===config.time)
   if(k===config.time)b.append(' ✓')
   b.onclick=()=>{config.time=k;M.light();mode();if(panelHistory.length)backPanel();else settings();toast(v)}
  }
 }
 const days=calendar(windows,index.addrs)
 let adventUnlocked=false
 function openAdvent(){
  if(adventPublic()||adventUnlocked){showCalendar();return}
  open('advent','Adventní okna','Testovací přístup do 24. prosince')
  const form=element('form',panel,null,'advent-login'),input=element('input',form),status=element('p',form)
  input.type='password';input.inputMode='numeric';input.placeholder='Heslo';input.setAttribute('aria-label','Heslo adventního kalendáře');input.required=true;status.setAttribute('role','status')
  const submit=element('button',form,'Otevřít kalendář','row');submit.type='submit'
  form.onsubmit=e=>{e.preventDefault();if(adventAccess(input.value)){adventUnlocked=true;showCalendar()}else{status.textContent='Nesprávné heslo';input.select()}}
 }
 function showCalendar(){
  open('advent','Adventní okna','Letovice · Prosinec 2026')
  const grid=element('div',panel,null,'days')
  for(let day=1;day<=24;day++){
   const item=days.get(day),b=element('button',grid,String(day))
   b.disabled=!item;b.setAttribute('aria-label',day+'. prosince');b.type='button'
   b.onclick=()=>navigate(()=>{
    const {house:p,photo,alt}=item
    open('place',day+'. prosince',p.name+', '+p.sub)
    panel.classList.add('advent-detail')
    M.fly(p.x,p.y,14,p.up||4,'advent')
    M.pin=clicked=p
    action('Zobrazit dům na mapě',()=>{close();M.pin=p;M.fly(p.x,p.y,14,p.up||4,'advent');M.update()},'pin')
    function photoBlock(label,file,description){
     element('small',panel,label,'window-label')
     const link=element('a',panel);link.href='./okna/'+file;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label',label+' – otevřít celý snímek')
     const img=element('img',link,null,'window-photo')
     img.alt=description
     img.onerror=()=>{if(img.isConnected){const error=document.createElement('p');error.textContent='Snímek se nepodařilo načíst.';img.replaceWith(error)}}
     img.src='./okna/'+file
    }
    photoBlock('Fotografie okénka',photo,alt)
    if(item.hint)photoBlock('Původní nápověda',item.hint,'Původní nápověda k okénku '+day)
    section=null;action('Zpět na kalendář',backPanel)
    M.update()
   })
  }
 }
 $('adventToggle').onclick=openAdvent
 function timing(parent,v){
  const r=delayReport(v)
  const tag=element('strong',parent,r.label,'delay '+r.state)
  if(r.seconds>0)tag.setAttribute('aria-label','Zpoždění '+r.label)
  if(r.seconds<0)tag.setAttribute('aria-label','Náskok '+r.label.slice(1))
  return tag
 }
 function runButton(body,v,label,back=connections){
  const current=findLiveRun(M.live,v)
  const b=element('button',body,null,'row transit-row')
  b.type='button'
  const text=element('span',b,label)
  const meta=element('small',text,'Spoj '+v.num+' · ')
  timing(meta,current)
  meta.append(freshGps(current?.gpsFix?.stamp)?' · GPS '+gpsTime(current.gpsFix.stamp):' · plán')
  element('i',b,'›').setAttribute('aria-hidden','true')
  b.title='Jízdní řád a odhadované časy'
  b.onclick=()=>navigate(()=>vehicleInfo(v,back))
 }
 function vehicleInfo(v,back=connections){
  const returnToList=()=>panelHistory.length?backPanel():back()
  if(v.empty&&v.xy){
   open('transit','Přejezd mimo linku',v.line)
   para('Ilustrační přejezd před spojem nebo po dojezdu na konečnou.')
   action('Další spoje',returnToList,'bus')
   return
  }
  const date=new Date(v.serviceDay*86400000).toLocaleDateString('cs-CZ',{timeZone:'UTC',day:'numeric',month:'numeric'})
  open('transit',v.line+' → '+v.dest,(v.train?'Vlak ':'Autobus ')+v.num+' · '+date)
  const status=element('div',panel,null,'trip-status')
  const controls=element('div',panel,null,'trip-controls')
  const locate=element('button',controls,'Na mapě','btn')
  locate.onclick=()=>focusRun(v)
  const track=element('button',controls,'Sledovat spoj','btn')
  track.onclick=()=>follow.matches(v)?stopFollow():startFollow(v)
  element('button',controls,'Zpět na spoje','btn').onclick=returnToList
  const table=element('table',panel,null,'timetable')
  table.setAttribute('aria-label','Jízdní řád a odhad podle aktuálního zpoždění')
  const header=element('tr',element('thead',table))
  for(const name of ['Zastávka','Plán','Odhad'])element('th',header,name).scope='col'
  const body=element('tbody',table)
  vehicleSource={run:v,status,locate,track,body,marks:M.passengerStops(v.trip)}
  refreshTimetable()
  const company=livery(v).operator
  if(company)small((v.scheduleSource==='CZPTT'?'Dopravce dle jízdního řádu · ':'Dopravce podle modelu · ')+company)
  if(v.scheduleSource==='CZPTT')small('Plán CZPTT/JrUtil · průjezdní poloha a časy na hranici mapy jsou odhad; kolej a řazení jsou simulovány, nikoli živá data SŽ.')
  small('Časy udávají odjezd, na konečné příjezd. Dva časy v řádku znamenají příjezd a odjezd. +1 označuje další den.')
  small('Odhad předpokládá stejnou odchylku i na dalších zastávkách. Skutečné časy se mohou změnit.')
  action('Zpět na spoje',returnToList,'bus')
 }
 function refreshTimetable(){
  const {run,status,locate,track,body,marks}=vehicleSource
  const now=Date.now(),[day,sec]=clockAt(now),t=(day-run.serviceDay)*86400+sec
  const current=findLiveRun(M.live,run)
  const {seconds}=delayReport(current,now)
  const stamp=freshGps(current?.gpsFix?.stamp,now)?current.gpsFix.stamp:null
  const rows=timetableRows(marks,seconds,t)
  const next=rows.find(row=>row.next)
  track.hidden=(!current||current.empty)&&!follow.matches(run)
  track.textContent=follow.matches(run)?'Ukončit sledování':'Sledovat spoj'
  const key=[seconds,stamp,!!current,rows.indexOf(next),next?.nextIndex].join('|')
  if(key===vehicleSource.key)return
  vehicleSource.key=key
  locate.hidden=!current||current.empty
  status.replaceChildren()
  timing(status,current)
  if(stamp)status.append(' · GPS '+gpsTime(stamp))
  if(next){
   const i=next.nextIndex
   const kind=(rows.length>1&&next===rows.at(-1))||(next.times.length===2&&i===0)?'Příjezd':'Odjezd'
   const eta=next.estimates[i]
   element('small',status,'Nejbližší zastávka · '+(M.stopNames[next.id]||next.id))
   element('b',status,kind+' · plán '+serviceTime(next.times[i])+' → '+(eta==null?'odhad nedostupný':'odhad '+serviceTime(eta)))
  }else{
   element('small',status,'Podle dostupných časů již nejsou další zastávky.')
  }
  if(seconds==null)element('small',status,'Zpoždění není známé. Zobrazen je pouze plán.')
  if(seconds<0)element('small',status,'Vozidlo má náskok. Odjezd si ověř u dopravce.')
  body.replaceChildren()
  for(const row of rows){
   const tr=element('tr',body)
   if(row.next)tr.setAttribute('aria-current','step')
   const name=M.stopNames[row.id]||row.id
   const th=element('th',tr,name);th.scope='row'
   for(const values of [row.times,row.estimates]){
    const cell=element('td',tr)
    for(const time of values)element('span',cell,serviceTime(time))
   }
  }
 }
 function stopFollow(message){
  if(!follow.active&&followBar.hidden)return
  follow.stop();M.cancelFlight();followBar.hidden=true;M.focusVehicle=null;M.pin=null;M.followHighlight=false;M.update()
  if(vehicleSource)refreshTimetable()
  if(message)toast(message)
 }
 function startFollow(reference){
  const v=findLiveRun(M.live,reference)
  if(!v||v.empty){toast('Tento spoj už není v zobrazené oblasti.');return}
  stopFollow();close()
  M.fly(v.xy[0],v.xy[1],M.z,v.focusUp||0,'advent')
  follow.start(v,performance.now());M.focusVehicle=v;M.pin={x:v.xy[0],y:v.xy[1],up:v.focusUp||0};M.followHighlight=true
  followText.textContent=v.line+' → '+v.dest+' · '+v.num;followBar.hidden=false;M.update()
 }
 $('stopFollowRun').onclick=()=>stopFollow()
 const currentEffect=M.effect
 M.effect=(time,dt,changed,now)=>{
  currentEffect(time,dt,changed,now)
  if(!follow.active)return
  const {run,ended}=follow.update(M.live,now)
  if(ended){stopFollow('Spoj již není v zobrazené oblasti.');return}
  if(!run)return
  M.focusVehicle=run;M.pin={x:run.xy[0],y:run.xy[1],up:run.focusUp||0}
  const timing=delayReport(run,Date.now())
  const label=run.line+' → '+run.dest+' · '+run.num+' · '+(freshGps(run.gpsFix?.stamp)?'GPS':'plán')+(timing.seconds==null?'':' · '+timing.label)
  if(followText.textContent!==label)followText.textContent=label
  M.followAt(run.xy[0],run.xy[1],run.focusUp||0,dt||.016)
 }
 const originalFly=M.fly.bind(M)
 M.fly=(...args)=>{stopFollow();return originalFly(...args)}
 function focusRun(reference){
  const v=findLiveRun(M.live,reference)
  if(!v){toast('Tento spoj už není v zobrazené oblasti.');refreshConnections(true);return}
  stopFollow();close()
  M.focusVehicle=v
  M.pin={x:v.xy[0],y:v.xy[1],up:v.focusUp||0}
  M.fly(v.xy[0],v.xy[1],Math.max(8,M.z),v.focusUp||0)
  M.update()
  toast((v.train?'Vlak ':'Autobus ')+v.line+' / '+v.num+' · '+v.dest)
 }
 function refreshConnections(force=false){
  if(type!=='connections'||!connectionBody)return
  const body=connectionBody
  if(!M.upcoming){
   const msg=M.noData?'Jízdní řády nejsou dostupné.':'Načítám jízdní řády…'
   if(force||connectionKey!==msg){connectionKey=msg;body.replaceChildren();element('p',body,msg)}
   return
  }
  const live=(M.live||[]).filter(v=>!v.empty&&v.xy).sort((a,b)=>a.line.localeCompare(b.line,'cs',{numeric:true})||String(a.num).localeCompare(String(b.num),'cs',{numeric:true}))
  const soon=M.upcoming().filter(v=>!live.some(l=>l.trip===v.trip&&l.serviceDay===v.serviceDay)).slice(0,5)
  const keyOf=v=>[v.serviceDay,v.line,v.num,v.start,v.dest,v.gpsFix?.stamp,delayReport(v).seconds].join('|')
  const g=gpsSummary(M)
  const key=JSON.stringify([live.map(keyOf),soon.map(keyOf),g])
  if(!force&&key===connectionKey)return
  connectionKey=key
  body.replaceChildren()
  const status=element('div',body,null,'gps-status')
  element('strong',status,g.mode+' · '+g.n+'/'+g.total+' s GPS')
  element('small',status,g.state+(g.source?' · '+gpsTime(g.source):''))
  element('small',status,'Vozidla v okolí Letovic · '+g.local+(g.last?' · '+gpsTime(g.last):''))
  if(!g.n&&g.local)element('small',status,'Zatím se nepodařilo přiřadit polohu ke spoji.')
  element('small',body,'Aktuální spoje · '+live.length)
  if(!live.length)element('p',body,'Právě tu není žádný naplánovaný spoj.')
  for(const v of live)runButton(body,v,(v.train?'Vlak ':'Bus ')+v.line+' → '+v.dest)
  if(soon.length)element('small',body,'Nejbližší plánované spoje · zatím mimo oblast')
  for(const v of soon)runButton(body,v,hm(v.start)+' · '+v.line+' → '+v.dest)
  element('small',body,'Kolony osobních aut jsou pouze simulované, případně odhadnuté z pomalého pohybu autobusů podle GPS.')
  element('small',body,'GPS pohyb je vyhlazen s přibližně 8sekundovým odstupem. Mezi hlášeními využívá odhad rychlosti podle posledních měření. Po 90 sekundách bez nové polohy plynule přechází na jízdní řád.')
 }
 function connections(){
  open('connections','Vlaky a autobusy','IDS JMK · GPS / CZPTT · plán')
  connectionBody=element('div',panel,null,'connection-list')
  refreshConnections(true)
 }
 let board=null
 function updateStand(){
  if(type!=='stand'||!board)return
  const {n,body}=board,rows=M.squareDepartures?.(n)
  const key=rows?.map(row=>{
   const live=findLiveRun(M.live,row)
   return [row.serviceDay,row.line,row.num,row.time,row.dest,live?.gpsFix?.stamp,delayReport(live).seconds].join('|')
  }).join('/')??String(rows)+M.noData
  if(board.key===key)return
  board.key=key
  body.replaceChildren()
  if(rows===undefined)element('p',body,M.noData?'Jízdní řády nejsou dostupné.':'Načítám jízdní řády…')
  else if(rows===null)element('p',body,'Pro dnešek není uložen platný jízdní řád.')
  else if(!rows.length)element('p',body,n===110?'Výstupní stanoviště – bez plánovaných odjezdů.':'V příštích 24 hodinách tu není uveden odjezd.')
  else for(const row of rows){
   const {seconds}=delayReport(findLiveRun(M.live,row))
   const shift=seconds?(' → '+hm((row.time+seconds+86400)%86400)):''
   runButton(body,row,(row.tomorrow?'Zítra ':'')+hm(row.time)+shift+' · '+row.line+' → '+row.dest,()=>showStand(n))
  }
 }
 function showStand(n){
  open('stand','Stanoviště '+standNumber(n),n>=100?'Letovice, železniční stanice':'Letovice, náměstí')
  board={n,body:element('div',panel,null,'connection-list')}
  updateStand()
  if(n!==110)small('Klepnutím na spoj zobrazíš zastávky, plán a dostupný odhad podle hlášení IDS JMK.')
  if(n>=100)small('Poloha označníků je orientační. Přednost má značení na místě.')
  const link=element('a',panel,'Schéma zastávek IDS JMK','row')
  link.href=n>=100?'https://content.idsjmk.cz/mapa/Uzel-Letovicezelst.pdf':'https://content.idsjmk.cz/mapa/Uzel-Letovicenamesti.pdf'
  link.target='_blank';link.rel='noopener'
 }
 function settings(){
  open('settings','Nastavení mapy')
  function choice(key,title,options){
   element('h3',panel,title)
   const group=element('div',panel,null,'appearance-choice')
   group.setAttribute('role','group');group.setAttribute('aria-label',title)
   const buttons=options.map(([value,label])=>{
    const button=element('button',group,label)
    button.type='button'
    button.setAttribute('aria-pressed',String(config[key]===value))
    button.onclick=()=>{
     config[key]=value;updateAppearance();save()
     for(const [v,b] of buttons)b.setAttribute('aria-pressed',String(v===value))
    }
    return [value,button]
   })
  }
  choice('hand','Ovládání mapy',[['left','Levák'],['right','Pravák']])
  choice('theme','Vzhled aplikace',[['system','Podle zařízení'],['light','Světlý'],['dark','Tmavý']])
  small('Vzhled ovládání je nezávislý na denní době města.')
  element('h3',panel,'Další nastavení')

  element('button',panel,'Vlaky a autobusy','row').onclick=()=>navigate(connections)
  element('button',panel,'Letovice budoucnosti · projekty','row').onclick=()=>navigate(futureList)
  if(config.future)element('button',panel,'Přepnout na současnost 2026','row').onclick=()=>setFuture(false)
  for(let [k,label] of [['labels','Názvy ulic'],['districts','Části města a okolní obce'],['snow','Srážky'],['motion','Pohyb a animace']]){
   const b=element('button',panel,label,'row')
   b.setAttribute('aria-pressed',config[k])
   b.onclick=()=>{toggle(k);b.setAttribute('aria-pressed',config[k])}
  }
  element('button',panel,'Denní doba · '+(config.time==='auto'?'Automaticky':times[config.time]),'row').onclick=()=>navigate(light)
  element('button',panel,'Otočit mapu o 5°','row').onclick=()=>{M.turn();close()}
  element('button',panel,'O mapě a zdrojích','row').onclick=()=>navigate(about)
  element('button',panel,'♥ Podpořit vývoj mapy','row').onclick=()=>navigate(support)
  small('Posouvej myší nebo prstem. Na počítači podrž šipku otáčení nebo použij Shift a kolečko myši. Dvěma prsty mapu přiblížíš i otočíš. Klepnutím na dům zobrazíš jeho adresu, pokud ji známe.')
 }
 function updateOsmBadge(){
  const status=osmStatus(M.osmBuildingInfo,M.railSignalInfo)
  if(osmKey!==status.state+status.label){
   osmKey=status.state+status.label;osmBadge.dataset.state=status.state
   osmBadge.title='OSM · '+status.label;osmBadge.setAttribute('aria-label',osmBadge.title)
  }
  if(type==='osm'){
   const key=JSON.stringify([M.osmBuildingInfo,M.railSignalInfo,M.osmTrafficInfo,M.osmStreetInfo])
   if(key!==osmPanelKey){const body=panel.querySelector('[data-osm-details]');if(body){osmDetails(body);osmPanelKey=key}}
  }
 }
 function osmDetails(body){
  body.replaceChildren()
  const b=M.osmBuildingInfo||{},r=M.railSignalInfo||{}
  const date=v=>{if(!v)return 'neznámý';const d=new Date(v);return Number.isFinite(+d)?d.toLocaleString('cs-CZ',{timeZone:'Europe/Prague'}):'neznámý'}
  const source=(info,labels)=>labels[info.source]||'neznámý'
  element('h3',body,'Základní mapové podklady')
  element('p',body,'OpenStreetMap – uložený výřez ulic, budov a dalších objektů. Datum původního výřezu není v dostupných metadatech. Ruční korekce mají přednost. Výškový model: ČÚZK.')
  element('h3',body,'Budovy, střechy a vchody')
  element('p',body,source(b,{local:'Publikovaný výřez OSM',overpass:'OpenStreetMap přes Overpass',unavailable:'Rozšířený zdroj nedostupný – původní modely'})+' · '+(b.count??0)+' zdrojových záznamů')
  if(b.provider)element('small',body,'Zdroj: '+b.provider)
  element('small',body,'Stažení zdrojového výřezu: '+date(b.checkedAt))
  element('small',body,'Datum databáze OSM: '+date(b.datasetTime))
  const businesses=index.catalog.counts
  element('h3',body,'Interaktivní místa a provozovny')
  element('p',body,businesses.records+' zdrojových záznamů · '+businesses.shown+' míst v katalogu · '+businesses.hours+' s otevírací dobou · '+businesses.websites+' s webem')
  element('small',body,'Údaje z výřezu OSM, nikoli živé ověření provozu.')
  const traffic=M.osmTrafficInfo
  if(traffic){
   element('h3',body,'Dopravní pravidla OSM')
   element('p',body,traffic.roads+' silničních cest · '+traffic.restrictions+' podporovaných zákazů odbočení · '+traffic.railways+' kolejových cest · '+traffic.switches+' mapovaných výhybek')
   element('small',body,'Společné výhybky na animovaných hlavních kolejích: '+traffic.shared+'. Vedlejší koleje zatím nejsou přidělovány bez ověřené průjezdné trasy.')
  }
  const street=M.osmStreetInfo
  if(street){
   element('h3',body,'Parkování a mobiliář')
   element('p',body,street.parking+' parkovišť s údaji OSM · '+(street.placedSpaces??0)+' použitelných jednotlivých stání · '+street.furniture+' nových prvků mobiliáře')
   element('small',body,'Prvky vynechané kvůli kolizím, duplicitám nebo nepodporovanému typu: '+street.skippedFurniture+'. Ostatní řady vozidel jsou simulované.')
  }
  element('h3',body,'Železniční návěstidla')
  element('p',body,source(r,{osm:'OpenStreetMap přes Overpass',local:'Publikovaný výřez OSM',cache:'Uložená data OSM v prohlížeči',loading:'Načítání',unavailable:'Zdroj nedostupný'})+' · '+(r.count??0)+' modelů')
  if(r.provider)element('small',body,'Zdroj: '+r.provider)
  element('small',body,'Poslední úspěšné načtení: '+date(r.checkedAt))
  element('small',body,'Datum databáze OSM: '+date(r.datasetTime))
  element('p',body,'Návěsti jsou simulované. OSM není živé sledování vozidel.')
  element('h3',body,'Význam indikátoru')
  element('p',body,'Zelená: oba rozšířené zdroje dostupné. Oranžová: částečná dostupnost, starší výřez (více než 14 dní), uložená data návěstidel nebo načítání. Červená: rozšířené zdroje nedostupné; základní mapa zůstává funkční.')
  const link=element('a',body,'© Přispěvatelé OpenStreetMap · ODbL 1.0');link.href='https://www.openstreetmap.org/copyright';link.target='_blank';link.rel='noopener noreferrer'
 }
 function osmInfo(){
  open('osm','Mapová data OSM','Zdroje a dostupnost')
  const body=element('div',panel);body.dataset.osmDetails=''
  osmDetails(body);osmPanelKey=JSON.stringify([M.osmBuildingInfo,M.railSignalInfo,M.osmTrafficInfo,M.osmStreetInfo])
  action('Zpět na mapu',close,null,true)
 }
 function support(){
  open('support','Podpořte mapu Letovic','Dobrovolný příspěvek')
  para('Baví vás objevovat Letovice trochu jinak? Tato interaktivní mapa vzniká ve volném čase jako nezávislý projekt. Dobrovolným příspěvkem můžete podpořit další vývoj, nové funkce a zpřesňování mapy.')
  para('Účet: 7756470135/6363')
  para('Zpráva pro příjemce: Mapa Letovic')
  const qr=element('img',panel)
  qr.alt='QR platba na účet 7756470135/6363, zpráva Mapa Letovic, částku zvolíte sami'
  qr.width=180;qr.height=180;qr.referrerPolicy='no-referrer'
  qr.style.cssText='display:block;width:180px;max-width:100%;height:auto;aspect-ratio:1;margin:12px auto;background:#fff;padding:8px;border-radius:8px;box-sizing:border-box'
  qr.onerror=()=>{qr.remove();small('QR kód se nepodařilo načíst. Použijte číslo účtu uvedené výše.')}
  qr.src='https://api.qrserver.com/v1/create-qr-code/?size=240x240&data='+encodeURIComponent('SPD*1.0*ACC:CZ5963630000007756470135*CC:CZK*MSG:MAPA LETOVIC')
  para('Děkuji za vaši podporu! Lubomír Rek – autor projektu.')
  small('Příspěvek je zcela dobrovolný. Mapa zůstává zdarma pro všechny. QR kód se načítá z externí služby až po otevření tohoto panelu.')
 }
 function about(){
  open('about','Vánoční Letovice','Verze '+version)
  element('button',panel,'♥ Podpořit vývoj mapy','row').onclick=()=>navigate(support)
  element('h3',panel,'Novinky ve verzi '+version)
  para('U Masarykova náměstí jsme porovnali ortofoto a technickou mapu na mostě a obrubníku. Kontrolní body a původ polygonů najdeš v přehledu zdrojů.')
  para('Nábřeží Svitavy: pobytové stupně, schodiště, zábradlí a světla podle fotografií projektu Dotknout se vody (2011). Přes den přicházejí návštěvníci, usedají a krmí stávající hejno kachen. Rozměry jsou orientační, dění je simulované.')
  para("Podle ortofota ČÚZK a fotografie Valmont z 9. 10. 2026 jsme upravili střechy a východní štít u PENNY. Orientace výloh je pevná, rozměry a barvy jsou přibližné.")
  para("Doplněno 19 míst včetně místních částí. Karty zohledňují polední přestávky, změny o svátcích a platnost rozpisů. Při nejistotě stav neodhadujeme.")
  para("Samostatný registr uchovává polohu, zdroje a historii změn. Rozpory u SALENAtéky a banky jsou zaznamenané. Nepotvrzená místa nesou upozornění.")
  para("U hlavní budovy přibyla jižní řada a na severu příčná stání podle ortofota ČÚZK. Obsazenost je simulovaná. Kontrola celého půdorysu vozidel zachytí i průniky se zdmi a dlouhými vozidly mezi vzorky. Rozšířen dohled protijedoucích souprav v zatáčkách.")
  para("Sběrný dvůr na Třebětíně vychází z ortofota ČÚZK a podkladů TS Malá Haná. Vjezd, kontejnery, auta s vozíkem a obsluha jsou modelované. Provoz respektuje sezónu a polední přestávku. Přesná poloha RE-USE v areálu není ověřená.")
  para("Pět siluet osobních vozů a dodávek, technické vozy podle fotek TS Malá Haná, kola vlaků, lokomotiva, zrcátka a cyklista. Řazení i vzhled jsou ilustrativní. Zdroj polohy spoje se nemění. Sprity OpenGFX ani BaNaNaS nejsou použity.")
  para("Čtyři koleje nad III/3656 mají společnou mostovku, opěry a plynulé nájezdy. Přibylo 14 modelů podle os železničních mostů. Polohu podjezdu potvrzuje ortofoto ČÚZK, výšky jsou odhady. Import rozlišuje vrstvy, tunely a zakryté toky.")
  para("Před zveřejněním se kontroluje úplnost regionálního výřezu Geofabrik. Starší nebo výrazně zmenšený import nenahradí poslední platná data. Parkování z 1.7.98-1 zůstává zachováno.")
  para('U vlakového nádraží doplněna denní parkovací stání mezi Nádražní ulicí a kolejištěm podle místní připomínky. Rozmístění je orientační; průjezdy a koleje zůstávají volné.')
  para('Audit kolizí a výkonu: přesnější rozsah hloubkového maskování vozidel, kratší kroky simulace při záseku, prostorový výběr objektů a alternativní pěší trasa při dlouhém blokování. Diagnostika uvádí zatížení scény.')
  para('Vyhledávání a detail provozoven z OSM: názvy, kategorie, dostupné otevírací doby a bezpečné odkazy na web. Ve společné budově lze vybrat konkrétní provozovnu.')
  para('U radnice jsou pěší koridory volné a plánování tras zohledňuje skupinku. Vlastní modely vozidel mají výraznější stínování a detaily inspirované OpenTTD.')
  para('Parkování: mapovaná orientace a jednotlivá stání, pokud projdou kontrolou průjezdu; koše, hydranty a stojany na kola z OSM. Ruční parkoviště mají přednost.')
  para('U radnice je stylizovaná trojice vedení města podle referenční fotografie. Jde o fiktivní scénku bez vazby na skutečnou přítomnost osob. Opraven také regresní test dopravní logiky pro trasy bez doplňkových atributů OSM.')
  para('Doprava: simulované automobily respektují jednoznačně přiřazené zákazy odbočení, jednosměrky, přístup a číselné rychlostní limity OSM; šířky zpřesňují odsazení vozidel na neupravovaných úsecích. Vlaky zohledňují mapované rychlosti a společné výhybky; skutečné GPS polohy a ruční geometrie zůstávají zachovány.')
  const stats=index.catalog.businesses
  element('h3',panel,'Provozovny a služby')
  para(stats.confirmed+' potvrzených · '+stats.unverified+' neověřených · '+stats.added+' doplněných · '+stats.removed+' vyřazených')
  small('Počítáme i služby na okraji výřezu. Potvrzení se týká místa a názvu. Aktuální otevírací dobu uvádíme zvlášť.')
  element('button',panel,'Zdroje a stav dat OSM','row').onclick=()=>navigate(osmInfo)
  para('Budovy: dostupné výšky, podlaží, podporované tvary střech a vchody z OSM. Ruční modely mají přednost. Chybějící údaje nezakládají nové odhady.')
  const osm=M.osmBuildingInfo
  if(osm)small('Atributy budov: '+({local:'lokální výřez OSM',overpass:'OSM / Overpass',unavailable:'zdroj nedostupný – původní modely'}[osm.source]||osm.source)+' · '+osm.count+' zdrojových záznamů.')
  para('Rozšířený import OSM připravuje samostatnou vrstvu atributů budov, vchodů, komunikací a dalších objektů. Zobrazení a ruční opravy se touto verzí nemění; dostupnost konkrétních atributů závisí na zdrojovém výřezu.')
  para('Plynulost: prostorové vyhledávání okolních chodců, úspornější průchod lesními body a adaptivní rozlišení pouze při otáčení. Po dokončení gesta se vykreslí plný detail. Voda a půlicí čáry sportovišť sledují geometrii mapy.')
  const sig=M.railSignalInfo
  para('Železniční návěstidla: polohy, směr a typ vycházejí z publikovaného výřezu OpenStreetMap. Barvy jsou pouze ilustrativní simulace podle vlaků v mapě, nikoli stav zabezpečovacího zařízení Správy železnic. Chybějící polohy nevymýšlíme.')
  if(sig)small('Návěstidla: '+({loading:'načítání',cache:'uložená OSM data',osm:'OSM data',local:'Publikovaný výřez OSM',unavailable:'zdroj nedostupný'}[sig.source]||sig.source)+' · '+sig.count+' zobrazených modelů.')
  const perf=M.performanceStats?.()
  if(perf){element('h3',panel,'Výkon na tomto zařízení');small('Poslední celý obraz: '+(perf.renderMs==null?'—':perf.renderMs+' ms')+' · animace: '+perf.animationMs+' ms/snímek · přibližně '+(perf.fps??'—')+' FPS (cíl '+perf.targetFps+'). Orientační hodnoty, nikoli benchmark.');small('Vykreslená plocha: '+(perf.renderPixels==null?'—':(perf.renderPixels/1000000).toFixed(2)+' Mpx')+' · vozidla: '+(perf.roadVehicles??'—')+' · vlaky: '+(perf.trains??'—')+' · chodci v okolí: '+(perf.walkers??'—')+' · pěší grafy: '+(perf.walkerGraphs??'—'))}
  para('Opraven úzký výběžek půdorysu ZŠ Komenského; výzdoba fasád se drží uvnitř stěn. Animace využívá rychlou kontrolu viditelnosti a bezeztrátový přenos hloubkových dat z workeru. Pěší trasy se vytvářejí postupně, aby méně zatěžovaly ranní špičku.')
  para('Železniční most u Masarykova náměstí má jednotné kolejnice a příčné pražce i na navazující trati. Opěrné stěny jsou plynule zakončené do náspu; geometrie trati a průjezdu vlaků zůstává zachována.')
  para('Při opakovaném pomalém pohybu autobusu podle čerstvých GPS dat mimo zastávku může mapa vytvořit krátkou ilustrační kolonu před ním. Okolní simulovaná auta mohou zpomalit ve stejném směru; po rozjezdu odhadovaná kolona postupně mizí. Nejde o měření skutečné automobilové dopravy.')
  para('Vlaky po uvolnění koleje postupně dohánějí zpoždění simulace, ale zachovávají bezpečné rozestupy a zastávky. Animace mapy využívá až 60 snímků za sekundu podle výkonu zařízení; ořez objektů za překážkami je úspornější.')
  para('Šipka Zpět v podnabídkách a detailech vrací o jednu úroveň, včetně výsledků vyhledávání a jízdních řádů. Křížek stále zavře celý panel.')
  para('Městská policie (Tyršova) a Policie ČR (Masarykovo náměstí) mají vlastní simulovaná služební auta. Ve školní dny vyjíždí městská hlídka k ZŠ Komenského, strážníci dojdou k přechodům na 7:30, v 8:00 se vracejí k autu a během dne vozidla příležitostně vyjíždějí po městě. Jde výhradně o fiktivní animaci, nikoli o skutečné polohy, počty, rozpisy směn nebo trasy policie. Ilustrativní vozidla Policie ČR parkují na pěší zóně před služebnou vedle radnice; nejde o evidenci skutečných vozidel.')
  para('Školní kalendář okresu Blansko (2026/27 a 2027/28) a české státní svátky mění simulovaný ruch. Děti chodí ke školám hlavně ráno a domů po vyučování; ve školkách je o prázdninách provoz omezený. V noci děti na hřištích nejsou. Mimo ověřené školní roky a u jednotlivých školek je režim orientační.')
  para('Město má denní rytmus: v hluboké noci svítí jen několik oken paneláků, parkoviště u bydlení jsou plnější a přes den se auta přesouvají k nádraží, obchodům a centru. Počet chodců se mění podle hodiny. Obsazenost i osvětlení jsou modelované, nikoli měřené.')
  para('Doprava rozpoznává vzájemné zablokování vozidel. Při patové situaci uvolní pouze simulovaný provoz; vozidla s aktuálním GPS hlášením mají přednost. Běžné čekání na přejezdu a kolony zůstávají.')
  para('GPS pohyb autobusů a vlaků je plynule vyrovnáván s osmivteřinovým odstupem. Nová měření již běžně nepřemisťují vozidla skokem; zpoždění spoje je nadále převzaté přímo z hlášení IDS JMK.')
  para('Kompas byl odstraněn a vlastní poloha má už jen ikonu. Otáčení zůstává dostupné gesty a v nastavení.')
  para('V nastavení lze přesunout ovládání vlevo nebo vpravo a zvolit světlý, tmavý či systémový vzhled. Volby se ukládají do prohlížeče; denní doba města zůstává samostatná.')
  para('Tlačítko vlastní polohy po povolení přístupu sleduje tvůj pohyb. Značka podle rychlosti odhaduje chůzi, kolo nebo vozidlo. Posunutí mapy či výběr jiného místa pozastaví kameru. Klepnutím sledování obnovíš, při aktivním sledování ho klepnutím vypneš. Souřadnice se z této funkce nikam neodesílají ani neukládají. Přesnost závisí na zařízení; při sdílení mapového odkazu se sdílí zobrazené místo.')
  para('Nad jízdním řádem je nejbližší zastávka s plánovaným a odhadovaným časem příjezdu nebo odjezdu. Přehled se aktualizuje při přechodu na další čas; pokud není hlášení, odhad se nevymýšlí.')
  para('U čísla verze najdeš GPS. Zelená tečka znamená příjem aktuálních poloh IDS JMK, červená čekání nebo výpadek. Klepnutím otevřeš spoje.')
  para('Vyber spoj nebo označník zastávky. Uvidíš jízdní řád celé trasy a při dostupném hlášení i odhad se zpožděním. Upravili jsme stanoviště na nádraží, Nádražní 6 a průjezdy kolem staveb.')
  element('h3',panel,'Na co si dát pozor')
  para('Vánoční Letovice jsou neoficiální ilustrační mapa. Polohy, zpoždění, odjezdy a stanoviště mohou být nepřesné nebo zastaralé. Část pohybu je simulovaná. Mapa neslouží k navigaci.')
  const notice=para('Před cestou ověř spoj v ')
  const official=element('a',notice,'IDS JMK')
  official.href='https://www.idsjmk.cz/';official.target='_blank';official.rel='noopener noreferrer'
  notice.append(' a na místních informačních tabulích. Řiď se pokyny dopravce a dopravním značením. Spoléhání na odhad může vést ke zmeškání spoje.')
  element('h3',panel,'O mapě a zdrojích')
  para('Ulice, domy a vodní toky vycházejí z mapových dat. Tvary střech a vzhled fasád jsou výtvarnou interpretací. Sníh, stromy, výzdoba, tržiště a provoz jsou ilustrativní.')
  para('Poloha vánočního stromu je odhad podle plánu obnovy náměstí. Výšky čerpáme z modelu reliéfu ČÚZK.')
  small('Podklady a licence').innerHTML='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© přispěvatelé OpenStreetMap</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a><br>Upravené výřezy DMR 5G a Ortofota ČR © ČÚZK, Zeměměřický úřad · <a href="https://creativecommons.org/licenses/by/4.0/deed.cs" target="_blank" rel="noopener">CC BY 4.0</a><br><br><a href="./sources.html" target="_blank" rel="noopener">Zdroje, úpravy a data ke stažení</a>'
  action('Zpět na mapu',close,null,true)
 }
 function link(){
  const [lon,lat]=wgs(clicked?[clicked.x,clicked.y]:M.world())
  const target=clicked?.kind==='future'?'&projekt='+clicked.id:clicked?.id?'&misto='+encodeURIComponent(clicked.id):clicked?.kind==='address'?'&adresa='+[Math.round(clicked.x*10),Math.round(clicked.y*10)].join(','):''
  return location.origin+location.pathname+'#map='+[lat.toFixed(7),lon.toFixed(7),M.z.toFixed(3),+M.q.toFixed(5)].join(',')+target+'&era='+(config.future?'future':'now')
 }
 async function share(){
  let url=link()
  if(navigator.share){try{await navigator.share({title:'Vánoční Letovice',url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);toast('Odkaz na místo je zkopírovaný.')}
  catch{
   navigate(()=>{
    open('link','Odkaz na místo');let i=element('input',panel)
   i.readOnly=true;i.value=url;i.style.width='100%';i.focus();i.select()
   para('Zkopíruj vybraný odkaz.')
   })
  }
 }
 function refreshHours(el){
  const r=index.catalog.byId.get(el.dataset.opening)?.registry
  const label=opening(r)?.label||'Stav pro dnešek není ověřený.'
  if(el.textContent!==label)el.textContent=label
 }
 setInterval(()=>{const el=panel.querySelector('[data-opening]');if(el)refreshHours(el)},15000)
 function info(p,pin=false){
  if(!p)return
  if(!p.related&&p.id&&!p.registry&&index.catalog.byId.has(p.id))p=index.catalog.byId.get(p.id)
  open('place',p.name,p.sub)
  clicked=p
  if(p.text)para(p.text)
  if(['sberny-dvur','reuse'].includes(p.id)){
   element('h3',panel,'Běžná doba sběrného dvora')
   para('Po–Pá 7–12 a 13–15 h, od dubna do října v pondělí a středu až do 17 h. V sobotu 8–12 h. V neděli je zavřeno.')
   small('Ověřeno 16. 12. 2026 u provozovatele. Sváteční výjimky nejsou potvrzené.')
   for(const [name,url] of [['Technické služby Malá Haná','https://www.tsmh.cz/sberne-dvory'],['Leták centra (PDF)','https://www.tsmh.cz/data/Otevirame_nove_RE-USE_CENTRUM.pdf']]){
    const a=element('a',panel,name,'row');a.href=url;a.rel='noopener noreferrer';a.target='_blank'
   }
   const next=byId[p.id==='reuse'?'sberny-dvur':'reuse']
   element('button',panel,next.name,'row').onclick=()=>navigate(()=>info(index.catalog.byId.get(next.id)||next,true))
  }
  if(p.related)for(const item of p.related){
   const b=element('button',panel,null,'row poi-row');b.type='button'
   const title=element('span',b,item.name);element('small',title,item.registry?.category||item.osm?.label||item.sub)
   b.onclick=()=>navigate(()=>info(item,true))
  }
  const rec=p.registry
  if(rec?.checked){
   element('h3',panel,rec.category)
   small((rec.status==='confirmed'?'Potvrzeno podle zdroje':'Neověřeno · kontrola')+' · '+rec.checked.split('-').reverse().join('. '))
   if(rec.note)para(rec.note)
   if(rec.hours&&p.id!=='sberny-dvur')para(rec.hours)
   if(rec.schedule){
    const stamp=element('p',panel,'','poi-hours')
    stamp.dataset.opening=rec.id;refreshHours(stamp)
    small('Podle rozpisu pro Letovice. Mimořádné změny mohou chybět.')
   }
   if(rec.contact)para(rec.contact)
   const links=new Set([rec.sources.name,...(rec.sources.support||[])])
   for(const url of links){
    const href=safeWebsite(url)
    if(!href)continue
    const a=element('a',panel,'Zdroj · '+new URL(href).hostname.replace(/^www\./,''),'row')
    a.href=href;a.rel='noopener noreferrer';a.target='_blank'
   }
  }else if(p.osm){
   if(rec)small('Neověřená provozovna. Název, adresa, web i hodiny pocházejí z OSM.')
   const o=p.osm
   element('h3',panel,o.label)
   if(o.address)para('Adresa: '+o.address)
   if(o.brand&&o.brand!==p.name)small('Značka: '+o.brand)
   if(o.operator&&o.operator!==p.name)small('Provozovatel: '+o.operator)
   element('h3',panel,'Otevírací doba')
   element('p',panel,formatHours(o.hours),'poi-hours')
   if(o.website){const a=element('a',panel,'Web provozovny');a.href=o.website;a.target='_blank';a.rel='noopener noreferrer'}
   else small('Web v OSM není uveden.')
   const stamp=M.osmBuildingInfo?.datasetTime
   small('Zdroj: OpenStreetMap'+(stamp?' · výřez '+new Date(stamp).toLocaleDateString('cs-CZ',{timeZone:'Europe/Prague'}):'')+'. Otevírací doba není ověřená v reálném čase.')
   const link=element('a',panel,'Záznam v OpenStreetMap');link.href='https://www.openstreetmap.org/'+o.id.slice(4).replace('-', '/');link.target='_blank';link.rel='noopener noreferrer'
  }
  const [lon,lat]=wgs([p.x,p.y])
  small(Math.round(M.height(p.x,p.y))+' m n. m. · '+lat.toFixed(5)+'° N, '+lon.toFixed(5)+'° E')
  action('Přiblížit',()=>{close();M.fly(p.x,p.y,Math.min(22,Math.max(M.z*1.3,p.z*1.27)),p.up||0);M.pin=p;clicked=p},'plus')
  action('Sdílet',share,'share')
  if(pin)M.pin=p
 }
 function go(p,show=false){
  if(!p)return
  done();close()
  const z=p.id==='namesti'?M.homeZoom():p.z*(M.w<650&&p.kind==='place'?.72:1)
  if(['pekarna','delikas'].includes(p.id))M.turn(2)
  if(['zmrzlina','pivoteka'].includes(p.id))M.turn(0)
  M.fly(p.x,p.y,z,p.up||0)
  if(show)info(p,true)
 }
 function restore(){
  const h=new URLSearchParams(location.hash.slice(1)),p=(h.get('map')||'').split(',').map(Number)
  if(p.length!==4||!p.every(Number.isFinite)||p[0]<49.51||p[0]>49.617||p[1]<16.493||p[1]>16.651)return
  const [x,y]=geo([p[1],p[0]])
  if(h.has('era'))config.future=h.get('era')==='future'
  const project=config.future&&Object.hasOwn(futureById,h.get('projekt'))?futureById[h.get('projekt')]:null
  syncFuture()
  const address=h.get('adresa')
  const target=index.catalog.byId.get(h.get('misto'))||address&&index.addrs.find(a=>[Math.round(a.x*10),Math.round(a.y*10)].join(',')===address)
  close()
  M.turn(p[3]%4)
  if(project){M.fly(project.x,project.y,p[2],project.up,false);futureInfo(project)}else if(target){
   M.fly(target.x,target.y,p[2],target.up||0,false)
   info(target,true)
  }else M.fly(x,y,p[2],0,false)
 }
 addEventListener('hashchange',restore)
 restore()
 function search(){
  close();finder.classList.add('open');results.hidden=false;query.setAttribute('aria-expanded','true')
  results.replaceChildren();selected=-1;query.removeAttribute('aria-activedescendant');found=index.search(query.value)
  if(!found.length)element('p',results,'Žádná shoda. Zkus název provozovny, ulice nebo číslo domu.')
  for(let [i,p] of found.entries()){
   const b=element('button',results);b.type='button';b.setAttribute('role','option');b.id='opt'+i
   b.innerHTML=icon('pin')
   const text=element('span',b,p.name)
   element('small',text,p.sub)
   b.onclick=()=>navigate(()=>go(p,true))
  }
  results.scrollTop=0
 }
 query.onfocus=query.oninput=search
 $('searchbar').onsubmit=e=>{e.preventDefault();if(found.length)navigate(()=>go(found[Math.max(0,selected)],true))}
 $('clear').onclick=done
 query.onkeydown=e=>{
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&found.length){
   e.preventDefault();selected=selected<0?(e.key==='ArrowDown'?0:found.length-1):(selected+(e.key==='ArrowDown'?1:-1)+found.length)%found.length
   for(let [i,b] of [...results.children].entries())b.setAttribute('aria-selected',i===selected)
   query.setAttribute('aria-activedescendant','opt'+selected);$('opt'+selected).scrollIntoView({block:'nearest'})
  }
 }
 document.addEventListener('pointerdown',e=>{if(!finder.contains(e.target)&&!results.hidden)done()})
 M.onBeforeMove=()=>{block=!!type;futureLayer.hidden=true;close();done()}
 M.onMove=()=>{stopFollow();if(type==='place')close();M.pin=null;clicked=null}
 M.onTap=(x,y)=>{
  if(block||M.waiting){block=false;return}
  if(M.z>1){
   let best=0,dist=Math.max(9,1.35*M.z)
   for(const [kind,sx,sy,,n] of M.data.props){
    if(kind!=='bus_stop'||!n)continue
    const [u,v]=M.screen(sx,sy,3.15),bottom=M.screen(sx,sy)[1]
    const d=Math.hypot(x-u,y-clamp(y,v,bottom))
    if(d<dist){best=n;dist=d}
   }
   if(best){showStand(best);return}
  }
  const vehicle=M.vehicleAt(x,y);if(vehicle){vehicleInfo(vehicle);return}
  if(M.scatter?.(x,y))return
  for(const [X,Y,msg] of [[-20,-6,'Nesahej mi na mrkev!'],[-39,4,'Je mi teplo. Vypni sluníčko!'],[24,-3,'Tady hlídám kašnu až do oblevy.']]){
   const [u,v]=M.screen(X,Y,1.36)
   if(M.z>3&&Math.hypot(x-u,y-v)<Math.max(11,M.z*1.2)){toast(msg);M.celebrate(x,y);return}
  }
  const [u,v]=M.screen(...tree)
  if(M.z>2&&Math.abs(u-x)<M.z*4.9&&y<v+2&&y>v-M.z*21){M.blizzard();M.celebrate(x,y);info(byId.namesti);return}
  const [X,Y]=M.world(x,y)
  const hit=M.hit(x,y)
  const project=config.future&&futureHit(hit)
  if(project){futureInfo(project);return}
  let p=index.lookup(hit,X,Y,M.z)
  if(!p&&X>-63&&X<43&&Y>-18&&Y<17)p=byId.namesti
  if(p)info(p,true)
 }
 const shortcuts=[...document.querySelectorAll('[data-place]')]
 M.onDraw=()=>{
  drawFutureMarkers()

  let [x,y]=M.world()
  for(let e of shortcuts){
   const p=byId[e.dataset.place]
   e.setAttribute('aria-current',Math.hypot(p.x-x,p.y-y)<(p.id==='prehrada'?600:85))
  }
 }
 for(let e of shortcuts)e.onclick=()=>go(byId[e.dataset.place])
 $('brand').onclick=()=>{M.turn(0);go(byId.namesti)}
 $('zoomIn').onclick=()=>M.zoom(1.4)
 $('zoomOut').onclick=()=>M.zoom(1/1.4)
 bindMyLocation(M,{button:$('myLocation'),marker:$('myLocationMarker'),label:$('myLocationLabel'),notify:toast,close,onCameraStart:()=>stopFollow()})
 $('settings').onclick=()=>type==='settings'?close():settings()
 futureToggle.onclick=()=>{setFuture(!config.future);toast(config.future?'Vize Letovic':'Současnost 2026')}
 projectsToggle.onclick=()=>type==='future'?close():futureList()
 $('about').onclick=()=>type==='about'?close():about()
 $('support').onclick=()=>type==='support'?close():navigate(support)
 osmBadge.onclick=()=>type==='osm'?close():osmInfo()
 gpsBadge.onclick=$('transit').onclick=()=>['connections','transit'].includes(type)?close():connections()
 $('share').onclick=share
 let movie=null
 const root=document.documentElement,world=$('world')
 const fullscreenElement=()=>document.fullscreenElement||document.webkitFullscreenElement
 function exitMovie(){
  if(!movie)return
  const prior=movie;movie=null
  world.classList.remove('live-tour')
  Object.assign(config,prior.options);M.cinematicPose(prior.origin,true);M.update()
  if(!prior.wasFull&&fullscreenElement()){
   const exit=document.exitFullscreen||document.webkitExitFullscreen
   try{Promise.resolve(exit?.call(document)).catch(()=>{})}catch{}
  }
  fullLabel()
 }
 async function startMovie(){
  if(movie)return
  stopFollow();M.pauseMyLocation?.();close();done();M.cancelFlight()
  const prior=movie={origin:M.cameraPose(),elapsed:0,wasFull:!!fullscreenElement(),
   options:{motion:config.motion,labels:config.labels,districts:config.districts}}
  config.motion=true;config.labels=false;config.districts=false
  world.classList.add('live-tour');M.update()
  if(!prior.wasFull)try{
   const enter=root.requestFullscreen||root.webkitRequestFullscreen
   if(enter)await enter.call(root)
   if(movie!==prior&&fullscreenElement()){
    const exit=document.exitFullscreen||document.webkitExitFullscreen
    await exit?.call(document)
   }
  }catch{}
 }
 const movieEffect=M.effect
 M.effect=(time,dt,changed,now)=>{
  movieEffect(time,dt,changed,now)
  if(!movie||M.waiting)return
  // Advance only after a covered frame; avoid accumulating unrendered poses.
  movie.elapsed+=Math.min(.12,Math.max(0,dt||0))
  M.cinematicPose(tourPose(movie.elapsed,movie.origin))
 }
 $('liveTour').onclick=startMovie
 const endOnInput=e=>{if(movie){e.preventDefault();e.stopImmediatePropagation();exitMovie()}}
 world.addEventListener('pointerdown',endOnInput,true)
 world.addEventListener('click',endOnInput,true)
 function movieFullscreen(){
  if(movie&&!fullscreenElement())exitMovie()
 }
 document.addEventListener('fullscreenchange',movieFullscreen)
 document.addEventListener('webkitfullscreenchange',movieFullscreen)
 function fullLabel(){
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement||$('world').classList.contains('clean'))
  const label=active?'Ukončit celou obrazovku':'Celá obrazovka'
  $('full').title=label;$('full').setAttribute('aria-label',label)
 }
 document.addEventListener('fullscreenchange',fullLabel)
 document.addEventListener('webkitfullscreenchange',fullLabel)
 $('full').onclick=async()=>{
  close()
  if($('world').classList.contains('clean')){
   $('world').classList.remove('clean');fullLabel();return
  }
  const root=document.documentElement
  try{
   if(document.fullscreenElement)return await document.exitFullscreen()
   if(document.webkitFullscreenElement)return document.webkitExitFullscreen()
   if(document.fullscreenEnabled&&root.requestFullscreen)return await root.requestFullscreen()
   if(document.webkitFullscreenEnabled&&root.webkitRequestFullscreen)return root.webkitRequestFullscreen()
  }catch{}
  const only=$('world').classList.toggle('clean');fullLabel()
  if(only)toast('Ovládání obnovíš stejným tlačítkem.')
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(movie){exitMovie();return}if(follow.active){stopFollow();return}if(panelHistory.length&&!panel.hidden){backPanel();return}done();close();$('world').classList.remove('clean');fullLabel();return}
  if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return
  const move={ArrowRight:[72,0],ArrowLeft:[-72,0],ArrowUp:[0,-72],ArrowDown:[0,72]}[e.key]
  if(move){e.preventDefault();M.move(...move)}
  if(e.key==='Home')go(byId.namesti)
  if(e.key==='+'||e.key==='=')M.zoom(1.33)
  if(e.key==='-')M.zoom(.75)
  if(e.key==='/'){e.preventDefault();query.focus()}
 })
 mode()
}

try{
 const raw=await load(()=>$('progress').value++)
 const M=createMap(raw,config,()=>{$('progress').value=7;$('loading').hidden=true},fail)
 bind(M)
}catch(e){fail(e)}
