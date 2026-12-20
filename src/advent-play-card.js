import {cardClues,cardClueImages,clueSource} from './advent-play-clues.js'

export const cardKey='vl.hraci-karta.2026.v1'
export const cardWidth=1061,cardHeight=1500
// Bounding boxes of the ink borders on page 2 of the organizer's card.
// IDs identify printed positions, not solutions or December dates.
const rectangles=[
 [935,117,982,167],[144,151,192,201],[878,151,926,201],[284,181,332,231],
 [232,223,279,273],[645,240,692,291],[284,247,332,297],[849,247,896,297],
 [375,265,422,315,24],[1006,284,1054,334],[940,308,987,358],[394,328,441,378],
 [49,395,97,445],[809,441,856,491],[225,445,273,496],[927,445,975,496],
 [183,500,231,550],[39,505,86,555],[669,625,717,675],[5,679,53,729],
 [784,753,832,803],[684,802,732,852],[551,1115,598,1165],[756,1209,803,1259]
]
// Token 22 is the template slot ID, not an advent number.
// The supplied Mapy.com point projects to (819, 828) in the source map's artwork.
export const cardMove=Object.freeze({id:'22',previous:[684,802,732,852],next:[797,807,841,849]})
export const cardSpots=rectangles.map(([a,b,c,d,fixed],i)=>{
 const id=String(i+1)
 const [x0,y0,x1,y1]=id===cardMove.id?cardMove.next:[a,b,c,d]
 return {id,x0,y0,x1,y1,fixed}
})
const writable=cardSpots.filter(p=>!p.fixed).map(p=>p.id),editable=new Set(writable)
export const cardNumbers=Array.from({length:23},(_,i)=>i+1)
const firstFieldY=Math.min(...cardSpots.map(p=>p.y0)),lastFieldY=Math.max(...cardSpots.map(p=>p.y1))
export function fitCardMap(width,height){
 const boardWidth=Math.max(1,Math.floor(Math.min(width,(height-2)*cardWidth/(lastFieldY-firstFieldY+32))))
 const factor=boardWidth/cardWidth
 return {boardWidth,scrollTop:Math.max(0,Math.round((firstFieldY+lastFieldY)*.5*factor-height*.5))}
}

// Calendar 2026: Czech local midnight in December is 23:00 UTC the preceding day.
export const cardPickDelay=420
export function cardClueStatus(number,now=Date.now(),clues=cardClues){
 if(!Number.isInteger(number)||number<1||number>24)return 'missing'
 if(now<Date.UTC(2026,11,number-1,23))return 'locked'
 return Object.hasOwn(clues,number)&&typeof clues[number]==='string'&&clues[number].trim()?'ready':'missing'
}
export function cardClueSlots(data,now=Date.now(),clues=cardClues){
 const used=new Set(Object.values(cleanCard(data)))
 return Array.from({length:24},(_,i)=>{
  const number=i+1
  const status=cardClueStatus(number,now,clues)
  return {number,status,recorded:used.has(number),text:status==='ready'?clues[number]:null}
 })
}

export function cleanCard(data){
 const slots={},seen=new Set()
 if(data&&typeof data==='object'&&!Array.isArray(data))for(const id of writable){
  if(!Object.hasOwn(data,id))continue
  const n=data[id]
  if(Number.isInteger(n)&&n>=1&&n<=23&&!seen.has(n)){slots[id]=n;seen.add(n)}
 }
 return slots
}
export function changeCard(data,id,number){
 const state=cleanCard(data)
 if(!editable.has(id))return state
 if(number===null){delete state[id];return state}
 if(!Number.isInteger(number)||number<1||number>23)return state
 if(Object.entries(state).some(([p,n])=>p!==id&&n===number))return state
 return {...state,[id]:number}
}
export function cardStore(getStorage=()=>globalThis.localStorage){
 let slots={},storage=null,available=true
 try{
  storage=getStorage()
  let raw=storage.getItem(cardKey)
  if(raw)try{slots=cleanCard(JSON.parse(raw))}catch{} // Invalid values do not hide the card.
 }catch{available=false}
 return {
  get state(){return {...slots}},get available(){return available},
  update(id,number){slots=changeCard(slots,id,number);write()},
  clear(){slots={};try{storage.removeItem(cardKey);available=true}catch{available=false}}
 }
 function write(){
  try{storage.setItem(cardKey,JSON.stringify(slots));available=true}catch{available=false}
 }
}

