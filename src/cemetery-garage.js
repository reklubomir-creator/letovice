import {mix} from './palette.js'

// Pod Kostelem: the elongated building immediately west of the cemetery gate.
// August 2026 Street View shows a low, yellow-beige garage/service building,
// reddish-brown doors and a small window at the eastern end. Its western
// portion is hidden by greenery; do not infer further doors or storeys.
export const cemeteryGarage={id:113988583,wall:'#c8b58c',roof:'#8e8174',eaves:3.05,levels:1,doorEdge:3,doors:[14.0,17.1,20.2],window:23.05}
export const cemeteryGarageSpec=[cemeteryGarage.wall,cemeteryGarage.roof,cemeteryGarage.levels,cemeteryGarage.eaves,'garage']
export function paintCemeteryGarage(a,b,f,{L,h,shade}){
 const g=cemeteryGarage
 if(b.id!==g.id)return false
 const {c,s,P,box}=a,up=h/(g.eaves*s),tint=col=>mix(col,P.shadow,shade)
 const R=(x,z,w,d,col)=>box(x*s,-z*s*up,w*s,d*s*up,tint(col))
 c.save();a.path(f.outline);c.clip()
 // All walls retain the surveyed low concrete fascia, not residential windows.
 R(0,.18,L/s,.18,'#9b8e76')
 R(0,g.eaves,L/s,.15,'#605e53')
 if(f.j===g.doorEdge){
  // The door positions are measured approximately from the visible frontage.
  for(const x of g.doors){
   R(x-1.22,2.38,2.44,2.38,'#76615a')
   R(x-1.13,2.28,2.26,2.28,'#895f60')
   R(x-.035,2.28,.07,2.28,'#61464a')
   if(s>1.3){
    R(x-1.02,2.18,.06,2.08,'#956f6c')
    R(x+1.00,2.18,.06,2.08,'#956f6c')
    R(x+.10,1.08,.14,.08,'#454144')
   }
  }
  R(g.window-.54,2.20,1.08,1.26,'#6f6954')
  R(g.window-.47,2.13,.94,1.12,'#45494a')
 }
 c.restore();return true
}

// Street View (August 2026) confirms one open green skip, behind dark
// perforated metal screens directly east of the garage near the cemetery gate.
// Footprint is estimated from the matching orthophoto, not a survey.
export const cemeteryContainer={p:[248.6,-251.2],angle:-.49,length:4.15,width:1.9,height:1.8,screenLength:5.3,screenWidth:3.6,screenHeight:1.65}
export function cemeteryContainerPoint(u,v){
 const {p,angle}=cemeteryContainer;return [p[0]+u*Math.cos(angle)-v*Math.sin(angle),p[1]+u*Math.sin(angle)+v*Math.cos(angle)]
}
export function drawCemeteryContainer(a){
 const {point,cam,s,P,t,zbuf,poly,line,add,visible}=a,o=cemeteryContainer
 if(s<.55||!visible(...point(...o.p),s*10))return
 const base=cam.height(...o.p),project=([u,v,z])=>point(...cemeteryContainerPoint(u,v),z,base),faces=[]
 const shade=(col,k=0)=>mix(col,P.shadow,t*.23+k)
 const face=(coords,col,edge=null,detail=null)=>{
  const vs=coords.map(project),depth=coords.reduce((n,[u,v,z])=>n+project([u,v,0])[1],0)/coords.length
  const key=zbuf?.face(0,vs.map((q,i)=>[...q,((base-329)*.68+coords[i][2]*.89)*s]))
  faces.push({vs,col,edge,key,detail,depth})
 }
 const w=o.length/2,d=o.width/2,h=o.height,bottom=.18
 const sides=[[-w,-d],[w,-d],[w,d],[-w,d]]
 // The skip is open from above; show an inset floor, not a solid roof.
 for(let i=0;i<4;i++){
  const A=sides[i],B=sides[(i+1)%4],a0=A.map(x=>x*.81),b0=B.map(x=>x*.81)
  face([[...a0,bottom],[...b0,bottom],[...B,h],[...A,h]],shade('#26754a',i%2*.16),shade('#20553a',.1))
 }
 face(sides.map(p=>[p[0]*.78,p[1]*.78,bottom+.03]),shade('#426b4e',.16))
 // Narrow top rim and visible steel reinforcing rails.
 for(let i=0;i<4;i++){
  const A=sides[i],B=sides[(i+1)%4],A1=A.map(x=>x*.96),B1=B.map(x=>x*.96)
  face([[...A,h],[...B,h],[...B1,h],[...A1,h]],shade('#398d56'))
 }
 const W=o.screenLength/2,D=o.screenWidth/2,H=o.screenHeight
 const fence=(A,B)=>{
  const ps=[[...A,.08],[...B,.08],[...B,H],[...A,H]]
  face(ps,shade('#54564e'),shade('#313a36'),()=>{
   if(s<2)return
   for(let j=1;j<=4;j++){
    const z=.20+j*.28
    const q=project([...A,z]),r=project([...B,z]);line([q,r],shade('#7b8175'),.055*s)
   }
  })
 }
 // Three sides with separate two-leaf road-facing gate (east end).
 fence([-W,-D],[-W,D]);fence([-W,-D],[W,-D]);fence([-W,D],[W,D])
 fence([W,-D],[W,-.025]);fence([W,.025],[W,D])
 faces.sort((f,g)=>f.depth-g.depth)
 add(point(...o.p)[1],()=>{for(const f of faces)a.paint(f.key,()=>{poly(f.vs,f.col,f.edge,.10*s);f.detail?.()})})
}
