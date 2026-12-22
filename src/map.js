import {viewportFold} from './fold-viewport.js'
import {squareHomeFrame,refitSquareHome} from './square-home.js'
import {followStep} from './follow-run.js'
import {applyStreetObjects} from './osm-street-objects.js'
import {clearDepthTiles} from './depth.js'
import {animationDue,animationInterval,sceneWaiting,sceneRequest,previewScene,mousePanLead,rotationPreviewAngle,easedPhase,hitGrid} from './performance.js'
import {terrain,camera,tree,clamp,pointIn,groundDepthY} from './geo.js'
import {localLight} from './palette.js'
import {prepareCity,transportDetails} from './topology.js'
// Isolate restored datasets from cached releases with a smaller map extent.
export const datasetUrl=(name,version=new URL(import.meta.url).searchParams.get('v'))=>
 './data/'+(version?encodeURIComponent(version)+'/':'')+name
export const read=async(name,onload)=>{
 const zipped=typeof DecompressionStream!=='undefined'&&name!=='square.json'
 const attempt=async retry=>{
  const get=path=>fetch(datasetUrl(path)+(retry?'?retry='+Date.now():''),retry?{cache:'no-store'}:undefined)
  let res
  if(zipped)try{res=await get(name+'.gz')}catch{}
  if(!res?.ok)res=await get(name)
  if(!res.ok)throw Error('Chybí soubor '+name)
  let b=await res.arrayBuffer()
  if(b.byteLength===0)throw Error('Prázdný soubor '+name)
  if(new Uint8Array(b)[0]===31&&new Uint8Array(b)[1]===139){
   const ds=new DecompressionStream('gzip')
   b=await new Response(new Blob([b]).stream().pipeThrough(ds)).arrayBuffer()
  }
  return name.endsWith('json')?JSON.parse(new TextDecoder().decode(b)):b
 }
 let value
 try{value=await attempt(false)}catch{value=await attempt(true)}
 onload()
 return value
}
export async function load(onload){
 const [city,sq,reg,local,forest,index,buildingAttributes]=await Promise.all([...['city.json','square.json','relief.bin','valley.bin','trees.bin','search.json'].map(n=>read(n,onload)),read('building-attributes.json',()=>{}).catch(()=>({schema:1,source:'unavailable',buildings:{}}))])
 return {city,sq,reg,local,forest,index,buildingAttributes}
}
export function createMap(raw,config,ready,fail){
 const city=document.querySelector('#city'),fx=document.querySelector('#weather')
 const ctx=city.getContext('2d',{alpha:false}),c=fx.getContext('2d'),busy=document.querySelector('#busy')
 const fold=viewportFold(city,fx)
 const height=terrain(raw.reg,raw.local),data=prepareCity(raw.city,raw.sq,raw.buildingAttributes?.transport?.levels)
 let worker,backup,prev=null,building=false,initDone=false,frame=0,last=0,dirty=true,overlayDirty=true,lastPaint=null,panTime=0,tween=null,turnTween=null,zoomTween=null,shifting=false
 let landingPreview=null,turnSerial=0,homeFocus=null
 const state={data,index:raw.index,config,city,ctx,fx,c,height,cam:camera(height,0),q:0,u:0,v:0,z:8,w:0,h:0,t:0,ratio:1,view:null,
  update(){dirty=overlayDirty=true},effect(){},onMove(){},onTap(){},onDraw(){},onBeforeMove(){}}
 const M=state
 let firstPaint
 M.afterFirstPaint=new Promise(resolve=>{firstPaint=resolve})
 M.osmPlaces=raw.buildingAttributes?.places||[]
 M.osmTransport=raw.buildingAttributes?.transport||{}
 M.osmRailData=raw.buildingAttributes?.source==='local'&&Array.isArray(raw.buildingAttributes?.railElements)?{elements:raw.buildingAttributes.railElements,provider:raw.buildingAttributes.provider,checkedAt:raw.buildingAttributes.checkedAt,datasetTime:raw.buildingAttributes.datasetTime}:null
 M.osmBuildingInfo={source:raw.buildingAttributes?.source||'unavailable',count:Object.keys(raw.buildingAttributes?.buildings||{}).length,provider:raw.buildingAttributes?.provider,datasetTime:raw.buildingAttributes?.datasetTime,checkedAt:raw.buildingAttributes?.checkedAt}
 data.transport=transportDetails(data.lines,data.props,data.buildings,data.zones)
 M.osmStreetInfo=applyStreetObjects(data,raw.buildingAttributes?.streetObjects)
 const forest=new Int16Array(raw.forest.slice(0))
 data.forestPoints=[]
 for(let i=0;i<forest.length;i+=2){if(i){forest[i]+=forest[i-2];forest[i+1]+=forest[i-1]}data.forestPoints.push([forest[i],forest[i+1]])}
 M.light=()=>{
  M.t=({den:0,vecer:.55,noc:1})[config.time]??localLight()
  dirty=true
 }
 M.light()
 setInterval(()=>{if(config.time==='auto')M.light()},60000)
 function resize(){
  let w=city.clientWidth,h=city.clientHeight
  if(!w||!h||(w===M.w&&h===M.h))return
  const folding=initDone&&fold.start({w:M.w,h:M.h},{w,h},config.motion)
  M.w=w;M.h=h
  M.ratio=Math.min(1.05,Math.max(.63,Math.min(1,1480/w)),w<720?1:.84)
  city.width=Math.round(w*M.ratio);city.height=Math.round(h*M.ratio)
  ctx.imageSmoothingEnabled=false
  if(prev?.bitmap){
   const b=prev.bitmap,scale=Math.max(city.width/b.width,city.height/b.height)
   ctx.drawImage(b,(city.width-b.width*scale)/2,(city.height-b.height*scale)/2,b.width*scale,b.height*scale)
  }
  fx.width=w;fx.height=h;c.imageSmoothingEnabled=false
  lastPaint=null;dirty=overlayDirty=true
  if(folding&&homeFocus)homeFocus.frame=squareHomeFrame(w,h,homeFocus.place)
  if(!folding&&homeFocus&&refitSquareHome(homeFocus.frame,squareHomeFrame(w,h,homeFocus.place)))M.showHome(homeFocus.place,false)
 }
 resize()
 new ResizeObserver(resize).observe(city)
 M.z=squareHomeFrame(M.w,M.h,{x:tree[0],y:tree[1]}).z
 ;[M.u,M.v]=M.cam.proj(...tree,6)
 M.screen=(x,y,z=0)=>{const [u,v]=M.cam.proj(x,y,z);return [(u-M.u)*M.z+M.w/2,(v-M.v)*M.z+M.h/2]}
 M.depthY=(x,y)=>groundDepthY(M.cam,x,y,M.z,M.h/2-M.v*M.z)
 M.world=(x=M.w/2,y=M.h/2)=>M.cam.inverse(M.u+(x-M.w/2)/M.z,M.v+(y-M.h/2)/M.z)
 M.bake=(x,y)=>[(x-M.view.x)/M.view.k,(y-M.view.y)/M.view.k]
 const roofAt=([x,y])=>prev.picks&&x>=0&&x<prev.spec.w&&y>=0&&y<prev.spec.h?prev.picks.hit[(y>>1)*prev.picks.stride+(x>>1)]:0
 M.obscured=(x,y)=>{
  if(!M.view||!prev)return false
  let [X,Y]=M.bake(x,y)
  if(roofAt([X,Y]))return true
  let cell=prev.hitGrid(X,Y)
  return !!cell?.some(([,pts,front])=>front>Y+.42*prev.spec.s&&pointIn([X,Y],pts))
 }
 // Clip only the pixels behind static geometry; never discard an entire sprite
 // merely because its centre projects onto a facade.
 M.clipStatic=(sortY,left,top,right,bottom,groundAt)=>{
  const V=M.view,D=V?.depth
  if(!D||!V.k)return
  const {w,h}=V.spec,k=V.k
  // Pixels outside the canvas cannot contribute to the visible sprite.
  left=Math.max(0,left);top=Math.max(0,top);right=Math.min(M.w,right);bottom=Math.min(M.h,bottom)
  if(left>=right||top>=bottom)return
  const x0=Math.max(0,Math.floor((left-V.x)/k)),x1=Math.min(w,Math.ceil((right-V.x)/k))
  const y0=Math.max(0,Math.floor((top-V.y)/k)),y1=Math.min(h,Math.ceil((bottom-V.y)/k))
  if(x0>=x1||y0>=y1)return
  const bias=.015*V.spec.s,front=(sortY-V.y)/k+bias
  if(!groundAt&&clearDepthTiles(V.tiles,x0,y0,x1,y1,front))return
  const p=new Path2D()
  p.rect(left,top,Math.max(0,x0*k+V.x-left),bottom-top)
  p.rect(x1*k+V.x,top,Math.max(0,right-x1*k-V.x),bottom-top)
  p.rect(left,top,right-left,Math.max(0,y0*k+V.y-top))
  p.rect(left,y1*k+V.y,right-left,Math.max(0,bottom-y1*k-V.y))
  // Most sprites use a constant ground depth. Avoid projection arithmetic
  // per pixel and merge fully visible consecutive scanlines into one rectangle.
  let fullStart=-1
  const flushFull=j=>{
   if(fullStart>=0){p.rect(V.x+x0*k,V.y+fullStart*k,(x1-x0)*k,(j-fullStart)*k);fullStart=-1}
  }
  for(let j=y0;j<y1;j++){
   const row=j*w,threshold=front-j-.5
   if(!groundAt){
    let i=x0
    while(i<x1&&D[row+i]<=threshold)i++
    if(i===x1){if(fullStart<0)fullStart=j;continue}
   }
   flushFull(j)
   let start=-1
   for(let i=x0;i<=x1;i++){
    const limit=groundAt?(groundAt(V.x+(i+.5)*k,V.y+(j+.5)*k)-V.y)/k+bias-j-.5:threshold
    const visible=i<x1&&D[row+i]<=limit
    if(visible&&start<0)start=i
    if(!visible&&start>=0){p.rect(V.x+start*k,V.y+j*k,(i-start)*k,k);start=-1}
   }
  }
  flushFull(y1)
  M.c.clip(p)
 }
 M.hit=(x,y)=>{
  if(!M.view||!prev)return
  const p=M.bake(x,y)
  const hits=prev.hitGrid(...p)
  for(let i=hits.length-1;i>=0;i--)if(pointIn(p,hits[i][1]))return hits[i][0]
  return roofAt(p)
 }
 function clampCam(){
  let p=M.world(),x=clamp(p[0],-5630,5300),y=clamp(p[1],-7540,3800)
  if(Math.abs(x-p[0])>.01||Math.abs(y-p[1])>.01)[M.u,M.v]=M.cam.proj(x,y)
 }
 const angle=document.createElement('button')
 angle.type='button';angle.className='bearing'
 angle.title='Vrátit původní natočení mapy'
 angle.setAttribute('aria-label',angle.title)
 function bearing(q,p){
  M.q=((q%4)+4)%4
  angle.textContent=(Math.round((4-M.q)*90)%360)+'°'
  M.cam=camera(M.height,M.q)
  ;[M.u,M.v]=M.cam.proj(...p)
  dirty=true
 }
 M.turn=(q=M.q+5/90)=>{
  homeFocus=null
  const p=M.world()
  tween=turnTween=zoomTween=null
  bearing(q,p)
 }
 M.turn(0)
 // Desktop rotation controls reuse the existing camera and preserve the map centre.
 const rotation=document.createElement('div')
 rotation.id='desktopRotation'
 rotation.className='glass'
 rotation.setAttribute('role','group')
 rotation.setAttribute('aria-label','Otáčení mapy')
 let held=null,repeat=0,wheelEnd=0
 function stopSpin(){
  if(!held&&!wheelEnd)return
  cancelAnimationFrame(repeat);clearTimeout(wheelEnd)
  held=null;wheelEnd=0;shifting=false;dirty=true
 }
 function rotateBy(degrees){
  homeFocus=null
  if(!config.motion){M.turn(M.q+degrees/90);M.onMove();return}
  const prior=turnTween?.to??M.q
  const from=M.q+Math.round((prior-M.q)/4)*4
  tween=zoomTween=null
  turnTween={from,to:prior+degrees/90,point:M.world(),start:performance.now(),duration:230,serial:++turnSerial}
  dirty=true;M.onMove()
 }
 angle.onclick=()=>{stopSpin();M.onBeforeMove();M.turn(0);M.onMove()}
 for(const [delta,caption,symbol] of [[1,'Otočit mapu doleva','↶'],[-1,'Otočit mapu doprava','↷']]){
  const button=document.createElement('button')
  button.type='button';button.title=caption+' o 5° · podržením plynule'
  button.setAttribute('aria-label',caption);button.textContent=symbol
  button.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   stopSpin();M.onBeforeMove()
   button.setPointerCapture(e.pointerId)
   held=button
   rotateBy(delta*5)
   let last=performance.now()+240
   function spin(now){
    if(held!==button)return
    if(now>last){
     shifting=true;rotateBy(delta*5);last=now+120
    }
    repeat=requestAnimationFrame(spin)
   }
   repeat=requestAnimationFrame(spin)
  }
  button.onlostpointercapture=button.onpointercancel=button.onpointerup=()=>{if(held===button)stopSpin()}
  button.onclick=e=>{if(e.detail===0){M.onBeforeMove();rotateBy(delta*5)}}
  rotation.append(button)
  if(delta===1)rotation.append(angle)
 }
 window.addEventListener('blur',stopSpin)
 city.parentElement.append(rotation)
 M.fly=(x,y,z=M.z,up=0,animate=true)=>{
  homeFocus=null
  turnTween=zoomTween=null
  const [u,v]=M.cam.proj(x,y,up)
  const dist=Math.hypot(u-M.u,v-M.v)*M.z
  z=clamp(z,.22,22)
  if(animate&&config.motion&&(animate==='advent'||dist<Math.max(1.1*M.w,950)))tween={start:performance.now(),duration:animate==='advent'?650:320,u,v,z,from:[M.u,M.v,M.z]}
  else {tween=null;M.u=u;M.v=v;M.z=z;clampCam()}
  dirty=true
 }
 M.showHome=(place,animate=true)=>{
  const frame=squareHomeFrame(M.w,M.h,place)
  if(Math.abs(M.q-frame.q)>1e-8)M.turn(frame.q)
  M.fly(frame.x,frame.y,frame.z,frame.up,animate)
  homeFocus={place,frame}
 }
 M.cancelFlight=()=>{if(tween){tween=null;dirty=true}}
 M.followAt=(x,y,up,dt)=>{
  homeFocus=null
  if(tween||turnTween||zoomTween||shifting)return
  const [u,v]=M.cam.proj(x,y,up)
  const next=followStep(M.u,M.v,u,v,M.z,dt,config.motion)
  if(next){[M.u,M.v]=next;clampCam();panTime=performance.now();dirty=true}
 }
 M.zoom=(by,x=M.w/2,y=M.h/2)=>{
  homeFocus=null
  const old=M.z,z=clamp((zoomTween?.to??old)*by,.22,22)
  const dx=x-M.w/2,dy=y-M.h/2
  tween=turnTween=null
  const pu=M.u+dx/old,pv=M.v+dy/old
  if(config.motion&&Math.abs(z-old)>.001)zoomTween={from:old,to:z,pu,pv,dx,dy,start:performance.now(),duration:170}
  else {zoomTween=null;M.z=z;M.u=pu-dx/z;M.v=pv-dy/z;clampCam()}
  dirty=true
 }
 let desktopPan=false
 function moving(now=performance.now()){return !!(shifting||turnTween||zoomTween||tween||panTime&&now-panTime<180)}
 function accepts(spec){return !sceneWaiting(spec,{...M,future:!!config.future})}
 function useScene(res){
  prev?.bitmap?.close?.();prev=res
  prev.hitGrid=hitGrid(prev.hits)
  dirty=true
  if(!initDone){initDone=true;ready()}
  M.renderMs=Math.round(res.ms);M.renderPixels=res.spec.w*res.spec.h
 }
 function matchesLanding(spec){
  return spec.turnSerial===turnSerial&&spec.future===!!config.future&&M.w===spec.width&&M.h===spec.height&&spec.t===M.t&&spec.activityMode===config.time
 }
 function done(res){
  if(res.error){console.error(res.error,res.trace);fallback();return}
  building=false;busy.style.display='none'
  const {w,h,s,q,t,u,v}=res.spec
  if(res.spec.preview){
   previewCost=previewCost?previewCost*.7+res.ms*.3:res.ms
   if(res.spec.turnSerial!=null){
    if(matchesLanding(res.spec)){
     if(accepts(res.spec)){useScene(res);return}
     if(turnTween?.serial===res.spec.turnSerial){
      landingPreview?.bitmap?.close?.()
      landingPreview=res;dirty=true;return
     }
    }
    res.bitmap.close?.();dirty=true;return
   }
   if(res.spec.future===!!config.future&&M.w===res.spec.width&&M.h===res.spec.height){
    if(accepts(res.spec)){useScene(res);return}
    if(moving()){
     // A rotating preview is drawn at its own complete pose and then discarded.
     // Never combine a current camera's picking/depth with obsolete geometry.
     const target={u:M.u,v:M.v,z:M.z,q:M.q,cam:M.cam,view:M.view}
     const k=res.spec.zoom/s
     Object.assign(M,{u,v,q,z:res.spec.zoom,cam:camera(height,q)})
     M.view={...res,k,x:(M.w-w*k)/2,y:(M.h-h*k)/2}
     M.waiting=true
     ctx.drawImage(res.bitmap,M.view.x*M.ratio,M.view.y*M.ratio,w*k*M.ratio,h*k*M.ratio)
     lastPaint=null;M.onDraw();M.effect(seconds,0,true,performance.now())
     Object.assign(M,target)
    }
   }
   res.bitmap.close?.();dirty=true;return
  }
  if(res.spec.future!==!!config.future||q!==M.q||t!==M.t||!accepts(res.spec)){
   res.bitmap.close?.();dirty=true;return
  }
  useScene(res)
 }
 async function fallback(){
  if(backup){fail(new Error('Vykreslení se nezdařilo'));return}
  worker?.terminate();worker=null
  backup={loading:true}
  try{
   const {render,init}=await import('./render.js')
   const ctx=init(raw)
   backup=spec=>{let start=performance.now();const {canvas,...res}=render(ctx,spec);done({...res,bitmap:canvas,ms:performance.now()-start})}
   building=false;dirty=true
  }catch(e){fail(e)}
 }
 if(typeof Worker==='function'&&typeof OffscreenCanvas!=='undefined'&&OffscreenCanvas.prototype.transferToImageBitmap){
  try{
   worker=new Worker(new URL('worker.js',import.meta.url),{type:'module'})
   worker.onmessage=e=>done(e.data);worker.onerror=fallback
   // The search index, place registry and live transport metadata stay on the main thread.
   const {city,sq,reg,local,forest,buildingAttributes}=raw
   const attributes=buildingAttributes&&{
    schema:buildingAttributes.schema,buildings:buildingAttributes.buildings,
    streetObjects:buildingAttributes.streetObjects,transport:{levels:buildingAttributes.transport?.levels}
   }
   worker.postMessage({init:{city,sq,reg,local,forest,buildingAttributes:attributes}})
  }catch{fallback()}
 }else fallback()
 let lastPose=null
 function redraw(now){
  if(landingPreview){
   const {spec}=landingPreview,valid=matchesLanding(spec)
   if(valid&&accepts(spec)){useScene(landingPreview);landingPreview=null}
   else if(!valid||turnTween?.serial!==spec.turnSerial){landingPreview.bitmap.close?.();landingPreview=null}
  }
  const {u,v,w,h,z,t,q,ratio}=M,S=prev?.spec
  const future=!!config.future,clockMinute=Math.floor(Date.now()/60000),activityMode=config.time
  const active=moving(now),ahead=active&&desktopPan,margin=ahead?.10:.24
  const view={u,v,w,h,z,t,q,ratio,future,clockMinute,activityMode}
  const waiting=sceneWaiting(S,view)
  M.waiting=waiting
  let painted=false,need=waiting||!S||t!==S.t||clockMinute!==S.clockMinute||activityMode!==S.activityMode
  // The canvas retains its last fully covered scene until another one is ready.
  // Panning a partial bitmap over a gray fill was the visible gray-frame bug.
  if(S&&!waiting){
   const k=z/S.s
   need||=Math.abs(u-S.u)*z>(k*S.w-w)*margin||Math.abs(v-S.v)*z>(k*S.h-h)*margin||(!active&&(S.preview||Math.abs(S.s/(ratio*z)-1)>.14))
   const x=(S.u-u)*z+w/2-S.w*k/2,y=(S.v-v)*z+h/2-S.h*k/2
   M.view={...prev,x,y,k}
   const current=[prev,x,y,k,w,h,ratio]
   painted=!lastPaint||current.some((v,i)=>v!==lastPaint[i])
   if(painted){
    const l=Math.floor(x*ratio),top=Math.floor(y*ratio)
    ctx.drawImage(prev.bitmap,l,top,Math.ceil((x+S.w*k)*ratio)-l,Math.ceil((y+S.h*k)*ratio)-top)
    lastPaint=current
    fold.show()
    if(firstPaint){firstPaint();firstPaint=null}
   }
   if(painted||overlayDirty)M.onDraw()
   if(!tween&&!turnTween&&!zoomTween&&!need&&M.arrived){const show=M.arrived;M.arrived=null;show()}
  }
  if(need&&!building&&!landingPreview&&!backup?.loading){
   const preview=previewScene(S,view,active)
   const velocity=lastPose&&active&&lastPose.q===q&&now-lastPose.now<120
    ?ahead?mousePanLead(u,v,lastPose,now,previewCost):[2*(u-lastPose.u),2*(v-lastPose.v)]:[0,0]
   const landing=worker&&preview&&waiting?rotationPreviewAngle(turnTween,now,previewCost,!!held&&shifting):null
   let spec
   if(landing!=null){
    const [u,v]=camera(height,landing).proj(...turnTween.point)
    spec=sceneRequest({...view,u,v,q:landing,turnSerial:turnTween.serial},true,previewCost)
   }else spec=sceneRequest(view,preview,previewCost,velocity,ahead,shifting&&pointers.size===2)
   const equivalent=lastRequest&&['q','u','v','s','w','h','t','preview','future','clockMinute','activityMode','turnSerial'].every(k=>lastRequest[k]===spec[k])
   if(!equivalent||!S||waiting){
    lastRequest=spec;building=true
    if(worker)worker.postMessage(spec)
    else try{backup(spec)}catch(e){fail(e)}
    setTimeout(()=>{if(building&&!moving())busy.style.display='block'},190)
   }else if(active)dirty=true
  }else if(active||need&&!building)dirty=true
  // Keep the latest target, not a queue of intermediate camera requests.
  lastPose={u,v,q,now}
  return painted
 }
 let seconds=0,lastDraw=0,lastRequest=null,clockMinuteSeen=Math.floor(Date.now()/60000)
 let effectCost=0,drawInterval=1000/60,frameSpacing=0,previewCost=0
 M.performanceStats=()=>({renderMs:M.renderMs??null,renderPixels:M.renderPixels??null,animationMs:Math.round(effectCost*10)/10,fps:config.motion&&frameSpacing>0?Math.round(1000/frameSpacing):null,targetFps:Math.round(1000/drawInterval),...M.animationStats})
 document.addEventListener('visibilitychange',()=>{lastDraw=0;frameSpacing=0;dirty=true})
 function loop(now){
  frame=requestAnimationFrame(loop)
  if(document.hidden)return
  const minute=Math.floor(Date.now()/60000)
  if(minute!==clockMinuteSeen){clockMinuteSeen=minute;dirty=true}
  if(tween){
   const {f,m}=easedPhase(now,tween.start,tween.duration)
   M.u=tween.from[0]*(1-m)+tween.u*m;M.v=tween.from[1]*(1-m)+tween.v*m;M.z=tween.from[2]*(1-m)+tween.z*m
   if(f===1)tween=null
   dirty=true
  }
  if(turnTween){
   const {f,m}=easedPhase(now,turnTween.start,turnTween.duration)
   bearing(f===1?turnTween.to:turnTween.from+(turnTween.to-turnTween.from)*m,turnTween.point)
   if(f===1){turnTween=null;dirty=true}
  }
  if(zoomTween){
   const {f,m}=easedPhase(now,zoomTween.start,zoomTween.duration),{from,to,pu,pv,dx,dy}=zoomTween
   M.z=from+(to-from)*m;M.u=pu-dx/M.z;M.v=pv-dy/M.z
   clampCam();dirty=true
   if(f===1)zoomTween=null
  }
  let changed=overlayDirty
  if(dirty){dirty=false;changed=redraw(now)||changed}
  if(!M.waiting&&M.view&&(changed||config.motion&&animationDue(now-lastDraw,drawInterval))){
   overlayDirty=false
   const gap=lastDraw?now-lastDraw:0
   if(gap>0&&gap<250)frameSpacing=frameSpacing?frameSpacing*.9+gap*.1:gap
   const dt=config.motion?Math.min(.12,gap/1000):0;lastDraw=now
   if(config.motion)seconds+=dt
   const start=performance.now()
   M.effect(seconds,dt,changed,now)
   effectCost=effectCost*.9+(performance.now()-start)*.1
   // Smooth 60 Hz on capable devices, with hysteresis for busy views.
   drawInterval=animationInterval(effectCost,drawInterval)
  }
 }
 requestAnimationFrame(loop)
 const pointers=new Map()
 let drag=null,act=null,tap=null,lastTap=0,anchor=null
 const gesture=()=>{
  const [A,B]=[...pointers.values()]
  if(!B)return [...A,0,0]
  return [(A[0]+B[0])/2,(A[1]+B[1])/2,Math.hypot(A[0]-B[0],A[1]-B[1]),Math.atan2(B[1]-A[1],B[0]-A[0])]
 }
 for(const k of ['gesturestart','gesturechange'])city.addEventListener(k,e=>e.preventDefault(),{passive:false})
 city.onpointerdown=e=>{
  if(e.button!==0)return
  M.onBeforeMove();tween=turnTween=zoomTween=null;city.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,[e.clientX,e.clientY]);drag=gesture();act=pointers.size===1?[...drag]:null
  desktopPan=pointers.size===1&&e.pointerType==='mouse'
  if(pointers.size===2){
   anchor={point:M.world(drag[0],drag[1]),angle:drag[3],q:M.q,z:M.z,span:drag[2]}
   tap=null
  }
 }
 city.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.clientX,e.clientY]);let g=gesture()
  if(act&&Math.hypot(g[0]-act[0],g[1]-act[1])>5)act=null
  if(!act){
   homeFocus=null
   if(g[2]>8&&drag[2]>8){
    const focus=anchor.point
    const da=Math.atan2(Math.sin(g[3]-anchor.angle),Math.cos(g[3]-anchor.angle))
    M.z=clamp(anchor.z*g[2]/Math.max(8,anchor.span),.22,22)
    if(shifting||Math.abs(da)>.024){shifting=true;M.turn(anchor.q-da*2/Math.PI)}
    const [u,v]=M.cam.proj(...focus)
    M.u=u-(g[0]-M.w/2)/M.z;M.v=v-(g[1]-M.h/2)/M.z
   }else {M.u-=(g[0]-drag[0])/M.z;M.v-=(g[1]-drag[1])/M.z}
   clampCam();panTime=performance.now();dirty=true;M.onMove()
  }
  drag=g
 }
 function release(e){
  if(!pointers.has(e.pointerId))return
  pointers.delete(e.pointerId);desktopPan=false
  if(pointers.size<2){shifting=false;anchor=null}
  else {const g=gesture();anchor={point:M.world(g[0],g[1]),angle:g[3],q:M.q,z:M.z,span:g[2]}}
  if(e.type==='pointerup'&&act){
   let [x,y]=act
   if(tap&&performance.now()-lastTap<320&&Math.hypot(x-tap[0],y-tap[1])<18){M.zoom(1.65,x,y);lastTap=0}
   else{M.onTap(x,y);lastTap=performance.now();tap=act}
  }
  drag=pointers.size?gesture():null;act=null;panTime=0;dirty=true
 }
 city.onpointercancel=city.onlostpointercapture=city.onpointerup=release
 city.addEventListener('wheel',e=>{
  if(e.shiftKey){
   e.preventDefault()
   if(!wheelEnd){stopSpin();M.onBeforeMove()}
   shifting=true
   rotateBy(-clamp((e.deltaY||e.deltaX)*(e.deltaMode===0?.04:1),-5,5))
   clearTimeout(wheelEnd);wheelEnd=setTimeout(stopSpin,160)
   return
  }
  e.preventDefault();M.onBeforeMove();M.zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?.06:.0022),-.55,.55)),e.clientX,e.clientY);panTime=performance.now()
 },{passive:false})
 M.move=(dx,dy)=>{homeFocus=null;tween=turnTween=zoomTween=null;panTime=performance.now();M.u+=dx/M.z;M.v+=dy/M.z;clampCam();M.onMove();dirty=true}
 return M
}
