import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

export const fireStation={id:113989789,photos:[
 'https://d48-a.sdn.cz/d_48/c_img_m3_A/kQOIvbF2D1C2jWPceBvQnoE/0cd1.jpeg',
 'https://d48-a.sdn.cz/d_48/c_img_oV_A/kQOIvbF2D1C1XuFwzCA72gA/e962.jpeg'
]}
export const florian={
 id:-170396,position:[134.4,133.1],height:3.85,
 history:'https://www.letovice.net/file/723847#page=39',
 figure:'https://archiv.mks-letovice.cz/wp-content/uploads/ZPRAVODAJ-%C4%8Derven-2013.pdf#page=22'
}
// A cone on the small lawn, then distinct crowns outside the swept drill yard.
export const fireGardenTrees=[
 [128.9,130.2,2.1,true],[130,73,7.2,false],[139,76.5,7.7,false],
 [147,77,8.2,false],[153,82,7.5,false],[163,93,7.3,false],
 [166,114,6.6,false],[169,104,7.3,false],[173,93,7.2,false],[176,85,6.6,false],[178,76,6.4,false],[180,66,6.3,false],
]
export function drawFlorian(a){
 const {id,position:p}=florian,{s,visible,point,cam,zbuf,P,t}=a
 if(s<.75||!visible(...point(...p),6.2*s))return
 const base=cam.height(...p),Y=point(...p,0,base)[1],z0=(base-329)*RELIEF*s
 // Front of the pedestal and figure faces the street (south-southeast).
 const [dx,dy]=[.953,.303],faces=[]
 const at=([u,v,h])=>[...point(p[0]+u*dx-v*dy,p[1]+u*dy+v*dx,h,base),z0+h*UP*s]
 const face=(local,fill)=>{
  const pts=local.map(at)
  faces.push({pts,fill,key:zbuf?.face(id,pts),depth:pts.reduce((a,[,y,z])=>a+y+z,0)/pts.length})
 }
 const rock=['#9c9284','#c1b4a0','#b3a995','#8b8072'],coat=['#8c867d','#b0a698','#a59d90','#8f857a','#817970','#a69b90']
 const rect=(u,v,W,D,h)=>[[u-W,v-D,h],[u-W,v+D,h],[u+W,v+D,h],[u+W,v-D,h]]
 const bevel=(u,v,W,D,h)=>[
  [u-W,v-.5*D,h],[u-.55*W,v-D,h],[u+.55*W,v-D,h],[u+W,v-.5*D,h],
  [u+W,v+.5*D,h],[u+.55*W,v+D,h],[u-.55*W,v+D,h],[u-W,v+.5*D,h]
 ]
 const section=(A,B,pal,top=true)=>{
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length;face([A[i],A[j],B[j],B[i]],pal[i%pal.length])}
  if(top)face(B,pal[1])
 }
 const block=(u,v,W,D,h,H)=>section(rect(u,v,W,D,h),rect(u,v,W,D,H),rock)
 const form=(u,v,W,D,h,U,V,w,d,H)=>section(bevel(u,v,W,D,h),bevel(U,V,w,d,H),coat)
 block(0,0,.68,.57,0,.115)
 block(0,0,.54,.46,.115,.23)
 block(0,0,.42,.37,.23,.36)
 block(0,0,.337,.298,.36,1.94)
 block(0,0,.425,.375,1.94,2.05)
 block(0,0,.486,.418,2.05,2.17)
 block(0,0,.365,.325,2.17,2.23)
 const panel=(w,h)=>[[-w,.301,h],[w,.301,h],[w,.301,h+1.25],[-w,.301,h+1.25]]
 face(panel(.24,.57),'#82786b');face(panel(.205,.59),'#b2a48f')
 for(const u of [-.11,.12])form(u,.027,.077,.112,2.23,u,0,.085,.078,2.40)
 form(-.024,-.027,.255,.148,2.39,0,-.055,.173,.13,2.95)
 form(0,-.055,.173,.13,2.95,-.017,-.066,.21,.15,3.38)
 form(-.017,-.066,.21,.15,3.38,-.045,-.024,.075,.08,3.53)
 form(-.045,-.025,.074,.068,3.51,-.041,-.027,.087,.083,3.67)
 form(-.041,-.033,.105,.104,3.62,-.045,-.053,.074,.080,3.79)
 form(-.041,-.053,.074,.081,3.79,-.049,-.056,.045,.045,3.85)
 // Cape edge, arm down toward a vessel, and slender upright staff.
 face([[-.21,.025,3.34],[-.13,.098,2.98],[-.065,.105,3.26],[.01,.083,3.43]],'#b8afa0')
 form(-.22,.025,.067,.053,2.98,-.19,-.022,.066,.059,3.34)
 form(-.275,.12,.099,.085,2.81,-.258,.13,.077,.074,2.98)
 form(.276,.113,.048,.045,3.14,.193,-.014,.062,.060,3.37)
 section(rect(.30,.16,.020,.019,2.25),rect(.30,.16,.020,.019,3.74),['#83817b','#b1ab9f'])
 faces.sort((a,b)=>a.depth-b.depth)
 a.add(Y,()=>{
  for(const f of faces)a.paint(f.key,()=>a.poly(f.pts,mix(f.fill,P.shadow,.32*t),s>1.3?'#5c544e91':undefined,.064*s))
  if(!zbuf)for(const f of faces)a.hits.push([id,f.pts,Y])
 })
}
