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
function clipU(polygon,edge,keep){
 const out=[]
 for(let i=0;i<polygon.length;i++){
  const a=polygon[i],b=polygon[(i+1)%polygon.length],A=keep*(a[0]-edge)>=0,B=keep*(b[0]-edge)>=0
  if(A)out.push(a)
  if(A!==B)out.push([edge,a[1]+(b[1]-a[1])*(edge-a[0])/(b[0]-a[0])])
 }
 return out
}
const euStarStrips=Array.from({length:8},(_,i)=>euStars.map(p=>clipU(clipU(p,i*step,1),(i+1)*step,-1)).filter(p=>p.length>2))
export function flagCloth(sample,time,strength,kind='cz'){
 // Eight strips keep each small surface approximately planar for depth.
 return Array.from({length:8},(_,i)=>{
  const l=i*step,r=(i+1)*step,at=(u,z)=>sample(u,z,time,strength)
  const A=at(l,0),B=at(r,0),C=at(r,hoist),D=at(l,hoist),outline=[A,B,C,D]
  if(kind==='eu')return {outline,bands:[outline,...euStarStrips[i].map(p=>p.map(([u,z])=>at(u,z)))]}
  const E=at(l,hoist/2),F=at(r,hoist/2),bands=[[A,B,F,E],[E,F,C,D]]
  if(i<4)bands.push([at(l,l*2/3),at(r,i===3?.8:r*2/3),at(r,i===3?.8:hoist-r*2/3),at(l,hoist-l*2/3)])
  return {outline,bands}
 })
}
function affineDepth(A,B,D,u,v,w){
 const dx=B[0]-A[0],dy=B[1]-A[1],ex=D[0]-A[0],ey=D[1]-A[1],det=dx*ey-dy*ex
 if(Math.abs(det)<.01)return null
 const k=((v-u)*ey-(w-u)*dy)/det,m=((w-u)*dx-(v-u)*ex)/det
 return (x,y)=>u+(x-A[0])*k+(y-A[1])*m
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
  for(const flag of flags)for(const {outline,bands} of flagCloth(flag.sample,time,strength,flag.kind)){
   const q=outline.map(project),rect=span(q)
   if(rect[2]<0||rect[0]>=w||rect[3]<0||rect[1]>=h)continue
   const depths=outline.map(([x,y])=>M.depthY(x,y))
   const ground=affineDepth(q[0],q[1],q[3],depths[0],depths[1],depths[3])
   c.save()
   M.clipStatic?.(Math.max(...depths),rect[0]-1,rect[1]-1,rect[2]+1,rect[3]+1,ground)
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
