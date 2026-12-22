const $=id=>document.getElementById(id)
const day=$('day'),field=$('fields'),query=$('query'),addr=$('address'),status=$('status')
const photoFields=[['windowPhoto','windowPreview','Náhled fotografie okénka'],['hintPhoto','hintPreview','Náhled obrázku nápovědy']]
let addresses=[],photos={},revision=null,live=null,changed=false,inFlight=false,ready=false
const url=()=>'/admin/entries/'+day.value
const say=text=>{status.textContent=text}
function controls(){
 day.disabled=inFlight||!ready
 field.disabled=inFlight||!ready
 $('publish').disabled=!revision||!photos.windowPhoto||!photos.hintPhoto||changed||inFlight||revision===live
 $('unpublish').disabled=!live||inFlight
}
async function request(path,data){
 const response=await fetch(path,{...(data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),redirect:'error'})
 if(response.status===401){location.assign('/login');throw new Error('Znovu se přihlas.')}
 const body=await response.json()
 if(!response.ok)throw new Error(body.error||'Nastala chyba.')
 return body
}
const norm=v=>v.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().replace(/\s*\/\s*/g,'/')
function setOptions(matches,selected=''){
 addr.replaceChildren(new Option('Vyber adresu',''))
 for(const i of matches){const a=addresses[i];addr.add(new Option(a[0]+' · '+a[1],String(i)))}
 addr.value=selected
}
query.addEventListener('input',()=>{
 const key=norm(query.value)
 const terms=key.split(/\s+/)
 const matches=key?addresses.map((a,i)=>[i,norm(a.join(' ')),norm(a[0])]).filter(([,label])=>terms.every(t=>label.includes(t)))
   .sort((a,b)=>Number(b[2]===key)-Number(a[2]===key)).slice(0,20).map(([i])=>i):[]
 setOptions(matches)
})
function pictures(){
 for(const [key,preview,label] of photoFields){
  const box=$(preview);box.replaceChildren();if(!photos[key])continue
  const img=document.createElement('img');img.src='data:image/jpeg;base64,'+photos[key];img.alt=label;box.append(img)
 }
}
async function loadDay(){
 const {draft,published}=await request(url())
 revision=draft?.rev??null;live=published;changed=false
 photos={windowPhoto:draft?.windowPhoto??null,hintPhoto:draft?.hintPhoto??null}
 for(const [key] of photoFields)$(key).value=''
 const selected=draft?addresses.findIndex(a=>a[0]===draft.address&&a[1]===draft.part):-1
 query.value=selected>=0?addresses[selected][0]:''
 setOptions(selected<0?[]:[selected],selected<0?'':String(selected))
 pictures()
 say(live?'Okénko je zveřejněné.':draft?'Načten uložený návrh.':'Zatím není uložený návrh.')
}
async function run(job){
 if(inFlight)return
 inFlight=true;controls()
 try{await job()}catch(error){say(error.message)}
 finally{inFlight=false;controls()}
}
function stripJpegMetadata(encoded){
 const raw=atob(encoded),out=[raw.slice(0,2)]
 if(raw.charCodeAt(0)!==255||raw.charCodeAt(1)!==216)throw new Error('Prohlížeč nevytvořil JPEG.')
 let cursor=2
 while(cursor+4<raw.length){
  const start=cursor
  if(raw.charCodeAt(cursor++)!==255)break
  let marker=raw.charCodeAt(cursor++)
  while(marker===255&&cursor<raw.length)marker=raw.charCodeAt(cursor++)
  if(marker===218){out.push(raw.slice(start));return btoa(out.join(''))}
  const length=raw.charCodeAt(cursor)*256+raw.charCodeAt(cursor+1)
  if(length<2||cursor+length>raw.length)break
  if(!((marker>=225&&marker<=239)||marker===254))out.push(raw.slice(start,cursor+length))
  cursor+=length
 }
 throw new Error('Fotografii se nepodařilo převést na JPEG.')
}
async function compress(file){
 if(!file.size||file.size>12_000_000||!/^image\/(?:jpeg|png|webp)$/.test(file.type))throw new Error('Použij JPG, PNG nebo WebP do 12 MB.')
 const path=URL.createObjectURL(file)
 try{
  const img=new Image();img.src=path;await img.decode()
  if(img.naturalWidth*img.naturalHeight>42_000_000)throw new Error('Fotografie je příliš velká.')
  for(const max of [1200,1000,800,600,450]){
   const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight))
   const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale))
   const context=canvas.getContext('2d',{alpha:false});context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(img,0,0,canvas.width,canvas.height)
   const result=stripJpegMetadata(canvas.toDataURL('image/jpeg',.76).slice('data:image/jpeg;base64,'.length))
   if(result.length<=260_000)return result
  }
  throw new Error('Fotografii se nepodařilo dostatečně zmenšit.')
 }finally{URL.revokeObjectURL(path)}
}
for(let n=1;n<=24;n++)day.add(new Option(n+'. prosince',n))
day.addEventListener('change',()=>run(async()=>{ready=false;controls();await loadDay();ready=true}))
for(const el of [query,addr])el.addEventListener('input',()=>{changed=true;controls()})
for(const [key] of photoFields){
 const field=$(key)
 field.addEventListener('change',()=>run(async()=>{
  const [file]=field.files
  if(!file)return
  try{photos[key]=await compress(file)}catch(e){field.value='';throw e}
  changed=true;pictures();say('Snímek je připravený k uložení.')
 }))
}
$('draft').addEventListener('submit',event=>{
 event.preventDefault()
 run(async()=>{
  const selected=addr.value!==''?addresses[Number(addr.value)]:null
  if(!selected)throw new Error('Vyber adresu ze seznamu.')
  const result=await request(url(),{address:selected[0],part:selected[1],...photos,rev:revision})
  revision=result.rev;changed=false;say('Návrh uložen. Na mapě se zatím nic nezměnilo.')
 })
})
$('publish').addEventListener('click',()=>run(async()=>{
 if(!confirm('Zveřejnit adresu, fotografii okénka a obrázek nápovědy?'))return
 await request(url()+'/publish',{rev:revision});live=revision;say('Okénko zveřejněno.')
}))
$('unpublish').addEventListener('click',()=>run(async()=>{
 if(!confirm('Stáhnout zveřejněnou verzi? Uložený návrh zůstane.'))return
 await request(url()+'/unpublish',{rev:live});live=null;say('Verze ze správy byla stažena z mapy.')
}))
$('logout').addEventListener('click',async()=>{
 await fetch('/logout',{method:'POST'});location.assign('/login')
})
run(async()=>{addresses=await request('/admin/addresses');await loadDay();ready=true})

