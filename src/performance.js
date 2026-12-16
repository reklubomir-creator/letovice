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

// A baked scene and its dynamic sprites must use the same camera pose.
export function sceneWaiting(spec,view){
 if(!spec)return true
 const {u,v,w,h,z,q,future}=view
 return spec.q!==q||spec.future!==future||Math.abs(spec.u-u)*z>w*.76||Math.abs(spec.v-v)*z>h*.76||z/spec.s*spec.w<w*.61||z/spec.s*spec.h<h*.61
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
