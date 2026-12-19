export function walkerIndex(size=6){
 const cells=new Map(),entries=new Map()
 const keys=(p,r)=>{
  const out=[]
  for(let x=Math.floor((p[0]-r)/size);x<=Math.floor((p[0]+r)/size);x++)
   for(let y=Math.floor((p[1]-r)/size);y<=Math.floor((p[1]+r)/size);y++)out.push(x+':'+y)
  return out
 }
 function remove(o){
  for(const k of entries.get(o)||[]){const c=cells.get(k);c?.delete(o);if(!c?.size)cells.delete(k)}
  entries.delete(o)
 }
 function put(o){
  remove(o)
  const ks=keys(o.p,o.r||0);entries.set(o,ks)
  for(const k of ks){if(!cells.has(k))cells.set(k,new Set());cells.get(k).add(o)}
 }
 function nearby(p,r,except){
  const found=new Set()
  for(const k of keys(p,r))for(const o of cells.get(k)||[])if(o!==except)found.add(o)
  return [...found]
 }
 return {put,remove,nearby}
}
export function forestStart(points,minY){
 let lo=0,hi=points.length/2
 while(lo<hi){const m=(lo+hi)>>1;if(points[m*2+1]<minY)lo=m+1;else hi=m}
 return lo*2
}
export function animationDue(elapsed,interval){return elapsed>=interval-1.5}
export function animationInterval(cost,current){
 if(cost>13)return 1000/30
 if(cost<8)return 1000/60
 return current
}

// A baked scene is useful only when it covers the *entire* target viewport.
export function sceneWaiting(spec,view){
 if(!spec)return true
 const {u,v,w,h,z,q,future}=view
 const scale=z/spec.s
 return spec.q!==q||spec.future!==future||
  Math.abs(spec.u-u)*z+w/2>spec.w*scale/2||
  Math.abs(spec.v-v)*z+h/2>spec.h*scale/2
}
// Once the camera settles, an old angle cannot be repainted. Show a quick
// frame at the final angle before refining it at full resolution.
export function previewScene(spec,view,active){
 return !!spec&&(active||spec.q!==view.q&&spec.future===view.future&&spec.width===view.w&&spec.height===view.h)
}
// Keep preview frames small. Overscan covers the predicted pan without
// allocating another full-resolution image, depth buffer and pick grid.
export function sceneRequest(view,preview,previewCost=0,pan=[0,0],mousePan=false,touchRotation=false){
 const {w,h,z,ratio}=view
 const scale=preview?ratio*Math.min(.66,780/Math.max(w,h))*Math.max(.55,Math.min(1,Math.sqrt(100/Math.max(100,previewCost)))):ratio
 // The next two-finger rotation cannot reuse the old bearing's outer area.
 const compact=preview&&touchRotation
 const xMargin=compact?1.13:preview?1.38:1.41,yMargin=compact?1.13:preview?1.42:1.49
 const width=Math.ceil(w*scale*xMargin),height=Math.ceil(h*scale*yMargin)
 const bound=(n,m)=>Math.max(-m,Math.min(m,n))
 const marginDivisor=mousePan?3:4
 return {...view,preview,width:w,height:h,zoom:z,w:width,h:height,s:z*scale,
  u:compact?view.u:view.u+bound(pan[0],(xMargin-1)*w/(marginDivisor*z)),v:compact?view.v:view.v+bound(pan[1],(yMargin-1)*h/(marginDivisor*z))}
}
// Estimate where a mouse drag will be when the worker finishes, not just next frame.
export function mousePanLead(u,v,prior,now,cost){
 const dt=now-prior.now
 if(dt<=0||dt>=120)return [0,0]
 const factor=Math.max(34,Math.min(170,(cost||120)+18))/Math.max(dt,8)
 return [(u-prior.u)*factor,(v-prior.v)*factor]
}
// Request the exact landing angle only when the current tween is likely to
// finish while the worker is preparing this one frame. Never snap the camera.
export function rotationPreviewAngle(turn,now,cost=0,repeatingArrow=false){
 // A held arrow advances the target again before this tween can land.
 if(!turn||repeatingArrow)return null
 const remaining=turn.start+turn.duration-now
 const lead=Math.max(70,Math.min(190,(cost||115)+23))
 return remaining>0&&remaining<=lead?((turn.to%4)+4)%4:null
}
export function easedPhase(now,start,duration){
 const f=Math.max(0,Math.min(1,(now-start)/duration))
 return {f,m:1-(1-f)**3}
}
// Bound simulation work after an expensive render or a browser pause.
// Never compensate by moving through obstacles in one oversized step.
export function trafficStep(elapsed){return Number.isFinite(elapsed)&&elapsed>=0&&elapsed<=15?Math.min(elapsed,.12):0}
export function hitGrid(hits,size=64){
 const cells=new Map(),key=(x,y)=>Math.floor(x/size)+':'+Math.floor(y/size)
 for(const hit of hits){
  let x=Infinity,y=Infinity,X=-Infinity,Y=-Infinity
  for(const [a,b] of hit[1]){x=Math.min(x,a);y=Math.min(y,b);X=Math.max(X,a);Y=Math.max(Y,b)}
  for(let i=Math.floor(x/size);i<=Math.floor(X/size);i++)for(let j=Math.floor(y/size);j<=Math.floor(Y/size);j++){
   const k=i+':'+j
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(hit)
  }
 }
 return (x,y)=>cells.get(key(x,y))||[]
}
export function screenBounds(points,padding=2){
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
 for(const [x,y] of points){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y)}
 return [left-padding,top-padding,right+padding,bottom+padding]
}