// Untrusted resident input is rendered only as textContent. No external images or links from input.
let feedbackResolved=false,feedbackOffset=0,feedbackBusy=false
const feedbackStatus=$('feedback-status'),feedbackItems=$('feedback-items'),feedbackMore=$('feedback-more')
function feedbackElement(parent,tag,text,cls){const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;parent.append(node);return node}
async function loadFeedback(resolved=feedbackResolved,append=false){
 if(feedbackBusy)return
 feedbackBusy=true;feedbackStatus.textContent='Načítám…';feedbackMore.disabled=true
 if(!append){feedbackResolved=resolved;feedbackOffset=0;feedbackItems.replaceChildren()}
 try{
  const data=await request('/admin/feedback?resolved='+Number(feedbackResolved)+'&offset='+feedbackOffset)
  for(const item of data.items){
   const card=feedbackElement(feedbackItems,'section','','feedback-item')
   feedbackElement(card,'small',new Date(item.created).toLocaleString('cs-CZ',{timeZone:'Europe/Prague'})+' · '+(item.era==='future'?'Budoucnost':'Současnost'))
   feedbackElement(card,'p',item.message)
   const excerpt=feedbackElement(card,'details','','feedback-preview')
   feedbackElement(excerpt,'summary','Zobrazit místo')
   const holder=feedbackElement(excerpt,'div','','excerpt-frame')
   const loc=new URLSearchParams({lat:String(item.lat),lon:String(item.lon),era:item.era==='future'?'future':'now'})
   excerpt.addEventListener('toggle',()=>{
    if(!excerpt.open){holder.replaceChildren();return}
    // One static preview at a time; the feedback list stays mounted.
    for(const other of feedbackItems.querySelectorAll('details.feedback-preview[open]'))if(other!==excerpt)other.open=false
    if(holder.firstChild)return
    const frame=feedbackElement(holder,'iframe')
    frame.title='Výřez mapy u tohoto podnětu'
    frame.setAttribute('sandbox','allow-scripts allow-same-origin')
    frame.referrerPolicy='no-referrer';frame.loading='lazy'
    frame.src='https://letovice.lubarek.cz/map-preview.html?'+loc
   })
   const link=feedbackElement(excerpt,'a','Otevřít celou mapu ↗');link.href='https://letovice.lubarek.cz/#map='+[item.lat,item.lon,18,0].join(',')+'&era='+item.era;link.target='_blank';link.rel='noopener noreferrer'
   const b=feedbackElement(card,'button',feedbackResolved?'Vrátit mezi nevyřešené':'Označit vyřešené','secondary');b.type='button'
   const remove=feedbackElement(card,'button','Smazat podnět','secondary');remove.type='button'
   remove.onclick=async()=>{if(feedbackBusy||!confirm('Trvale odstranit tento podnět?'))return;remove.disabled=true;feedbackBusy=true;try{await request('/admin/feedback/'+item.id,{delete:true});card.remove();feedbackOffset=Math.max(0,feedbackOffset-1);feedbackStatus.textContent='Podnět smazán.'}catch(e){feedbackStatus.textContent=e.message;remove.disabled=false}finally{feedbackBusy=false}}
   b.onclick=async()=>{if(feedbackBusy)return;b.disabled=true;feedbackBusy=true;try{await request('/admin/feedback/'+item.id,{resolved:!feedbackResolved});card.remove();feedbackOffset=Math.max(0,feedbackOffset-1);feedbackStatus.textContent='Stav uložen.'}catch(e){feedbackStatus.textContent=e.message;b.disabled=false}finally{feedbackBusy=false}}
  }
  feedbackOffset+=data.items.length;feedbackMore.hidden=!data.more
  feedbackStatus.textContent=feedbackItems.children.length?(feedbackResolved?'Vyřešené podněty':'Nevyřešené podněty'):'Žádné podněty.'
 }catch(e){feedbackStatus.textContent=e.message}
 finally{feedbackBusy=false;feedbackMore.disabled=false}
}
$('feedback-open').onclick=()=>loadFeedback(false)
$('feedback-closed').onclick=()=>loadFeedback(true)
feedbackMore.onclick=()=>loadFeedback(feedbackResolved,true)
