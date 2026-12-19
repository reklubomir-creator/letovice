import {geo,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Position from the Czech Academy of Sciences memorial catalogue. Dimensions
// and the front's orientation are modelled from photographs and the park path.
export const havelBust={
 id:-170306,position:geo([16.572125278,49.546367778]),height:2.30,radius:.54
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
const chamfer=(w,d,y,z,k=.18)=>[
 [-w*(1-k),y-d,z],[-w,y-d*(1-k),z],[-w,y+d*(1-k),z],[-w*(1-k),y+d,z],
 [w*(1-k),y+d,z],[w,y+d*(1-k),z],[w,y-d*(1-k),z],[w*(1-k),y-d,z]
]
const stone=['#757d83','#a3a9aa','#92999d','#747d82']
const bronze=['#49433b','#5b5042','#6e6051','#827260','#827260','#6d5e51','#574d43','#49433b']
// Photo/orthophoto interpretation, metres relative to the pedestal.
// Each pale stone band is separated by grass, not a fully paved plaza.
export const havelQuoteSlabs=[
 [-.2,.93,2.4,.51],[-.10,1.96,2.85,.54],[.02,3.04,3.25,.51],[.18,4.14,3.54,.59],[.28,5.25,3.72,.53]
]
export const havelParkBenches=[
 {u:2.90,v:-5.75,length:3.26},
 {u:-2.34,v:-4.7,length:3.00}
].map(b=>({...b,position:toWorld(b.u,b.v),ring:rectangle(b.length/2,.27,b.v,0).map(([u,v])=>toWorld(u+b.u,v))}))

export function drawHavelPaving(a){
 const {point,poly,line,visible,s,P}=a
 if(!visible(...point(...havelBust.position),16*s)||s<.47)return
 const p=(u,v)=>point(...toWorld(u,v))
 const ink=mix('#5f6770',P.shade,.54)
 const slab=(u,w,d,v,color)=>poly(rectangle(w,d,v,0).map(([x,k])=>p(x+u,k)),color,mix(P.edge,P.snow,.66),Math.max(.4,.1*s))
 slab(0,.63,.54,0,mix('#afb4b6',P.snow,.57))
 for(const [j,[u,v,w,d]] of havelQuoteSlabs.entries()){
  slab(u,w/2,d/2,v,mix(P.pave,P.snow,.52))
  if(s<3.6)continue
  // Small engraved strokes are symbolic, not a fabricated quotation.
  for(const [k,l] of [1,.82,.59].entries()){
   const row=v+(k-1)*.112,half=(.28+(j%3)*.10)*l
   line([p(u-half,row),p(u+half,row)],ink,Math.max(.4,.028*s),[.11*s,.07*s])
  }
 }
}

function havelMesh(a,position,id=0){
 const {cam,point,s,t,P,poly,add,zbuf}=a
 const base=cam.height(...position),y=point(...position,0,base)[1],elevation=(base-329)*RELIEF*s
 const project=([u,v,z])=>[...point(...toWorld(u,v),z,base),elevation+z*UP*s]
 const faces=[]
 const face=(local,color,detail)=>{
  const pts=local.map(project)
  faces.push({pts,color,detail,key:zbuf?.face(id,pts),depth:pts.reduce((n,[,v,z])=>n+v+z,0)/pts.length})
 }
 const layer=(lower,upper,colors,details={})=>{
  for(let i=0;i<lower.length;i++){
   const j=(i+1)%lower.length
   face([lower[i],lower[j],upper[j],upper[i]],colors[i%colors.length],details[i])
  }
 }
 const block=(u,w,d,v,z,h,colors)=>{
  const at=Z=>rectangle(w,d,v,Z).map(([x,y,z])=>[u+x,y,z])
  layer(at(z),at(z+h),colors)
  face(at(z+h),colors[1]||colors[0])
 }
 const finish=()=>{
  faces.sort((a,b)=>a.depth-b.depth)
  add(y,()=>{
   for(const f of faces)a.paint(f.key,()=>{
    poly(f.pts,mix(f.color,P.shadow,t*.27),undefined,0)
    f.detail?.()
   })
   if(id&&!zbuf)for(const f of faces)a.hits.push([id,f.pts,y])
  })
 }
 return {project,face,layer,block,finish}
}

export function drawHavelBust(a){
 const {point,s,t,poly,line,visible}=a,{position,id}=havelBust
 if(!visible(...point(...position),10*s)||s<.75)return
 const {project,face,layer,block,finish}=havelMesh(a,position,id)
 block(0,.54,.49,0,.005,.094,['#8d9297','#bdc1c6','#a5abb0','#808990'])
 block(0,.226,.208,0,.10,1.53,stone)
 const shoulders=chamfer(.476,.217,0,1.65,.24),chest=chamfer(.395,.171,-.002,1.89,.23)
 const neck=chamfer(.141,.136,-.012,2.00,.20)
 const chin=chamfer(.124,.132,.031,1.963,.24),faceMid=chamfer(.156,.158,.012,2.145,.32)
 const temples=chamfer(.158,.141,-.002,2.235,.32),crown=chamfer(.112,.111,-.024,2.30,.43)
 const cp=(u,v,z)=>project([u,v,z])
 const chestDetail=()=>{
  if(s<2.8)return
  const patina='#51473d'
  const flatX=(x,z)=>cp(x,.209-(z-1.66)*.19,z)
  const shirt=(ps,c)=>poly(ps.map(([x,z])=>flatX(x,z)),c)
  const crease=pts=>line(pts.map(([x,z])=>flatX(x,z)),patina,Math.max(.4,.032*s))
  crease([[-.17,1.83],[-.07,1.77],[-.025,1.85]])
  crease([[.08,1.85],[.026,1.77],[.008,1.69]])
  if(s>7)for(const x of [-.26,-.21,-.16,-.105,.09,.135,.18,.275])crease([[x,1.67],[x+.013,1.768]])
  shirt([[.245,1.705],[.174,1.756],[.165,1.797],[.201,1.827],[.242,1.803],[.276,1.831],[.310,1.804],[.309,1.765]],t>.56?'#f05d58':'#a63231')
 }
 const faceDetail=()=>{
  if(s<5.4)return
  const f=(u,z)=>cp(u,.169,z)
  for(const x of [-.063,.058])line([f(x-.028,2.149),f(x+.027,2.151)],'#463e35',.045*s)
  poly([f(-.009,2.147),cp(.019,.200,2.072),f(-.036,2.078)],'#998575')
  line([f(-.052,2.018),f(0,2.014),f(.044,2.027)],'#4a3e34',.038*s)
 }
 layer(shoulders,chest,bronze,{3:chestDetail})
 layer(chest,neck,bronze)
 face(neck,'#7c6a5a')
 layer(chin,faceMid,bronze,{3:faceDetail})
 layer(faceMid,temples,bronze)
 layer(temples,crown,['#453e35','#50473c','#695d50','#776a5d'])
 face(crown,'#75675a')
 finish()
}

export function drawHavelBenches(a){
 const {point,visible,s,P}=a
 if(s<.75)return
 for(const {u,v,length,position} of havelParkBenches){
  if(!visible(...point(...position),4*s))continue
  const {face,block,finish}=havelMesh(a,position)
  const n=8,r=.174,mid=.46,ends=[u-length/2,u+length/2]
  const end=x=>Array.from({length:n},(_,i)=>[x,v+r*Math.cos(i*2*Math.PI/n),mid+r*Math.sin(i*2*Math.PI/n)])
  const [A,B]=ends.map(end)
  for(const side of [-.37,.37])block(u+side*length,.068,.142,v,0,.40,['#67737d','#8a959a','#72818a','#65727e'])
  for(let i=0;i<n;i++){
   const j=(i+1)%n,top=(A[i][2]+A[j][2])/2>mid+.12
   face([A[i],A[j],B[j],B[i]],top?mix(P.snow,'#79504a',.28):i<n/2?'#965b51':'#75473e')
  }
  face(A,'#89564a');face(B,'#89564a')
  finish()
 }
}
