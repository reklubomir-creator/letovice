// Device posture is not available in all browsers. Use a fold-like viewport
// change on a touch device, not a model name or an ordinary orientation change.
export function foldDirection(a,b,touch,motion){
 if(!touch||!motion||!a.w||!a.h||!b.w||!b.h)return null
 const [n,w]=a.w<b.w?[a,b]:[b,a]
 if(n.w/n.h>.68||w.w/w.h<.72||w.w-n.w<155||w.w/n.w<1.33||
    Math.max(a.h,b.h)/Math.min(a.h,b.h)>1.24)return null
 return a.w<b.w?'open':'close'
}

export function viewportFold(city,weather){
 let pending=null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function clear(){
  if(!pending)return
  const p=pending;pending=null
  clearTimeout(p.timer)
  p.animation?.cancel()
  p.layer.remove()
 }
 // The snapshot is visual only: no extra input target or camera tween.
 function start(old,next,motion){
  clear()
  const direction=foldDirection(old,next,matchMedia('(any-pointer: coarse)').matches,motion&&!reduced.matches)
  if(!direction||!city.width||!city.height)return false
  const layer=document.createElement('canvas'),limit=Math.min(1,1050/Math.max(next.w,next.h))
  const snap=document.createElement('canvas')
  snap.width=city.width;snap.height=city.height
  const image=snap.getContext('2d',{alpha:false}),out=layer.getContext('2d',{alpha:false})
  if(!image||!out)return false
  image.drawImage(city,0,0)
  if(weather.width&&weather.height)image.drawImage(weather,0,0,snap.width,snap.height)
  layer.width=Math.round(next.w*limit);layer.height=Math.round(next.h*limit)
  const {width:w,height:h}=layer
  const draw=(dw,dh)=>out.drawImage(snap,(w-dw)/2,(h-dh)/2,dw,dh)
  const cover=Math.max(w/snap.width,h/snap.height)
  draw(snap.width*cover,snap.height*cover)
  if(direction==='open'){
   // Preserve the old view at its previous visual scale in the centre.
   // Dim only the old-image filler at the newly revealed sides.
   out.fillStyle='rgba(12,26,48,.26)';out.fillRect(0,0,w,h)
   draw(old.w*limit,old.h*limit)
  }
  snap.width=snap.height=0
  layer.id='foldViewport';layer.dataset.direction=direction
  layer.setAttribute('aria-hidden','true')
  weather.after(layer)
  pending={layer,direction,edge:Math.max(3,Math.min(26,(1-old.w/next.w)*50)),timer:setTimeout(clear,1350)}
  return true
 }
 function show(){
  const p=pending
  if(!p||p.animation)return
  if(reduced.matches||!p.layer.animate){clear();return}
  clearTimeout(p.timer)
  p.animation=p.layer.animate([
   {opacity:1,clipPath:'inset(0 0)'},
   {opacity:0,clipPath:p.direction==='open'?`inset(0 ${p.edge}%)`:'inset(0 5%)'}
  ],{duration:270,easing:'cubic-bezier(.20,.65,.25,1)',fill:'forwards'})
  p.animation.onfinish=()=>{if(pending===p)clear()}
  p.timer=setTimeout(clear,400)
 }
 for(const event of ['pointerdown','wheel','keydown'])city.parentElement.addEventListener(event,clear,{capture:true,passive:true})
 reduced.addEventListener?.('change',clear)
 return {start,show,clear}
}
