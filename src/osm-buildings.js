import {geo,clamp} from './geo.js'
export function metres(value){
 if(typeof value!=='string'||!/^\s*\d+(?:\.\d+)?\s*(?:m)?\s*$/.test(value))return null
 const v=parseFloat(value)
 return v>0&&v<=150?v:null
}
export function storeys(value){
 if(typeof value!=='string'||!/^\d+$/.test(value))return null
 const v=Number(value)
 return v>=1&&v<=40?v:null
}
// The existing renderer's wall direction is q -> p. Only exact OSM
// building-node links are used, with a small tolerance for simplified rings.
export function mappedEntrances(ring,entrances){
 const edges={}
 for(const e of entrances||[]){
  if(!Array.isArray(e.coord)||e.coord.length!==2||!e.coord.every(Number.isFinite))continue
  const pos=geo(e.coord)
  let best
  for(let j=0;j<ring.length;j++){
   const p=ring[j],q=ring[(j+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1],len=Math.hypot(dx,dy)
   if(len<1.6)continue
   const t=clamp(((pos[0]-q[0])*dx+(pos[1]-q[1])*dy)/(len*len),0,1)
   const gap=Math.hypot(pos[0]-q[0]-dx*t,pos[1]-q[1]-dy*t)
   if(gap<=1.2&&t*len>=.45&&(1-t)*len>=.45&&(!best||gap<best.gap))best={j,t,gap}
  }
  if(best){const a=edges[best.j]??=[];if(!a.some(v=>Math.abs(v-best.t)<.025))a.push(best.t)}
 }
 return Object.keys(edges).length?edges:null
}
export function gabledRoof(rings,orientation){
 if(rings.length!==1||rings[0].length!==4)return null
 const r=rings[0],v=r.map((p,i)=>{const q=r[(i+1)%4];return [q[0]-p[0],q[1]-p[1]]}),len=v.map(p=>Math.hypot(...p))
 if(len.some(l=>l<2)||v.some((p,i)=>Math.abs(p[0]*v[(i+1)%4][0]+p[1]*v[(i+1)%4][1])/(len[i]*len[(i+1)%4])>.05)||Math.abs(len[0]-len[2])>.25||Math.abs(len[1]-len[3])>.25)return null
 let i=len[0]>=len[1]?0:1
 if(orientation==='across')i=1-i
 const [a,b,c,d]=[0,1,2,3].map(j=>r[(i+j)%4]),mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2]
 const z=Math.min(8.7,Math.hypot(d[0]-a[0],d[1]-a[1])*.36)
 const xyz=[...a,0,...b,0,...c,0,...d,0,...mid(a,d),z,...mid(b,c),z].map(n=>n*10)
 return [xyz,[[0,1,5,4],[2,3,4,5],[3,0,4],[1,2,5]]]
}
export function buildingAttributes(b,entry,protectedModel=false){
 if(!entry||protectedModel)return null
 const t=entry.attributes||{},levels=storeys(t['building:levels']),height=metres(t.height),roofHeight=metres(t['roof:height'])
 let mesh=null,flat=null
 if(t['roof:shape']==='flat'){flat=true;mesh=[]}
 if(t['roof:shape']==='gabled'){
  // A mapped arbitrary bearing needs a more general roof mesher; don't guess.
  if(!t['roof:direction'])mesh=gabledRoof(b.rings,t['roof:orientation'])
  if(mesh)flat=false
 }
 if(t['roof:shape']==='hipped'&&b.roof?.length){mesh=b.roof;flat=false}
 const roof=mesh??b.roof
 const rawRise=roof?.[0]?.reduce((max,n,i)=>i%3===2?Math.max(max,n*.1):max,0)||0
 const explicitRise=roofHeight!==null&&roofHeight<=25&&(height===null||height-roofHeight>=1.8)?roofHeight:null
 let rise=flat===true?0:rawRise?explicitRise??Math.min(8.7,rawRise*.735):0
 // Explicit total height includes the roof; never add the roof twice.
 const wall=height!==null&&height-rise>=1.8?height-rise:null
 const entrances=mappedEntrances(b.rings[0],entry.entrances)
 return {levels,wall,mesh,flat,scale:rawRise&&rise>0?rise/rawRise:null,entrances}
}
