import {stands,terminalStands,number as standNumber} from './square-stops.js'
import {aircraftPanel} from './air.js'
import {calendar,windows} from './advent.js'
import {hm,findLiveRun} from './traffic.js'
import {gpsSummary,freshGps} from './kordis.js'
import {load,createMap} from './map.js'
import {pixel,icon} from './icons.js'
import {futureProjects,futureById,futureHit} from './future.js'
const $=id=>document.getElementById(id)
for(let e of document.querySelectorAll('[data-px]'))e.innerHTML=pixel(e.dataset.px)
for(let e of document.querySelectorAll('[data-icon]')){e.innerHTML=icon(e.dataset.icon);if(e.title)e.setAttribute('aria-label',e.title)}
const fail=e=>{console.error(e);$('status').textContent='Mapu se nepodařilo načíst. '+e.message;$('loading').hidden=false}
import {makeSearch,places,byId} from './places.js'
import {animate} from './life.js'
import {weather} from './weather.js'
import {tree,wgs,geo,clamp} from './geo.js'
const version='__VERSION__',config={motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,time:'auto',snow:true,labels:true,districts:true,weather:'real',future:false}
const times={auto:'Podle času v Letovicích',den:'Den',vecer:'Soumrak',noc:'Noc'}
try{
 const cfg=JSON.parse(localStorage.getItem('vl.options.1.1')||'{}')
 for(const k in config)if(typeof cfg[k]===typeof config[k])config[k]=cfg[k]
 if(!Object.hasOwn(times,config.time))config.time='auto'
}catch{}
const save=()=>{try{localStorage.setItem('vl.options.1.1',JSON.stringify(config))}catch{}}
function bind(M){
 const gpsBadge=element('button',$('world'),null,'glass')
 gpsBadge.type='button'
 gpsBadge.id='gpsBadge'
 gpsBadge.setAttribute('aria-controls','panel')
 gpsBadge.onclick=connections
 const formatGps=new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',timeStyle:'medium',hourCycle:'h23'})
 const gpsTime=t=>t?formatGps.format(t):'—'
 function updateGpsBadge(){
  const g=gpsSummary(M)
  const label=g.n?'GPS '+g.n+'/'+g.total+' · '+gpsTime(g.last):'Jízdní řád · '+g.n+'/'+g.total+' GPS'
  if(gpsBadge.textContent!==label)gpsBadge.textContent=label
  gpsBadge.dataset.live=g.n?'yes':'no'
  gpsBadge.title=g.state+' · okolí Letovic '+gpsTime(g.last)
  gpsBadge.setAttribute('aria-label','Vlaky a autobusy · '+label+' · '+gpsBadge.title)
  if(type==='transit'&&vehicleSource){
   const current=findLiveRun(M.live,vehicleSource.run)
   const description=current?describeGps(current):'Spoj už není v zobrazené oblasti.'
   if(vehicleSource.text.textContent!==description)vehicleSource.text.textContent=description
  }
  refreshConnections()
 }

 animate(M)
 const index=makeSearch(M.data,M.index),panel=$('panel'),query=$('query'),results=$('results'),finder=$('finder')
 let type='',timer,section=null,selected=-1,found=[],clicked=null,block=false,connectionBody=null,connectionKey=''
 let vehicleSource=null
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
  M.arrived=null
  vehicleSource=null
  type='';panel.hidden=true;panel.replaceChildren();M.pin=null;M.focusVehicle=null;clicked=null;connectionBody=null;connectionKey='';M.update()
  for(let id of ['sky','settings','air','transit','projectsToggle'])$(id).setAttribute('aria-expanded','false')
  $('transit').title='Zobrazit jízdní řády a aktuální spoje'
  $('transit').setAttribute('aria-label',$('transit').title)
 }
 function open(kind,title,sub){
  close();done();section=null;type=kind;panel.hidden=false;panel.className=kind==='place'?'glass place':'glass'
  let x=element('button',panel,null,'close');x.innerHTML=icon('close');x.setAttribute('aria-label','Zavřít');x.onclick=close
  if(sub)element('span',panel,sub,'meta')
  element('h2',panel,title)
  panel.scrollTop=0
  if(kind==='sky')$('sky').setAttribute('aria-expanded','true')
  if(kind==='future')projectsToggle.setAttribute('aria-expanded','true')
  if(['settings','light'].includes(kind))$('settings').setAttribute('aria-expanded','true')
  if(['connections','transit'].includes(kind)){
   $('transit').setAttribute('aria-expanded','true')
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
  action('Všechny projekty',futureList)
  action('Sdílet',share,'share');M.update()
 }
 function futureList(){
  if(!config.future)setFuture(true)
  open('future','Letovice budoucnosti','Studie, připravované stavby a záměry')
  para('Nejde o předpověď konkrétního roku. Modelované objekty jsou orientační, ostatní projekty mají informační značku.')
  for(const p of futureProjects){const b=element('button',panel,p.name,'row');element('small',b,p.sub);b.onclick=()=>{M.fly(p.x,p.y,p.z,p.up);futureInfo(p)}}
  action('Zpět do současnosti',()=>{setFuture(false);toast('Současnost 2026')},null,true)
 }
 function mode(){
  syncFuture()
  M.refreshWeather?.()
  save();M.update()
 }
 function toggle(k){config[k]=!config[k];mode()}
 function light(){
  open('light','Denní doba','Osvětlení města')
  for(const [k,v] of Object.entries(times)){
   let b=element('button',panel,v,'row')
   b.setAttribute('aria-current',k===config.time)
   if(k===config.time)b.append(' ✓')
   b.onclick=()=>{config.time=k;M.light();mode();settings();toast(v)}
  }
 }
 const days=calendar(windows,index.addrs)
 function showCalendar(){
  open('advent','Adventní okna','Prosinec v Letovicích')
  const grid=element('div',panel,null,'days')
  for(let day=1;day<=24;day++){
   const item=days.get(day),b=element('button',grid,String(day))
   b.disabled=!item;b.setAttribute('aria-label',day+'. prosince')
   b.onclick=()=>{
    close()
    const {house:p,photo,alt}=item
    M.fly(p.x,p.y,14,4)
    M.arrived=()=>{
     open('place',day+'. prosince',p.name)
     M.pin=clicked=p
     const img=element('img',panel,null,'window-photo')
     img.alt=alt;img.onerror=()=>{img.remove();para('Fotografii se nepodařilo načíst.')}
     img.src='./okna/'+photo
     action('Zpět na kalendář',showCalendar)
     M.update()
    }
   }
  }
 }
 if(days.size){
  const b=element('button',document.getElementById('shortcuts'),'Adventní okna')
  b.onclick=showCalendar
 }
 function describeGps(v){
  const fix=v.gpsFix
  if(!freshGps(fix?.stamp))return 'Simulace podle jízdního řádu IDS JMK. Pro tento spoj chybí aktuální poloha.'
  const delay=fix.delay==null?'':fix.delay===0?' · včas':fix.delay>0?' · zpoždění '+fix.delay+' min':' · náskok '+(-fix.delay)+' min'
  return 'GPS IDS JMK · '+gpsTime(fix.stamp)+delay+'. Poloha je promítnutá na trasu.'
 }
 function vehicleInfo(v){
  const company=v.train?'České dráhy':['271','272'].includes(v.line)&&['101','102'].includes(v.num)?'DOPAZ':/^2(54|55|7[1-7])$/.test(v.line)?'ČSAD Tišnov':'IDS JMK'
  open('transit',v.empty?'Přejezd mimo linku':v.line+' → '+v.dest,(v.train?'Vlak ':'Autobus ')+v.line+' / '+v.num+' · '+company)
  if(v.empty)para('Ilustrační přejezd před spojem nebo po dojezdu na konečnou.')
  else if(v.t>v.end&&v.trip[9])para('Konečná · '+M.stopNames[v.trip[7].at(-1)[0]]+' · příjezd '+hm(v.end))
  else if(v.next)para((v.t>=v.next[1]?'Stojí ve stanici · ':'Další zastávka · ')+M.stopNames[v.next[0]]+' · '+hm(v.next[1]))
  else para('Pokračuje za hranici zobrazené oblasti.')
  vehicleSource={run:v,text:small(describeGps(v))}
  action('Zobrazit na mapě',()=>focusRun(v),'pin',true)
  action('Další spoje',connections,'bus')
 }
 function focusRun(reference){
  const v=findLiveRun(M.live,reference)
  if(!v){toast('Tento spoj už není v zobrazené oblasti.');refreshConnections(true);return}
  close()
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
  const soon=M.upcoming().slice(0,5)
  const keyOf=v=>[v.serviceDay,v.line,v.num,v.start,v.dest,v.gpsFix?.stamp].join('|')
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
  for(const v of live){
   const b=element('button',body,null,'row transit-row')
   b.type='button'
   const text=element('span',b,(v.train?'Vlak ':'Bus ')+v.line+' → '+v.dest)
   element('small',text,'Spoj '+v.num+(freshGps(v.gpsFix?.stamp)?' · GPS '+gpsTime(v.gpsFix.stamp):' · simulace'))
   const marker=element('i',b);marker.innerHTML=icon('pin');marker.setAttribute('aria-hidden','true')
   b.title='Najít konkrétní spoj na mapě'
   b.onclick=()=>focusRun(v)
  }
  if(soon.length)element('small',body,'Nejbližší plánované spoje · zatím mimo oblast')
  for(const v of soon)element('p',body,hm(v.start)+' · '+v.line+' → '+v.dest)
  element('small',body,'GPS upravuje pohyb po trase. Mezi hlášeními je poloha odhadnutá. Po 90 sekundách bez nové polohy se spoj řídí jízdním řádem.')
 }
 function connections(){
  open('connections','Vlaky a autobusy','IDS JMK · GPS a jízdní řády')
  connectionBody=element('div',panel,null,'connection-list')
  refreshConnections(true)
 }
 let board=null
 function updateStand(){
  if(type!=='stand'||!board)return
  const {n,body}=board,rows=M.squareDepartures?.(n)
  body.replaceChildren()
  if(rows===undefined)element('p',body,M.noData?'Jízdní řády nejsou dostupné.':'Načítám jízdní řády…')
  else if(rows===null)element('p',body,'Pro dnešek není uložen platný jízdní řád.')
  else if(!rows.length)element('p',body,n===110?'Výstupní stanoviště – bez plánovaných odjezdů.':'V příštích 24 hodinách tu není uveden odjezd.')
  else for(const row of rows){
   const item=element('p',body)
   element('strong',item,(row.tomorrow?'Zítra ':'')+hm(row.time)+' · '+row.line)
   item.append(' → '+row.dest)
  }
 }
 function showStand(n){
  open('stand','Stanoviště '+standNumber(n),n>=100?'Letovice, železniční stanice':'Letovice, náměstí')
  board={n,body:element('div',panel,null,'connection-list')}
  updateStand()
  element('small',panel,'Plánované odjezdy bez živého zpoždění. Stanoviště podle schématu IDS JMK.')
  const link=element('a',panel,'Schéma zastávek IDS JMK','row')
  link.href=n>=100?'https://content.idsjmk.cz/mapa/Uzel-Letovicezelst.pdf':'https://content.idsjmk.cz/mapa/Uzel-Letovicenamesti.pdf'
  link.target='_blank';link.rel='noopener'
 }
 setInterval(updateStand,15000)
 function settings(){
  open('settings','Nastavení mapy')
  if(days.size)element('button',panel,'Adventní okna','row').onclick=showCalendar
  element('button',panel,'Vlaky a autobusy','row').onclick=connections
  element('button',panel,'Letovice budoucnosti · projekty','row').onclick=futureList
  if(config.future)element('button',panel,'Přepnout na současnost 2026','row').onclick=()=>setFuture(false)
  for(let [k,label] of [['labels','Názvy ulic'],['districts','Části města a okolní obce'],['snow','Srážky'],['motion','Pohyb a animace']]){
   const b=element('button',panel,label,'row')
   b.setAttribute('aria-pressed',config[k])
   b.onclick=()=>{toggle(k);b.setAttribute('aria-pressed',config[k])}
  }
  element('button',panel,'Denní doba · '+(config.time==='auto'?'Automaticky':times[config.time]),'row').onclick=light
  element('button',panel,'Otočit mapu o 5°','row').onclick=()=>{M.turn();close()}
  element('button',panel,'O mapě a zdrojích','row').onclick=about
  small('Posouvej myší nebo prstem. Na počítači podrž šipku otáčení nebo použij Shift a kolečko myši. Dvěma prsty mapu přiblížíš i otočíš. Klepnutím na dům zobrazíš jeho adresu, pokud ji známe.')
 }
 function about(){
  open('about','Vánoční Letovice','Verze '+version)
  para('Ulice, domy a vodní toky vycházejí z mapových dat. Tvary střech a vzhled fasád jsou výtvarnou interpretací. Sníh, stromy, výzdoba, tržiště a provoz jsou ilustrativní.')
  para('Poloha vánočního stromu je odhad podle plánu obnovy náměstí. Výšky čerpáme z modelu reliéfu ČÚZK. Mapa neslouží k navigaci.')
  small('Podklady a licence').innerHTML='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© přispěvatelé OpenStreetMap</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a><br>Upravené výřezy DMR 5G a Ortofota ČR © ČÚZK, Zeměměřický úřad · <a href="https://creativecommons.org/licenses/by/4.0/deed.cs" target="_blank" rel="noopener">CC BY 4.0</a><br><br><a href="./sources.html" target="_blank" rel="noopener">Zdroje, úpravy a data ke stažení</a>'
  action('Zpět na mapu',close,null,true)
 }
 function link(){
  const [lon,lat]=wgs(clicked?[clicked.x,clicked.y]:M.world())
  const target=clicked?.kind==='future'?'&projekt='+clicked.id:clicked?.id?'&misto='+clicked.id:clicked?.kind==='address'?'&adresa='+[Math.round(clicked.x*10),Math.round(clicked.y*10)].join(','):''
  return location.origin+location.pathname+'#map='+[lat.toFixed(7),lon.toFixed(7),M.z.toFixed(3),+M.q.toFixed(5)].join(',')+target+'&era='+(config.future?'future':'now')
 }
 async function share(){
  let url=link()
  if(navigator.share){try{await navigator.share({title:'Vánoční Letovice',url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);toast('Odkaz na místo je zkopírovaný.')}
  catch{
   open('link','Odkaz na místo');let i=element('input',panel)
   i.readOnly=true;i.value=url;i.style.width='100%';i.focus();i.select()
   para('Zkopíruj vybraný odkaz.')
  }
 }
 function info(p,pin=false){
  if(!p)return
  open('place',p.name,p.sub)
  clicked=p
  if(p.text)para(p.text)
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
  const target=Object.hasOwn(byId,h.get('misto'))?byId[h.get('misto')]:address&&index.addrs.find(a=>[Math.round(a.x*10),Math.round(a.y*10)].join(',')===address)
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
  results.replaceChildren();selected=-1;found=index.search(query.value)
  if(!found.length)element('p',results,'Žádná shoda. Zkus název ulice nebo číslo domu.')
  for(let [i,p] of found.entries()){
   const b=element('button',results);b.type='button';b.setAttribute('role','option');b.id='opt'+i
   b.innerHTML=icon('pin')
   const text=element('span',b,p.name)
   element('small',text,p.sub)
   b.onclick=()=>go(p,true)
  }
  results.scrollTop=0
 }
 query.onfocus=query.oninput=search
 $('searchbar').onsubmit=e=>{e.preventDefault();go(found[Math.max(0,selected)],true)}
 $('clear').onclick=done
 query.onkeydown=e=>{
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&found.length){
   e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+found.length)%found.length
   for(let [i,b] of [...results.children].entries())b.setAttribute('aria-selected',i===selected)
   query.setAttribute('aria-activedescendant','opt'+selected);$('opt'+selected).scrollIntoView({block:'nearest'})
  }
 }
 document.addEventListener('pointerdown',e=>{if(!finder.contains(e.target)&&!results.hidden)done()})
 M.onBeforeMove=()=>{block=!!type;futureLayer.hidden=true;close();done()}
 M.onMove=()=>{if(type==='place')close();M.pin=null;clicked=null}
 M.onTap=(x,y)=>{
  if(block||M.waiting){block=false;return}
  if(M.z>1){
   let best=0,dist=Math.max(9,1.35*M.z)
   for(const [n,sx,sy] of [...stands,...terminalStands]){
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
 $('compass').onclick=()=>{M.turn();close()}
 $('settings').onclick=()=>type==='settings'?close():settings()
 futureToggle.onclick=()=>{setFuture(!config.future);toast(config.future?'Vize Letovic':'Současnost 2026')}
 projectsToggle.onclick=()=>type==='future'?close():futureList()
 $('about').onclick=()=>type==='about'?close():about()
 $('transit').onclick=()=>['connections','transit'].includes(type)?close():connections()
 $('share').onclick=share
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
  if(e.key==='Escape'){done();close();$('world').classList.remove('clean');fullLabel();return}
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
