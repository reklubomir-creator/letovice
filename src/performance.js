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
