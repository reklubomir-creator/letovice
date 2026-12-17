import {geo,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Position from the Czech Academy of Sciences memorial catalogue. Dimensions
// and the front's orientation are modelled from photographs and the park path.
export const havelBust={
 id:-170306,position:geo([16.572125278,49.546367778]),height:2.28,radius:.52
}
const facing=.22,forward=[Math.cos(facing),Math.sin(facing)]
const toWorld=(u,v)=>{
 const [x,y]=havelBust.position,[nx,ny]=forward
 return [x+ny*u+nx*v,y-nx*u+ny*v]
}
// The user's panorama places the park tree behind and to the right of the bust.
export const havelParkTree={position:toWorld(1.7,-4.7),height:5.6,trunkRadius:.4}
// Replace the two conflicting generated trees with the one positioned from the photo.
export const isReplacedHavelParkTree=(x,y)=>(x===-160&&y===34)||(x===-153&&y===36)
const rectangle=(w,d,v,z)=>[[-w,v-d,z],[-w,v+d,z],[w,v+d,z],[w,v-d,z]]
const stone=['#8a8b8b','#9c9b96','#b5b4ac','#787d82']
const bronze=['#514438','#77614e','#84725a','#483d32']

export function drawHavelPaving(a){
 const {point,poly,visible,s,P}=a
 if(!visible(...point(...havelBust.position),7*s))return
 const slab=(w,d,v,color)=>poly(rectangle(w,d,v,0).map(([u,k])=>point(...toWorld(u,k))),color)
 slab(.77,.74,0,mix('#b1b1aa',P.snow,.30))
 for(const [w,v] of [[1.12,1.05],[1.36,1.83],[1.56,2.61],[1.72,3.39]]){
  slab(w,.24,v,mix('#b4b1a6',P.snow,.63))
 }
}

export function drawHavelBust(a){
 const {cam,point,s,t,P,poly,add,visible,zbuf}=a,{position,id,height}=havelBust
 const base=cam.height(...position),[x,y]=point(...position,0,base)
 if(!visible(x,y,(height+1)*s)||s<.75)return
 const elevation=(base-329)*RELIEF*s
 const project=([u,v,z])=>[...point(...toWorld(u,v),z,base),elevation+z*UP*s]
 const faces=[]
 const face=(local,color,detail)=>{
  const pts=local.map(project)
  faces.push({pts,color,detail,key:zbuf?.face(id,pts),depth:pts.reduce((n,[,v,z])=>n+v+z,0)/pts.length})
 }
 const layer=(lower,upper,colors,details={})=>{
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   face([lower[i],lower[j],upper[j],upper[i]],colors[i],details[i])
  }
 }
 const foot=rectangle(.49,.43,0,.105),columnTop=rectangle(.235,.205,0,1.63)
 layer(rectangle(.49,.43,0,0),foot,stone)
 face(foot,'#b9b8b1')
 layer(rectangle(.235,.205,0,.105),columnTop,stone)
 face(columnTop,'#b1b0aa')
 const shoulders=rectangle(.49,.227,0,1.67),collar=rectangle(.186,.155,-.008,1.94)
 const chin=rectangle(.132,.126,.041,1.94),temples=rectangle(.160,.142,.019,2.18)
 const crown=rectangle(.108,.105,-.023,height)
 const heart=(u,v)=>project([u,.198,v])
 const drawHeart=()=>{
  if(s<3)return
  poly([[.22,1.745],[.162,1.803],[.174,1.844],[.219,1.839],[.253,1.858],[.283,1.831],[.278,1.792]].map(([u,v])=>heart(u,v)),t>.5?'#ef5c55':'#a8272b')
 }
 const portrait=()=>{
  if(s<7)return
  const front=(u,v,z)=>project([u,v,z])
  poly([front(-.106,.168,2.123),front(-.039,.168,2.123),front(-.037,.169,2.101),front(-.103,.169,2.101)],'#352c26')
  poly([front(.042,.168,2.123),front(.105,.168,2.123),front(.105,.169,2.101),front(.04,.169,2.101)],'#352c26')
  poly([front(.008,.170,2.126),front(.043,.185,2.037),front(-.037,.180,2.039)],'#9b8265')
  poly([front(-.078,.169,2.026),front(.080,.169,2.026),front(.058,.169,1.998),front(-.057,.169,1.998)],'#3e322a')
 }
 layer(shoulders,collar,bronze,{1:drawHeart})
 // The shoulders remain visible around the head's narrower cross-section.
 face(collar,'#675441')
 layer(chin,temples,bronze,{1:portrait})
 layer(temples,crown,['#493e33','#695442','#6a5947','#3e352c'])
 face(crown,'#6f5f4e')
 faces.sort((a,b)=>a.depth-b.depth)
 add(y,()=>{
  for(const f of faces)a.paint(f.key,()=>{
   poly(f.pts,mix(f.color,P.shadow,t*.26),P.ink,.055*s)
   f.detail?.()
  })
  if(!zbuf)a.hits.push([id,[[x-.58*s,y],[x-.58*s,y-height*UP*s],[x+.58*s,y-height*UP*s],[x+.58*s,y]],y])
 })
}
