import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Pale standing figure by Jan Komárek; position read from the school lawn on
// ČÚZK imagery and checked against the school's unveiling photographs.
export const masarykStatue=Object.freeze({
 id:-170314,position:[-165.4,156.3],radius:.56,height:2.99,
 source:'https://www.stredni-skola.cz/Gallery?id=4142',
 history:'https://www.mks-letovice.cz/sites/default/files/stranky/aktualni-letovicky-zpravodaj/lz-a4-brezen-2025.pdf#page=11'
})
const facing=.17
const corners=(u,v,w,d,z)=>[[u-w,v-d,z],[u-w,v+d,z],[u+w,v+d,z],[u+w,v-d,z]]
const chamfer=(u,v,w,d,z)=>[
 [u-.74*w,v-d,z],[u-w,v-.69*d,z],[u-w,v+.69*d,z],[u-.74*w,v+d,z],
 [u+.74*w,v+d,z],[u+w,v+.69*d,z],[u+w,v-.69*d,z],[u+.74*w,v-d,z]
]
export function drawMasarykStatue(a){
 const {position:p,id}=masarykStatue,{s,point,visible,cam,zbuf,P,t}=a
 if(s<.7||!visible(...point(...p),8*s))return
 const base=cam.height(...p),y=point(...p,0,base)[1],elevation=(base-329)*RELIEF*s
 const cx=Math.cos(facing),cy=Math.sin(facing),faces=[]
 const project=([u,v,z])=>[...point(p[0]+u*cy+v*cx,p[1]-u*cx+v*cy,z,base),elevation+z*UP*s]
 const face=(local,fill)=>{
  const pts=local.map(project)
  faces.push({pts,fill,key:zbuf?.face(id,pts),depth:pts.reduce((n,[,v,z])=>n+v+z,0)/pts.length})
 }
 const layer=(lo,hi,palette,cap=false)=>{
  for(let i=0;i<lo.length;i++){const j=(i+1)%lo.length;face([lo[i],lo[j],hi[j],hi[i]],palette[i%palette.length])}
  if(cap)face(hi,palette[1])
 }
 const stone=['#81807a','#c9c6ba','#a7a69d','#92918b'],figure=['#9d9b91','#bbb7ab','#d4d0c4','#e5e0d2','#dad5c9','#c5c1b7','#adaaa2','#a5a197']
 const block=(u,v,w,d,z,h,pal)=>layer(corners(u,v,w,d,z),corners(u,v,w,d,z+h),pal,true)
 block(0,0,.53,.45,0,.11,stone)
 block(0,0,.365,.325,.11,.99,stone)
 block(0,0,.39,.347,1.10,.080,stone)
 block(0,0,.285,.23,1.18,.068,stone)
 for(const i of [-1,1]){
  const u=i*.119,v=i===1?.036:0
  layer(chamfer(u,v,.087,.139,1.247),chamfer(u,v,.076,.124,1.341),figure,true)
  layer(chamfer(u,v-.03,.077,.081,1.32),chamfer(u*.87,-.018,.107,.116,2.01),figure)
 }
 layer(chamfer(0,-.045,.22,.123,1.98),chamfer(0,-.021,.18,.133,2.23),figure)
 layer(chamfer(0,-.02,.18,.133,2.23),chamfer(0,-.028,.208,.125,2.62),figure)
 layer(chamfer(0,-.028,.208,.125,2.62),chamfer(0,-.025,.089,.092,2.71),figure,true)
 for(const i of [-1,1]){
  const u=i*.225
  layer(chamfer(u+i*.012,.025,.048,.045,2.123),chamfer(u,-.033,.061,.067,2.566),figure,true)
  layer(chamfer(u+i*.013,.035,.038,.03,2.026),chamfer(u+i*.011,.028,.046,.042,2.136),figure,true)
 }
 layer(chamfer(0,-.012,.075,.075,2.66),chamfer(0,-.012,.070,.075,2.777),figure)
 const low=chamfer(0,.026,.072,.077,2.746),mid=chamfer(0,.013,.092,.086,2.845)
 layer(low,mid,figure)
 layer(mid,chamfer(0,-.006,.082,.080,2.948),figure)
 layer(chamfer(0,-.006,.082,.080,2.948),chamfer(0,-.017,.051,.056,2.986),figure,true)
 if(s>3){
  face([[-.080,.100,2.628],[0,.112,2.468],[.072,.102,2.641]],'#eee9db')
  face([[-.054,.102,2.798],[0,.112,2.764],[.058,.102,2.800],[0,.119,2.820]],'#b2aca2')
  face([[-.024,.103,2.866],[.026,.100,2.863],[.013,.129,2.822]],'#e5dece')
 }
 faces.sort((a,b)=>a.depth-b.depth)
 a.add(y,()=>{
  for(const f of faces)a.paint(f.key,()=>a.poly(f.pts,mix(f.fill,P.shadow,t*.13),s>=1.45?mix('#574e48',P.ink??P.shadow,.28)+'c8':undefined,.105*s))
  if(!zbuf)for(const f of faces)a.hits.push([id,f.pts,y])
 })
}
