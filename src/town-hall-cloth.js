import {mix} from './palette.js'
import {townHallFlags} from './town-row-front.js'
import {townRow} from './town-row-layout.js'

const colors=['#fffdf7','#d72732','#23498c']
const span=q=>[Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))]
const hoist=1.6,fly=2.4,step=fly/8
export const euStars=Array.from({length:12},(_,i)=>{
 const a=i*Math.PI/6,center=[fly/2+Math.sin(a)*hoist/3,hoist/2-Math.cos(a)*hoist/3]
 return Array.from({length:10},(_,k)=>{
  const t=k*Math.PI/5,r=hoist/18*(k%2?(.382):1)
  return [center[0]+Math.sin(t)*r,center[1]-Math.cos(t)*r]
 })
})
// Subdivide an outline at the depth mesh columns, but fill it once. Canvas
// anti-aliasing otherwise exposes the background between opaque strips.
function clothOutline(vertices,sample){
 return vertices.flatMap(([u,z],i)=>{
  const [v,w]=vertices[(i+1)%vertices.length],cuts=[]
  for(let j=1;j<8;j++){
   const k=j*step
   if(k>Math.min(u,v)+1e-8&&k<Math.max(u,v)-1e-8)cuts.push(k)
  }
  if(v<u)cuts.reverse()
  return [sample(u,z),...cuts.map(k=>sample(k,z+(w-z)*(k-u)/(v-u)))]
 })
}
export function flagCloth(sample,time,strength,kind='cz'){
 const at=(u,z)=>sample(u,z,time,strength)
 const fill=points=>clothOutline(points,at)
 const outline=fill([[0,0],[fly,0],[fly,hoist],[0,hoist]])
 const bands=kind==='eu'?[outline,...euStars.map(fill)]:[
  outline,
  fill([[0,hoist/2],[fly,hoist/2],[fly,hoist],[0,hoist]]),
  fill([[0,0],[fly/2,hoist/2],[0,hoist]]),
 ]
 const strips=Array.from({length:8},(_,i)=>{
  const l=i*step,r=(i+1)*step
  return [at(l,0),at(r,0),at(r,hoist),at(l,hoist)]
 })
 return {outline,bands,strips}
}
function affineDepth(A,B,D,u,v,w){
 const dx=B[0]-A[0],dy=B[1]-A[1],ex=D[0]-A[0],ey=D[1]-A[1],det=dx*ey-dy*ex
 if(Math.abs(det)<.01)return null
 const k=((v-u)*ey-(w-u)*dy)/det,m=((w-u)*dx-(v-u)*ex)/det
 return (x,y)=>u+(x-A[0])*k+(y-A[1])*m
}
// Pick the frontmost depth if a wind fold projects across another strip.
export function flagScreenDepth(strips){
 return (x,y)=>{
  let depth=-Infinity,nearest=-Infinity,gap=Infinity
  for(const {q,rect,ground} of strips){
   const d=Math.max(rect[0]-x,0,x-rect[2])**2+Math.max(rect[1]-y,0,y-rect[3])**2
   if(d<=gap){if(d<gap){gap=d;nearest=-Infinity}nearest=Math.max(nearest,ground(x,y))}
   if(d>0)continue
   let pos=false,neg=false
   for(let i=0;i<4;i++){
    const [u,v]=q[i],[U,V]=q[(i+1)%4]
    const cross=(U-u)*(y-v)-(V-v)*(x-u)
    if(cross>1e-6)pos=true
    if(cross< -1e-6)neg=true
   }
   if(!pos||!neg)depth=Math.max(depth,ground(x,y))
  }
  return depth===-Infinity?nearest:depth
 }
}

export function animatedTownHallFlags(M,b){
 if(!b)return null
 const cfg=townRow.get(b.id),r=b.rings[0],flags=townHallFlags(r,cfg.H),{c}=M
 return time=>{
  const {z,w,h}=M
  if(z<.85)return
  const level=M.cam.height(b.x,b.y)
  const project=([x,y,e])=>{
   const [u,v]=M.cam.proj(x,y,e,level)
   return [(u-M.u)*z+w/2,(v-M.v)*z+h/2]
  }
  if(!M.view?.depth&&project([...r[cfg.front],0])[0]-project([...r[cfg.front+1],0])[0]<.16)return
  const [u,v]=project([b.x,b.y,cfg.H*.7])
  if(u < -30*z||u > w+30*z||v < -30*z||v > h+30*z)return
  const strength=M.config.motion ? .25 : 0
  const tint=k=>mix(k,'#182536',.10+.16*M.t),pal=colors.map(tint),eu=['#003399','#ffcc00'].map(tint)
  for(const flag of flags){
   const {outline,bands,strips}=flagCloth(flag.sample,time,strength,flag.kind)
   const rect=span(outline.map(project))
   if(rect[2]<0||rect[0]>=w||rect[3]<0||rect[1]>=h)continue
   let front=-Infinity
   const planes=strips.map(strip=>{
    const q=strip.map(project),depths=strip.map(([x,y])=>M.depthY(x,y)),d=Math.max(...depths)
    front=Math.max(front,d)
    return {q,rect:span(q),ground:affineDepth(q[0],q[1],q[3],depths[0],depths[1],depths[3])??(()=>d)}
   })
   c.save()
   M.clipStatic?.(front,rect[0]-1,rect[1]-1,rect[2]+1,rect[3]+1,flagScreenDepth(planes))
   for(const [i,band] of bands.entries()){
    if(!band.length)continue
    c.fillStyle=flag.kind==='eu'?eu[i===0?0:1]:pal[i];c.beginPath()
    for(const [j,p] of band.entries()){const [x,y]=project(p);if(j===0)c.moveTo(x,y);else c.lineTo(x,y)}
    c.closePath();c.fill()
   }
   c.restore()
  }
 }
}