export function mountAdventPlayCard(parent,mapURL){
 const d=parent.ownerDocument,state=cardStore()
 const el=(tag,host,text,css)=>{
  const e=d.createElement(tag)
  if(text)e.textContent=text
  if(css)e.className=css
  host.append(e);return e
 }
 const button=(host,text,fn,css)=>{
  const e=el('button',host,text,css);e.type='button';e.addEventListener('click',fn);return e
 }
 const shell=el('div',parent,'','play-card-shell')
 el('p',shell,'Klepni na čtvereček v mapě a vyber číslo, které jsi tam našel. Číslo 24 na náměstí je předtištěné.','play-card-guide')
 const progress=el('div',shell,'','play-card-progress')
 const count=el('strong',progress,'','play-card-count');count.setAttribute('role','status')
 const hintButton=button(progress,'Nápovědy',showHints,'btn')
 const controls=el('div',shell,'','play-card-controls')
 const zoomOut=button(controls,'−',()=>scale(-1),'btn');zoomOut.setAttribute('aria-label','Zmenšit mapu')
 const zoomIn=button(controls,'+',()=>scale(1),'btn');zoomIn.setAttribute('aria-label','Zvětšit mapu')
 const fit=button(controls,'Všechna',()=>setZoom(0),'btn');fit.setAttribute('aria-label','Všechna pole')
 const reset=button(controls,'Vynulovat',confirmReset,'btn play-card-reset')
 const view=el('div',shell,'','play-map-view');view.setAttribute('role','region');view.setAttribute('aria-label','Posuvná hrací mapa');view.tabIndex=0
 const board=el('div',view,'','play-map-board')
 board.style.aspectRatio=cardWidth+' / '+cardHeight
 const img=el('img',board);img.width=cardWidth;img.height=cardHeight;img.alt='Původní hrací mapa Letovic s políčky pro adventní okénka.';img.draggable=false
 const problem=el('small',shell,'Mapku se nepodařilo načíst. Načti stránku znovu.','play-card-error');problem.hidden=true
 img.addEventListener('error',()=>{problem.hidden=false;view.hidden=true})
 img.src=mapURL
 // Repair only the baked-in old square. Position it in map pixels so it tracks every zoom.
 const patch=el('img',board,'','play-map-correction')
 patch.alt='';patch.draggable=false
 const artworkURL=new URL(mapURL,d.baseURI),patchURL=new URL('./hraci-karta-jiraskova.svg',artworkURL)
 patchURL.search=artworkURL.search;patch.src=patchURL.href
 patch.style.left=(682/cardWidth*100)+'%';patch.style.top=(800/cardHeight*100)+'%'
 patch.style.width=(52/cardWidth*100)+'%';patch.style.height=(54/cardHeight*100)+'%'
 const info=el('small',shell,'','play-card-save')
 const rules=el('details',shell,'','play-card-rules')
 el('summary',rules,'Pravidla hry')
 el('small',rules,'Okénka svítí od 16:00 do 20:00. Od 20. prosince mají svítit všechna. Na Štědrý den je na náměstí mezi 12:00 a 13:00 připravená drobná odměna pro děti s vyplněnou kartou.')
 el('small',shell,'Podklad: původní hrací karta Letovického adventního kalendáře.','play-card-credit')

 const modal=el('dialog',shell,'','play-card-dialog')
 const title=el('h3',modal);title.id='play-card-dialog-title';modal.setAttribute('aria-labelledby',title.id)
 let field=null,from=null,zoom=0,pending=null,pickTimer=0
 const zoomWidths=[0,100,155,220,290]
 function sizeView(){
  const top=view.getBoundingClientRect().top+parent.scrollTop
  const bottom=Math.min(parent.getBoundingClientRect().bottom,d.documentElement.clientHeight)
  const height=Math.max(60,Math.floor(bottom-top-12))
  if(view.style.height!==height+'px')view.style.height=height+'px'
 }
 function overview(){
  const {boardWidth,scrollTop}=fitCardMap(view.clientWidth,view.clientHeight)
  board.style.width=boardWidth+'px'
  view.scrollLeft=0;view.scrollTop=scrollTop
 }
 function scale(delta){setZoom(zoom+delta)}
 function setZoom(level){
  cancelPick()
  const before=board.getBoundingClientRect(),frame=view.getBoundingClientRect()
  const focusX=(frame.left+view.clientWidth/2-before.left)/before.width
  const focusY=(frame.top+view.clientHeight/2-before.top)/before.width
  zoom=Math.max(0,Math.min(zoomWidths.length-1,level))
  view.dataset.zoom=String(zoom)
  zoomOut.disabled=fit.disabled=!zoom
  zoomIn.disabled=zoom===zoomWidths.length-1
  if(!zoom){overview();return}
  board.style.width=zoomWidths[zoom]+'%'
  view.scrollLeft=board.offsetLeft+focusX*board.offsetWidth-view.clientWidth/2
  view.scrollTop=focusY*board.offsetWidth-view.clientHeight/2
 }
 function resize(){
  sizeView()
  if(!zoom)overview()
 }
 sizeView();setZoom(0)
 const cardResize=new ResizeObserver(resize)
 cardResize.observe(parent);cardResize.observe(controls)
 const unmount=new MutationObserver(()=>{
  if(!shell.isConnected){cancelPick();cardResize.disconnect();unmount.disconnect()}
 })
 unmount.observe(parent,{childList:true})
 img.addEventListener('load',()=>{if(!zoom)overview()},{once:true})
 const pins=new Map()
 for(const spot of cardSpots){
  if(spot.fixed)continue // 24 stays in the source image, never an editable marker.
  const pin=button(board,'',()=>previewPick(spot,pin),'play-map-spot');pin.dataset.spot=spot.id
  if(spot.id===cardMove.id)pin.dataset.moved='true'
  pin.style.left=(spot.x0/cardWidth*100)+'%';pin.style.top=(spot.y0/cardHeight*100)+'%'
  pin.style.width=((spot.x1-spot.x0)/cardWidth*100)+'%';pin.style.height=((spot.y1-spot.y0)/cardHeight*100)+'%'
  const number=el('span',pin,'','play-map-number');number.setAttribute('aria-hidden','true')
  pins.set(spot.id,{pin,number})
 }
 function reflect(){
  const marks=state.state;numbersUsed=Object.keys(marks).length
  count.textContent='Vyplněno '+numbersUsed+' z 23'
  info.textContent=state.available?'Ukládá se jen v tomto prohlížeči.':'Prohlížeč ukládání nepovolil. Po zavření stránky se změny ztratí.'
  reset.disabled=!numbersUsed
  for(const [id,{pin,number}] of pins){
   const n=marks[id];number.textContent=n??''
   number.classList.toggle('compact',n>=10)
   pin.classList.toggle('filled',!!n)
   pin.setAttribute('aria-label','Políčko v mapě '+id+': '+(n?'okénko '+n:'nevyplněné'))
  }
 }
 let numbersUsed=0
 reflect()
 modal.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()})
 modal.addEventListener('close',()=>{if(from?.isConnected)from.focus({preventScroll:true});from=null;field=null})
 function begin(label,trigger){
  cancelPick();from=trigger;modal.replaceChildren(title);title.textContent=label
 }
 function showHints(){
  begin('Nápovědy k okénkům',hintButton)
  el('p',modal,'Nápovědy se odemykají v den okénka o půlnoci českého času. Fajfka označuje zapsané číslo. Jeho nápovědu můžeš otevřít znovu.')
  const grid=el('div',modal,'','play-card-choices play-clue-grid')
  const result=el('div',modal,'','play-card-clue');result.setAttribute('aria-live','polite');result.setAttribute('aria-atomic','true')
  const selectedTitle=el('strong',result)
  const verse=el('p',result,'','play-card-verse')
  const artwork=el('a',result,'','play-card-artwork')
  artwork.hidden=true;artwork.target='_blank';artwork.rel='noopener'
  const artworkImage=el('img',artwork)
  artworkImage.width=864;artworkImage.height=1080;artworkImage.decoding='async'
  artworkImage.onerror=()=>{artwork.hidden=true}
  result.hidden=true
  let selected,signature,timer
  const statusText={missing:'nápověda zatím není v kartě'}
  function refreshHints(){
   const slots=cardClueSlots(state.state)
   const next=slots.map(({status})=>status).join(',')
   if(next===signature)return
   signature=next
   if(selected?.isConnected)selected=null
   result.hidden=true
   grid.replaceChildren()
   for(const {number,status,recorded,text} of slots){
    const b=button(grid,'',()=>{
     selected?.setAttribute('aria-pressed','false')
     selected=b;b.setAttribute('aria-pressed','true')
     result.hidden=false
     selectedTitle.textContent='Nápověda č. '+number
     verse.textContent=text
     const image=cardClueImages[number]
     artwork.hidden=!image
     if(image){
      artwork.href=image
      artworkImage.alt='Původní obrázek nápovědy č. '+number
      artworkImage.src=image
     }else{
      artwork.removeAttribute('href')
      artworkImage.removeAttribute('src')
     }
    },'play-clue-number')
    b.dataset.state=status
    if(recorded)b.dataset.recorded='true'
    el('span',b,String(number))
    b.disabled=status!=='ready'
    const suffix=status==='locked'?', od '+number+'. prosince 00:00':b.disabled?', '+statusText[status]:''
    b.setAttribute('aria-label','Nápověda '+number+(recorded?', zapsáno':'')+suffix)
    b.title=b.getAttribute('aria-label')
    if(!b.disabled)b.setAttribute('aria-pressed','false')
    if(status==='locked')el('small',b,number+'. 12.')
    if(recorded&&status==='ready')el('small',b,'✓').setAttribute('aria-hidden','true')
    if(status==='missing')el('small',b,'—')
   }
   if(!slots.some(({status})=>status==='locked'))clearInterval(timer)
  }
  refreshHints()
  if(grid.querySelector('[data-state=locked]')){
   timer=setInterval(()=>{if(!modal.open||!modal.isConnected){clearInterval(timer);return}refreshHints()},1000)
   modal.addEventListener('close',()=>clearInterval(timer),{once:true})
  }
  const link=el('a',modal,'Letovický adventní kalendář na Facebooku ↗','play-card-hint-source')
  link.href=clueSource;link.target='_blank';link.rel='noopener noreferrer'
  button(modal,'Zavřít nápovědy',()=>modal.close(),'btn')
  modal.showModal()
 }
 function cancelPick(){
  clearTimeout(pickTimer);pickTimer=0
  pending?.classList.remove('is-pending');pending=null
 }
 function previewPick(spot,trigger){
  if(modal.open)return
  cancelPick()
  pending=trigger
  trigger.classList.add('is-pending')
  pickTimer=setTimeout(()=>{
   if(trigger!==pending)return
   if(!trigger.isConnected||parent.hidden||modal.open){cancelPick();return}
   choose(spot,trigger)
  },cardPickDelay)
 }
 view.addEventListener('keydown',e=>{if(e.key==='Escape'&&pending){cancelPick();e.stopPropagation()}})
 function choose(spot,trigger){
  const marks=state.state,n=marks[spot.id];field=spot.id
  begin(n?'Upravit číslo okénka':'Vyber číslo okénka',trigger)
  el('p',modal,'Vybrat jde jen číslo s dostupnou nápovědou.')
  const choices=el('div',modal,'','play-card-choices'),entries=[]
  for(const option of cardNumbers){
   const selected=n===option
   const other=Object.entries(marks).some(([id,value])=>id!==spot.id&&value===option)
   const b=button(choices,String(option),()=>{
    if(cardClueStatus(option)!=='ready')return
    state.update(spot.id,option);reflect();modal.close()
   },selected?'is-selected':'')
   entries.push({b,option,selected,other})
  }
  function refreshChoices(){
   const now=Date.now()
   let upcoming=false
   for(const {b,option,selected,other} of entries){
    const status=cardClueStatus(option,now),disabled=other||status!=='ready'
    b.disabled=disabled
    const reason=status==='locked'?', zatím zamčeno':status==='missing'?', chybí nápověda':''
    b.setAttribute('aria-label',option+(selected?', právě vybráno':other?', už je jinde na mapě':'')+reason)
    if(status==='locked'&&Object.hasOwn(cardClues,option))upcoming=true
   }
   return upcoming
  }
  const row=el('div',modal,'','play-card-controls')
  button(row,'Zrušit',()=>modal.close(),'btn')
  if(n)button(row,'Smazat číslo',()=>{state.update(field,null);reflect();modal.close()},'btn')
  if(refreshChoices()){
   const timer=setInterval(()=>{if(!modal.open||!modal.isConnected||!refreshChoices())clearInterval(timer)},1000)
   modal.addEventListener('close',()=>clearInterval(timer),{once:true})
  }
  modal.showModal()
 }
 function confirmReset(){
  begin('Vynulovat kartu?',reset)
  el('p',modal,'Smažou se jen čísla uložená v tomto prohlížeči.')
  const row=el('div',modal,'','play-card-controls')
  button(row,'Ponechat kartu',()=>modal.close(),'btn')
  button(row,'Vynulovat kartu',()=>{state.clear();reflect();modal.close();zoomIn.focus()},'btn main')
  modal.showModal()
 }
}
