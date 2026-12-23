// Samsung Internet uses the Smart Remote arrows to move its own pointer.
// Visible native buttons therefore complement keyboard events the page receives.
const aliases={Left:'ArrowLeft',Right:'ArrowRight',Up:'ArrowUp',Down:'ArrowDown',Select:'Enter'}
const legacy={37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown',13:'Enter'}
export const remoteKey=e=>{
 const key=e.key
 return aliases[key]||(!key||key==='Unidentified'?legacy[e.keyCode||e.which]||'':key)
}
export function televisionMode(agent='',search='',tvPage=false){
 const mode=new URLSearchParams(search).get('tv')
 if(mode==='0')return false
 return mode==='1'||tvPage||/Smart[- ]?TV|Tizen|HbbTV|Web0S|webOS.TV|NetCast|BRAVIA|AppleTV|tvOS|AFT[A-Z]/i.test(agent)
}
// Unlike query-only links, the separate static HTML page has its own title
// for social preview crawlers. Keep the existing hash and other query values.
export const tvTitle=active=>active?'Vánoční Letovice – TV režim':'Vánoční Letovice'
export function tvModeURL(href,active){
 const url=new URL(href),page=new URL(active?'tv.html':'./',url)
 page.search=url.search;page.hash=url.hash
 if(active)page.searchParams.delete('tv')
 else page.searchParams.set('tv','0')
 return page
}
export const mapDirection={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
const commands=[
 ['out','−','Oddálit',0,0],['up','↑','Posunout nahoru',0,1],['in','+','Přiblížit',0,2],
 ['left','←','Posunout doleva',1,0],['map','Mapa','Ovládat šipkami na mapě',1,1],['right','→','Posunout doprava',1,2],
 ['turn-left','↶','Otočit doleva',2,0],['down','↓','Posunout dolů',2,1],['turn-right','↷','Otočit doprava',2,2],
 ['home','Náměstí','Zpět na náměstí',3,1]
]
export function tvNeighbor(action,key){
 const cell=commands.find(c=>c[0]===action),delta=mapDirection[key]
 if(!cell||!delta)return null
 const [dx,dy]=delta
 const nearest=commands.filter(c=>dy?(c[3]-cell[3])*dy>0:(c[4]-cell[4])*dx>0)
  .sort((a,b)=>{
   const score=c=>dy?Math.abs(c[3]-cell[3])*10+Math.abs(c[4]-cell[4]):Math.abs(c[4]-cell[4])*10+Math.abs(c[3]-cell[3])
   return score(a)-score(b)
  })[0]
 return nearest?.[0]??null
}
export function tvCommand(M,action,home,focus){
 const step=Math.max(72,Math.min(180,Math.round((M.w||1200)*.10)))
 const move={left:[-step,0],right:[step,0],up:[0,-step],down:[0,step]}[action]
 if(action==='map'){focus();return true}
 if(action==='home'){home();focus();return true}
 if(!move&&!['in','out','turn-left','turn-right'].includes(action))return false
 M.onBeforeMove()
 if(move)M.move(...move)
 else if(action==='in'||action==='out'){M.zoom(action==='in'?1.4:1/1.4);M.onMove()}
 else {M.turn(M.q+(action==='turn-left'?1:-1)*15/90);M.onMove()}
 return true
}
export function mountTvRemote(M,doc,home){
 const city=doc.getElementById('city'),world=doc.getElementById('world')
 world.classList.add('tv-mode')
 const nav=doc.createElement('section')
 nav.id='tvNav';nav.className='glass';nav.setAttribute('role','group');nav.setAttribute('aria-label','Ovládání televize')
 const title=doc.createElement('strong');title.textContent='TV ovládání';nav.append(title)
 const grid=doc.createElement('div');grid.className='tv-grid';nav.append(grid)
 const buttons=new Map()
 const focusMap=()=>city.focus({preventScroll:true})
 for(const [id,symbol,label,row,col] of commands){
  const button=doc.createElement('button');button.type='button';button.textContent=symbol;button.title=label;button.setAttribute('aria-label',label)
  button.dataset.tvAction=id;button.style.gridRow=String(row+1);button.style.gridColumn=id==='home'?'1 / -1':String(col+1)
  button.onclick=()=>tvCommand(M,id,home,focusMap)
  grid.append(button);buttons.set(id,button)
 }
 const hint=doc.createElement('small');hint.textContent='Klikni na šipky ovladačem. Mapa = přímé šipky.';nav.append(hint)
 world.append(nav)
 const initial=()=>{if(nav.isConnected&&(doc.activeElement===doc.body||doc.activeElement===world))focusMap()}
 M.afterFirstPaint?.then(initial)
 return {
  focus:focusMap,
  destroy(){if(nav.contains(doc.activeElement))focusMap();nav.remove();world.classList.remove('tv-mode')},
  handle(e,key=remoteKey(e)){
   if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return false
   const focused=doc.activeElement,action=focused?.dataset?.tvAction
   if(action&&mapDirection[key]){
    const next=tvNeighbor(action,key)
    if(!next)return false
    e.preventDefault();buttons.get(next).focus({preventScroll:true});return true
   }
   if(action&&key==='Enter'){
    // A real browser synthesizes click for Enter. Handle here as a fallback
    // for remotes which send only keyCode, preventing duplicate activation.
    e.preventDefault();if(!e.repeat)tvCommand(M,action,home,focusMap);return true
   }
   if(focused!==city&&focused!==doc.body&&focused!==world)return false
   if(mapDirection[key]){e.preventDefault();tvCommand(M,key.slice(5).toLowerCase(),home,focusMap);return true}
   if(key==='Enter'){e.preventDefault();buttons.get('in').focus({preventScroll:true});return true}
   return false
  }
 }
}
