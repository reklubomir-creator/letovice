import {stands,number as standNumber} from './square-stops.js'
import {aircraftPanel} from './air.js'
import {calendar,windows} from './advent.js'
import {hm,findLiveRun} from './traffic.js'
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
 installStreetView(M)
 animate(M)
 const index=makeSearch(M.data,M.index),panel=$('panel'),query=$('query'),results=$('results'),finder=$('finder')
 let type='',timer,section=null,selected=-1,found=[],clicked=null,block=false,connectionBody=null,connectionKey=''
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
 function vehicleInfo(v){
  const company=v.train?'České dráhy':['271','272'].includes(v.line)&&['101','102'].includes(v.num)?'DOPAZ':/^2(54|55|7[1-7])$/.test(v.line)?'ČSAD Tišnov':'IDS JMK'
  open('transit',v.empty?'Přejezd mimo linku':v.line+' → '+v.dest,(v.train?'Vlak ':'Autobus ')+v.line+' / '+v.num+' · '+company)
  if(v.empty)para('Ilustrační přejezd před spojem nebo po dojezdu na konečnou.')
  else if(v.t>v.end&&v.trip[9])para('Konečná · '+M.stopNames[v.trip[7].at(-1)[0]]+' · příjezd '+hm(v.end))
  else if(v.next)para((v.t>=v.next[1]?'Stojí ve stanici · ':'Další zastávka · ')+M.stopNames[v.next[0]]+' · '+hm(v.next[1]))
  else para('Pokračuje za hranici zobrazené oblasti.')
  small('Odhad podle jízdního řádu IDS JMK. Zpoždění a skutečné nasazení vozů nejsou k dispozici.')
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
  const keyOf=v=>[v.serviceDay,v.line,v.num,v.start,v.dest].join('|')
  const key=JSON.stringify([live.map(keyOf),soon.map(keyOf)])
  if(!force&&key===connectionKey)return
  connectionKey=key
  body.replaceChildren()
  element('small',body,'Aktuální spoje · '+live.length)
  if(!live.length)element('p',body,'Právě tu není žádný naplánovaný spoj.')
  for(const v of live){
   const b=element('button',body,null,'row transit-row')
   b.type='button'
   const text=element('span',b,(v.train?'Vlak ':'Bus ')+v.line+' → '+v.dest)
   element('small',text,'Spoj '+v.num)
   const marker=element('i',b);marker.innerHTML=icon('pin');marker.setAttribute('aria-hidden','true')
   b.title='Najít konkrétní spoj na mapě'
   b.onclick=()=>focusRun(v)
  }
  if(soon.length)element('small',body,'Nejbližší plánované spoje · zatím mimo oblast')
  for(const v of soon)element('p',body,hm(v.start)+' · '+v.line+' → '+v.dest)
  element('small',body,'Jízdní řády od 11. 12. 2026 do 30. 4. 2027. Polohy jsou vypočítané bez GPS. Přejezdy na okraj mapy mimo jízdní řád jsou ilustrační.')
 }
 function connections(){
  open('connections','Vlaky a autobusy','IDS JMK · podle jízdního řádu')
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
  else if(!rows.length)element('p',body,'V příštích 24 hodinách tu není uveden odjezd.')
  else for(const row of rows){
   const item=element('p',body)
   element('strong',item,(row.tomorrow?'Zítra ':'')+hm(row.time)+' · '+row.line)
   item.append(' → '+row.dest)
  }
 }
 function showStand(n){
  open('stand','Stanoviště '+standNumber(n),'Letovice, náměstí')
  board={n,body:element('div',panel,null,'connection-list')}
  updateStand()
  element('small',panel,'Plánované odjezdy bez živého zpoždění. Stanoviště podle schématu IDS JMK.')
  const link=element('a',panel,'Schéma zastávek IDS JMK','row')
  link.href='https://content.idsjmk.cz/mapa/Uzel-Letovicenamesti.pdf'
  link.target='_blank';link.rel='noopener'
 }
 setInterval(updateStand,15000)
 setInterval(refreshConnections,5000)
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
   for(const [n,sx,sy] of stands){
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

function installStreetView(M){
 const button=document.createElement('button');button.textContent='3D';button.title='Pohled chodce nebo řidiče';button.setAttribute('aria-label',button.title);
 document.querySelector('#tools .glass').append(button);
 const root=document.createElement('section');root.hidden=true;root.style.cssText='position:fixed;inset:0;z-index:10000;background:#152337;color:white;overflow:hidden';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated';root.append(cv);
 const bar=document.createElement('div');bar.style.cssText='position:absolute;top:12px;left:12px;right:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center';root.append(bar);
 const make=(name,fn)=>{const b=document.createElement('button');b.textContent=name;b.style.cssText='padding:10px 14px;background:#20354e;color:white;border:1px solid #c2d3e2;border-radius:8px;font:inherit;touch-action:none';b.onclick=fn;bar.append(b);return b};
 const info=document.createElement('div');info.style.cssText='position:absolute;bottom:90px;left:12px;right:12px;text-align:center;text-shadow:0 1px 3px black;pointer-events:none';root.append(info);
 const pad=document.createElement('div');pad.style.cssText='position:absolute;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:8px';root.append(pad);
 document.body.append(root);
 const ctx=cv.getContext('2d'),keys=new Set();let mode='walk',x=0,y=0,yaw=0,last=0,frame=0,drag=null,active=false;
 const roads=M.data.lines.filter(l=>['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service'].includes(l.k));
 const walks=M.data.lines.filter(l=>['footway','path','pedestrian','cycleway','living_street'].includes(l.k));
 function nearest(px,py,list){let best=null,d=Infinity;for(const l of list){if(px<l.b[0]-d||px>l.b[2]+d||py<l.b[1]-d||py>l.b[3]+d)continue;for(let i=1;i<l.pts.length;i++){const a=l.pts[i-1],b=l.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy;if(!q)continue;const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/q)),u=a[0]+t*dx,v=a[1]+t*dy,e=Math.hypot(px-u,py-v);if(e<d){d=e;best={x:u,y:v,d,angle:Math.atan2(dx,dy),l}}}}return best}
 function setMode(m,reset=false){mode=m;walkButton.setAttribute('aria-pressed',String(m==='walk'));driveButton.setAttribute('aria-pressed',String(m==='drive'));if(reset){const p=M.world();x=p[0];y=p[1]}const n=nearest(x,y,m==='drive'?roads:walks);if(n&&(m==='drive'||n.d<80)){x=n.x;y=n.y;yaw=n.angle}info.textContent=(m==='walk'?'Chůze':'Jízda')+' · WASD / šipky · tažením rozhlížení · Esc návrat'}
 const walkButton=make('Chodec',()=>setMode('walk')),driveButton=make('Řidič',()=>setMode('drive'));
 function close(){active=false;root.hidden=true;keys.clear();cancelAnimationFrame(frame);M.fly(x,y,Math.max(5,M.z),0,false);M.update()}
 make('Zpět na mapu',close);
 for(const [key,label] of [['a','◀'],['w','▲'],['s','▼'],['d','▶']]){const b=document.createElement('button');b.textContent=label;b.style.cssText='width:52px;height:52px;background:#20354ecc;color:white;border:1px solid #c2d3e2;border-radius:8px;touch-action:none;font-size:22px';pad.append(b);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(key)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(key)}
 function key(e,down){if(!active)return;const k=e.key.toLowerCase();if(k==='escape'&&down){e.preventDefault();e.stopImmediatePropagation();close();return}if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(down)keys.add(k);else keys.delete(k)}
 window.addEventListener('keydown',e=>key(e,true),true);window.addEventListener('keyup',e=>key(e,false),true);window.addEventListener('blur',()=>keys.clear());
 cv.onpointerdown=e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.005;drag=e.clientX}};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>drag=null;
 function render(now){if(!active)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;
 const turn=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);yaw+=turn*dt*(mode==='drive'?1.1:1.9);
 const move=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);
 if(move){const step=move*dt*(mode==='drive'?9:2),nx=x+Math.sin(yaw)*step,ny=y+Math.cos(yaw)*step;if(mode==='drive'){const n=nearest(nx,ny,roads);if(n&&n.d<Math.max(1.5,n.l.w/2)){x=nx;y=ny}}else if(!M.data.buildings.some(b=>nx>=b.b[0]&&nx<=b.b[2]&&ny>=b.b[1]&&ny<=b.b[3]&&streetInside([nx,ny],b.rings[0]))){x=nx;y=ny}}
 const w=Math.min(1000,Math.max(320,Math.round(cv.clientWidth*.8))),h=Math.max(220,Math.round(w*cv.clientHeight/Math.max(1,cv.clientWidth)));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const f=w*.74,hy=h*.44,eye=M.height(x,y)+(mode==='drive'?1.35:1.7),sn=Math.sin(yaw),cs=Math.cos(yaw),night=M.t>.65;
 ctx.fillStyle=night?'#263651':'#a9c5df';ctx.fillRect(0,0,w,hy);ctx.fillStyle=night?'#8191a6':'#e5e9ef';ctx.fillRect(0,hy,w,h-hy);
 const faces=[];function transform(p){let dx=p[0]-x,dy=p[1]-y;return [dx*cs-dy*sn,p[2]-eye,dx*sn+dy*cs]}
 function face(ps,color){const vs=ps.map(transform),out=[];for(let i=0;i<vs.length;i++){const a=vs[i],b=vs[(i+1)%vs.length];if(a[2]>=.45)out.push(a);if((a[2]>=.45)!==(b[2]>=.45)){const t=(.45-a[2])/(b[2]-a[2]);out.push(a.map((v,j)=>v+(b[j]-v)*t))}}if(out.length<3)return;faces.push({d:out.reduce((s,p)=>s+p[2],0)/out.length,color,ps:out.map(p=>[w/2+p[0]*f/p[2],hy-p[1]*f/p[2]])})}
 const nearby=b=>b[0]<x+150&&b[2]>x-150&&b[1]<y+150&&b[3]>y-150;
 for(const l of roads){if(!nearby(l.b))continue;for(let i=1;i<l.pts.length;i++){const a=l.pts[i-1],b=l.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(!len)continue;const k=l.w/2,nx=-dy/len*k,ny=dx/len*k;const p=(q,s)=>[q[0]+nx*s,q[1]+ny*s,M.height(...q)+.03];face([p(a,1),p(b,1),p(b,-1),p(a,-1)],night?'#424e61':'#737c85')}}
 for(const b of M.data.buildings){if(!nearby(b.b))continue;const ring=b.rings[0],base=M.height(b.x,b.y),H=(b.l||2)*3.2+.7;for(let i=0;i<ring.length;i++){const a=ring[i],q=ring[(i+1)%ring.length];face([[...a,base],[...q,base],[...q,base+H],[...a,base+H]],night?(i%2?'#736c6c':'#958781'):(i%2?'#c5ad96':'#e2c6aa'));const len=Math.hypot(q[0]-a[0],q[1]-a[1]),n=Math.min(14,Math.floor(len/3));for(let j=0;j<n;j++){const t=(j+.5)/n,u=a[0]+(q[0]-a[0])*t,v=a[1]+(q[1]-a[1])*t,dx=(q[0]-a[0])/len*.45,dy=(q[1]-a[1])/len*.45;for(let z=1.2;z<H-1;z+=3.2)face([[u-dx,v-dy,base+z],[u+dx,v+dy,base+z],[u+dx,v+dy,base+z+1.1],[u-dx,v-dy,base+z+1.1]],night?'#e1ba76':'#526b80')}}face(ring.map(p=>[...p,base+H]),night?'#a1aabc':'#f1f3f5')}
 faces.sort((a,b)=>b.d-a.d);for(const q of faces){ctx.beginPath();q.ps.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=q.color;ctx.fill()}
 if(mode==='drive'){ctx.fillStyle='#182331';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h*.88);ctx.lineTo(w*.18,h*.79);ctx.lineTo(w*.82,h*.79);ctx.lineTo(w,h*.88);ctx.lineTo(w,h);ctx.fill();ctx.strokeStyle='#3d4856';ctx.lineWidth=12;ctx.beginPath();ctx.arc(w*.28,h*.99,h*.12,Math.PI,2*Math.PI);ctx.stroke()}
 frame=requestAnimationFrame(render)}
 button.onclick=()=>{if(active)return;root.hidden=false;active=true;setMode('walk',true);last=performance.now();frame=requestAnimationFrame(render)};
}
function streetInside(p,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}

try{
 const raw=await load(()=>$('progress').value++)
 const M=createMap(raw,config,()=>{$('progress').value=7;$('loading').hidden=true},fail)
 bind(M)
}catch(e){fail(e)}
