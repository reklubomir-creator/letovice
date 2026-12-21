import {UP,RELIEF} from './geo.js'
import {mix} from './palette.js'

// U Koupaliště 547/8. Street View August 2026: low street eaves, masonry
// plinth, two windows in the western gable, and a long recessed roof dormer.
export const poolRestaurant={
 id:69728087,annex:69728115,wall:'#e9d8a6',roof:'#777674',levels:1,eaves:3.85,
 annexWall:'#d9d3ba',annexRoof:'#d7d9d6',annexEaves:3.15,roofScale:.60,
 westGableEdge:6,streetEdge:7,
 streetSource:'https://www.google.com/maps/@?api=1&map_action=pano&pano=pxvHWMc38oEWV2lPRYMBTA&heading=245',
 gableSource:'https://www.google.com/maps/@?api=1&map_action=pano&pano=z1L_a7T2WhcAIvoDF3vKLg&heading=126',
 poolSource:'https://tsletovice.cz/images/phocagallery/koupaliste/thumbs/phoca_thumb_l_8.jpg',
}
const blend=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t)
// The imported mesh has hipped end faces. The photographed ends are gables:
// move only the ridge tips onto the midpoint of the original end-wall edges.
export function poolRestaurantRoof(mesh){
 if(!mesh?.[0]||mesh[0].length!==42)return mesh
 const xyz=[...mesh[0]],faces=mesh[1]
 for(const [tip,left,right] of [[10,6,7],[13,0,1]]){
  for(const k of [0,1])xyz[tip*3+k]=(xyz[left*3+k]+xyz[right*3+k])/2
 }
 return [xyz,faces]
}
export function paintPoolRestaurantWall(a,b,f,{L,h,shade}){
 const m=poolRestaurant
 if(b.id!==m.id&&b.id!==m.annex)return false
 const {s,c,box,P}=a
 c.save();a.path(f.outline);c.clip()
 const tone=col=>mix(col,P.shadow,shade)
 const R=(x,y,w,d,col)=>box(x*s,-y*s*UP,w*s,d*s*UP,tone(col))
 const W=L/s,H=h/(s*UP),annex=b.id===m.annex
 R(0,.50,W,.50,annex?'#898274':'#85817a')
 if(!annex&&s>2){
  for(let i=0;i<W/.42;i++)for(let j=0;j<2;j++){
   const x=i*.42+(j%2)*.19,w=Math.min(W-x,.39)
   if(w>0)R(x,.46-.224*j,w,.195,['#a19a8b','#87857c','#aaa698','#8e8d83'][(i+j*3)%4])
  }
 }
 R(0,.53,W,.075,'#554d41')
 const win=(t,w,z,d,frame='#f3eee1')=>{
  const x=t*W-w/2
  R(x,z,w,d,frame);R(x+.07,z-.07,w-.14,d-.14,'#5e6b71')
  if(w>1&&s>1.3)R(x+w*.49,z-.05,.06,d-.1,frame)
  R(x-.07,z-d,w+.14,.08,'#534f45')
 }
 if(!annex&&f.j===m.streetEdge){
  for(const t of [.09,.20,.43,.54,.69,.92])win(t,t===.43||t===.54?.72:1.55,2.77,t===.43||t===.54?.78:1.29)
  for(const t of [.76,.83])R(t*W-.44,2.27,.88,1.74,'#504a43')
  for(const t of [.09,.23,.37,.52,.70,.91])R(t*W-.26,.39,.52,.23,'#4e4c47')
 }else if(!annex&&f.j===m.westGableEdge){
  win(.33,.72,1.67,.88)
  if(s>1.25){
   c.fillStyle=tone('#50493f');c.textAlign='center'
   c.font='900 '+Math.max(3,.44*s)+'px sans-serif'
   c.fillText('RESTAURACE · PIZZERIE',L*.50,-h+.64*s,L*.92)
  }
 }else if((annex&&f.j===1)||(!annex&&(f.j===1||f.j===5))){
  const bays=Math.max(2,Math.round(W/(annex?3.5:4.15)))
  for(let i=0;i<bays;i++)win((i+.5)/bays,annex?1.64:1.85,H*.75,1.28,'#a39175')
 }
 R(0,H,W,.135,'#605749')
 c.restore();return true
}

