import {random,pointIn,intersects,clamp} from './geo.js'
import {mix} from './palette.js'
import {cemeteryAt as at,cemeteryUV,cemeteryBands,cemeteryLongBands,cemeteryCompactBands,cemeteryTreesUV,cemeteryJunctions} from './cemetery-review.js'

// Positions represent observed burial blocks, not a burial register.
const cache=new WeakMap()
function distance([x,y],[a,b],[c,d]){
 const dx=c-a,dy=d-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(x-a-dx*t,y-b-dy*t)
}
export function cemeteryLayout(data,z){
 if(cache.has(z))return cache.get(z)
 const rng=random(z.id),plots=[],trees=[]
 const edges=data.lines.filter(l=>intersects(l.b,z.b)&&['path','steps','service','footway'].includes(l.k))
  .flatMap(l=>l.pts.slice(1).map((p,i)=>[l.pts[i],p,l.w/2]))
 const buildings=data.buildings.filter(b=>intersects(b.b,z.b))
 const inside=p=>pointIn(p,z.rings[0])
 const clear=(p,r)=>inside(p)&&edges.every(([a,b,w])=>distance(p,a,b)>r+w)&&!buildings.some(b=>pointIn(p,b.rings[0]))&&!cemeteryJunctions.some(ring=>pointIn(p,ring))
 for(const [u,v,h,pine] of cemeteryTreesUV){
  const p=at(u,v)
  if(v<0||u>=168||clear(p,.65))trees.push([...p,h,pine])
 }
 function slab(u,v,halfU,halfV,side,compact=false){
  const p=at(u,v),corners=[at(u-halfU,v-halfV),at(u+halfU,v-halfV),at(u+halfU,v+halfV),at(u-halfU,v+halfV)]
  if(![p,...corners].every(q=>clear(q,.2)))return
  // Leave observed crowns clear rather than generating stones underneath.
  if(trees.some(([x,y,h])=>Math.hypot(x-p[0],y-p[1])<Math.max(1.3,h*.24)))return
  plots.push({p,corners,side,tone:rng(),compact})
 }
 for(const b of cemeteryBands){
  let row=0
  for(let v=b.row[0];v<=b.v[1]-1;v+=b.row[1],row++){
   for(let u=b.u[0]+1.0;u<=b.u[1]-.65;u+=2.05+rng()*.45){
    if(rng()>b.density)continue
    slab(u,v+(b.density<.9?(rng()-.5)*.8:0),.72+rng()*.22,1.05+rng()*.27,row%2?2:0)
   }
  }
 }
 for(const b of cemeteryLongBands)for(let v=b.v[0];v<=b.v[1];v+=b.step){
  if(rng()<b.density)slab(b.u,v,1.3,.79+rng()*.17,1)
 }
 for(const b of cemeteryCompactBands)for(let v=b.v[0];v<=b.v[1];v+=b.step){
  if(rng()<b.density)slab(b.u,v,.7,.53,1,true)
 }
 const layout={plots,trees}
 cache.set(z,layout)
 return layout
}
export function drawCemetery(a,data,z){
 const {point,poly,line,s,P,visible}=a
 if(s<.36)return
 const {plots}=cemeteryLayout(data,z)
 // Extra ground surfacing is the visible flare around existing walkway ends.
 for(const ring of cemeteryJunctions)poly(ring.map(q=>point(...q)),mix('#b1aaa0',P.snow,.33))
 const stone=['#ddd9d2','#777f82','#c4b8a5','#ae9a86','#aeb6ba','#e3ded2'].map(c=>mix(c,P.snow,.24))
 for(const {p,corners,side,tone,compact} of plots){
  const [x,y]=point(...p)
  if(!visible(x,y,s*4))continue
  const ps=corners.map(q=>point(...q)),color=stone[Math.floor(tone*stone.length)]
  poly(ps,color,s>1.3?P.shade:null,.07*s)
  if(s<1.12)continue
  const A=ps[side],B=ps[(side+1)%4],h=s*(compact?.26:(.39+tone*.30))
  const C=[B[0],B[1]-h],D=[A[0],A[1]-h]
  poly([A,B,C,D],mix('#48555b',P.snow,.15))
  line([C,D],P.snow,.12*s)
 }
}
// White plaster with terracotta coping and stepped skyline observed on the
// southeast perimeter. No gate opening or traffic geometry is altered.
export function drawCemeteryWall(a,l){
 const {point,poly,line,s,cam,P,t}=a
 for(let i=1;i<l.pts.length;i++){
  const A=l.pts[i-1],B=l.pts[i]
  const [u,v]=cemeteryUV(A),[U,V]=cemeteryUV(B)
  if(v<112||V<112)continue
  const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.ceil(L/8))
  for(let j=0;j<n;j++){
   const p=A.map((x,k)=>x+(B[k]-x)*j/n),q=A.map((x,k)=>x+(B[k]-x)*(j+1)/n)
   const z= Math.max(cam.height(...p),cam.height(...q))+1.65
   const pp=point(...p),qq=point(...q),topP=point(...p,0,z),topQ=point(...q,0,z)
   poly([pp,qq,topQ,topP],mix('#e8e4dc',P.shadow,.16+t*.23),mix('#a9a69c',P.shadow,.23),.08*s)
   line([topP,topQ],mix('#aa5941',P.snow,.31),.30*s)
  }
 }
}
