// Česká – Masarykovo náměstí. The two OSM bridge spans define the axes.
// 3.2 m is the signed vehicle limit on way 133610016, not a survey of the deck.
export const spans=[266546731,273610421]
export const roadId=133610016
const cx=-215.15,cy=-55.925,cos=.9834,sin=.1817
const halfWidth=4.65,halfSpan=6.3,deck=4.45,approach=32
export const cross=(x,y)=>(x-cx)*cos+(y-cy)*sin
const longitudinal=(x,y)=>(y-cy)*cos-(x-cx)*sin
export function railLift(x,y){
 if(Math.abs(x-cx)>32||Math.abs(y-cy)>85||Math.abs(cross(x,y))>11)return 0
 const f=Math.min(1,Math.max(0,(Math.abs(longitudinal(x,y))-8)/65))
 return deck*(1-f*f*(3-2*f))
}
const local=(x,y)=>[cx+x*cos-y*sin,cy+x*sin+y*cos]
// Shared vertices keep the road-traffic mask aligned with the full deck.
function edge(p,u,base=false){
 return Array.from({length:29},(_,i)=>{
  const v=(halfSpan+20)*(i/14-1)
  return p(u,v,base?0:railLift(...local(u,v)))
 })
}
export function viaduct(a){
 const {point,s,P,poly,line,cam}=a
 if(!a.visible(...point(cx,cy),s*35))return
 const p=(u,v,h)=>point(...local(u,v),h)
 const near=-cam.S*cos+cam.C*sin>=0?1:-1
 const w=halfWidth*near,b=halfSpan
 const band=(u,v,z,h)=>[p(u,-v,z),p(u,v,z),p(u,v,h),p(u,-v,h)]
 poly([p(-w,-b,0),p(w,-b,0),p(w,b,0),p(-w,b,0)],'#19243eb5')
 for(const sign of [-1,1]){
  const y=b*sign
  // Continue the retaining wall down the approach, leaving the opening clear.
  for(let j=0;j<approach-b;j+=2){
   const A=y+j*sign,B=sign*Math.min(approach,b+j+2)
   const top=v=>railLift(...local(w,v))
   const bottom=v=>{const f=Math.max(0,Math.min(1,(Math.abs(v)-b-2)/(approach-b-2)));return top(v)*f*f*(3-2*f)}
   poly([p(w,A,bottom(A)),p(w,B,bottom(B)),p(w,B,top(B)),p(w,A,top(A))],P.edge)
  }
  poly([p(w,y,0),p(w,y+sign*2,0),p(w,y+sign*2,deck),p(w,y,deck)],P.stone,P.ink,.18*s)
  for(let h=.6;h<deck;h+=.72)line([p(w,y,h),p(w,y+sign*2,h)],P.edge,.12*s)
 }
 poly(band(w,b,3.35,deck),P.wall,P.ink,.2*s)
 line([p(w,-b,3.48),p(w,b,3.48)],P.dark,.3*s)
 // The common railway renderer draws the rails and sleepers over this deck.
 // Only the actual bridge opening has a separate flat deck; approaches use
 // the aligned track bed, avoiding a long rectangular slab against houses.
 const strip=(u)=>Array.from({length:9},(_,i)=>p(u,b*(i/4-1),deck))
 poly([...strip(-w),...strip(w).reverse()],P.stone,P.edge,.12*s)
 for(const u of [-w,w]){
  for(let j=-6;j<=6;j+=1.5)line([p(u,j,deck),p(u,j,deck+1)],P.ink,.13*s)
  line([p(u,-b,deck+1),p(u,b,deck+1)],P.ink,.27*s)
  line([p(u,-b,deck+1.12),p(u,b,deck+1.12)],P.snow,.13*s)
 }
}
// Split a moving vehicle at the two portal planes. The visible front and
// rear shorten independently, including for a bus longer than the opening.
export function exposed(x,y,tx,ty,L){
 const offset=cross(x,y),dir=tx*cos+ty*sin
 if(Math.abs(offset)>halfWidth+L||Math.abs(longitudinal(x,y))>9||Math.abs(dir)<.35)return [[-L,L]]
 const a=(-halfWidth-offset)/dir,b=(halfWidth-offset)/dir
 return [[-L,Math.min(L,a,b)],[Math.max(-L,a,b),L]].filter(([lo,hi])=>hi-lo>.01)
}
export function silhouette(cam,screen){
 const side=-cam.S*cos+cam.C*sin
 const w=side>0?halfWidth:-halfWidth
 const p=(u,v,z)=>screen(...local(u,v),z)
 return [...edge(p,w,true),...edge(p,-w).reverse()]
}
export function maskFarSide(M,x,y){
 const side=-M.cam.S*cos+M.cam.C*sin
 if(Math.abs(x-cx)>32||Math.abs(y-cy)>36||cross(x,y)*side>=0)return false
 const ring=silhouette(M.cam,M.screen)
 const c=M.c
 c.save()
 c.beginPath();c.rect(0,0,M.w,M.h);c.moveTo(...ring[0])
 for(let i=1;i<ring.length;i++)c.lineTo(...ring[i])
 c.closePath();c.clip('evenodd')
 return true
}