export function paintPoolGable(a,b,ps,indices){
 if(b.id!==poolRestaurant.id||ps.length!==3||!indices.some(i=>i===10||i===13))return false
 const [A,B,C]=ps,{s,c,poly,line,P}=a
 if(A[0]<=B[0])return true // west and east end walls are back-face culled
 const west=indices.includes(6)&&indices.includes(7)
 const edge=mix('#5b5449',P.shadow,.26+.15*a.t)
 poly(ps,mix(b.color,P.shadow,.14+.23*a.t),edge,.16*s)
 const at=(u,dy)=>{const p=blend(B,A,u);return [p[0],p[1]-dy*s*UP]}
 const mug=(u,half,y,d,col)=>poly([at(u-half,y),at(u+half,y),at(u+half,y-d),at(u-half,y-d)],col)
 c.save();a.path(ps);c.clip()
 for(const u of west?[.35,.65]:[.42,.58]){
  mug(u,west?.074:.033,west?1.62:1.79,west?.99:.31,'#ebe2d3')
  mug(u,west?.062:.026,west?1.53:1.75,west?.82:.22,mix('#687579',P.shadow,.26*a.t))
  if(west&&s>1.35)mug(u,.006,1.54,.84,'#e9dfd0')
 }
 c.restore()
 line([A,C,B],edge,.15*s)
 return true
}

export const poolSolarLayout={from:.26,to:.96,columns:29,rows:2,firstInset:.57,rowStride:1.14,depth:1.02}
const roofPoint=(edge,u,inset)=>{
 const n=edge==='street',A=n?[403.8,-843.6]:[401.4,-833.1],B=n?[453.8,-831.9]:[451.3,-821.3]
 const p=blend(A,B,u),d=n?1:-1
 return [p[0]-.23*d*inset,p[1]+.974*d*inset]
}
export function poolSolarQuads(){
 const {from,to,columns,rows,firstInset,rowStride,depth}=poolSolarLayout,W=(to-from)/columns
 return Array.from({length:rows*columns},(_,i)=>{
  const left=from+(i%columns)*W,low=firstInset+Math.floor(i/columns)*rowStride
  return [[left,low],[left+W*.89,low],[left+W*.89,low+depth],[left,low+depth]].map(([u,d])=>({p:roofPoint('pool',u,d),rise:3.24*d/5.37+.065}))
 })
}
export function poolDormerFootprint(){
 return [[.115,1.45],[.385,1.45],[.385,4.2],[.115,4.2]].map(([u,d])=>roofPoint('street',u,d))
}
export function poolRestaurantRoofDetails(a,b){
 if(b.id!==poolRestaurant.id||a.s<.85)return null
 const {s,P,point,zbuf}=a,{base,H}=b,zh=(base-329)*RELIEF*s,faces=[]
 const V=(p,r)=>{const z=H+r;return [...point(...p,z,base),zh+z*UP*s]}
 const face=(ps,color,edge,detail)=>faces.push({ps,color,edge,detail,key:zbuf?.face(b.id,ps),d:ps.reduce((v,p)=>v+p[1]+p[2],0)/ps.length})
 for(const [i,q] of poolSolarQuads().entries())face(q.map(v=>V(v.p,v.rise)),mix(i%6?'#4a6074':'#435669',P.shadow,.24*a.t),'#9aaab6')
 const [a0,b0,c0,d0]=poolDormerFootprint(),bottom=.78,top=2.83,back=3.12
 const A=V(a0,top),B=V(b0,top),C=V(c0,back),D=V(d0,back)
 const wall=mix(poolRestaurant.wall,P.shadow,.2+.18*a.t)
 face([A,D,V(d0,2.42),V(a0,bottom)],wall)
 face([B,C,V(c0,2.42),V(b0,bottom)],wall)
 if(A[0]>B[0]){
  face([A,B,V(b0,bottom),V(a0,bottom)],wall,undefined,()=>{
   for(const u of [.17,.39,.62,.84]){
    const w=(du,r)=>V(blend(a0,b0,u+du),r)
    const pane=(width,eave,sill,col)=>a.poly([w(-width,eave),w(width,eave),w(width,sill),w(-width,sill)],col)
    pane(.065,2.48,1.39,'#e5ddd0')
    pane(.055,2.38,1.49,mix('#667077',P.shadow,.28*a.t))
    if(s>1.3)pane(.006,2.40,1.47,'#e5ddd0')
   }
  })
 }
 face([A,B,C,D],mix('#716b64',P.snow,.30),P.ink)
 faces.sort((u,v)=>u.d-v.d)
 return ()=>{for(const f of faces)a.paint(f.key,()=>{a.poly(f.ps,f.color,f.edge,Math.max(.32,.058*s));f.detail?.()})}
}
