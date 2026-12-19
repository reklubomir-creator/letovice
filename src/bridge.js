// Česká – Masarykovo náměstí. The two OSM bridge spans define the axes.
// 3.2 m is the signed vehicle limit on way 133610016, not a survey of the deck.
export const spans=[266546731,273610421]
export const roadId=133610016
const cx=-215.15,cy=-55.925,cos=.9834,sin=.1817
const halfWidth=4.65,halfSpan=6.3,deck=4.45,approach=32
export const cross=(x,y)=>(x-cx)*cos+(y-cy)*sin
const longitudinal=(x,y)=>(y-cy)*cos-(x-cx)*sin
export function railLift(x,y){
 if(Math.abs(x-cx)>32||Math.abs(y-cy)>85||Math.abs(cross(x,y))>11)return additionalLift(x,y)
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
 const g=portalAt(x,y,L)
 if(g&&Math.abs(down(g,x,y))<g.b+1)return trimPortal(g,x,y,tx,ty,L)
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

// Railway spans in the rest of the city. Both the worker and the coaches
// evaluate the same smooth approaches, including the four station tracks.
import {axes} from './bridge-axes.js'
const across=(a,x,y)=>(x-a.x)*a.C+(y-a.y)*a.S
const down=(a,x,y)=>(y-a.y)*a.C-(x-a.x)*a.S
const localPoint=(a,u,v)=>[a.x+u*a.C-v*a.S,a.y+u*a.S+v*a.C]
const smooth=t=>t*t*(3-2*t)
export const stationBridge=axes.find(a=>a.ids.includes(273611464))
// April 2026 side photograph from I/43. Only the east railing is visible.
export const stvolovaBridge=axes.find(a=>a.ids.includes(340440972))
export function stvolovaRailings(g){
 if(g!==stvolovaBridge)return []
 const u=g.w-.11,b=g.b-.18,z=g.h
 const run=h=>[[u,-b,z+h],[u,b,z+h]]
 return [
  ...[.28,.56,.85].map(run),
  ...Array.from({length:7},(_,i)=>{const v=-b+2*b*i/6;return [[u,v,z],[u,v,z+.85]]})
 ]
}

const terrainZ=z=>(z-329)*.68/.89
// The deck has one absolute elevation, independent of the terrain sample
// beneath each sleeper. Blend back into the existing approach gradually.
export function stationBlend(x,y){
 const g=stationBridge,u=Math.abs(across(g,x,y)),v=Math.abs(down(g,x,y))
 if(u>=g.w+8||v>=g.b+74)return 0
 return (1-smooth(Math.min(1,Math.max(0,(u-g.w)/8))))*(1-smooth(Math.min(1,Math.max(0,(v-g.b-1)/73))))
}
export function stationDeckElevation(height){
 const g=stationBridge
 const approach=(height(...localPoint(g,0,-g.b-16))+height(...localPoint(g,0,g.b+16)))/2
 const road=(height(...localPoint(g,-g.w-4,0))+height(...localPoint(g,g.w+4,0)))/2
 return Math.max(terrainZ(approach),terrainZ(road)+g.h)
}
// The valley terrain describes the riverbed, not the track surface.
// Use one level from the two banks and ease into the original embankments.
const svitava=axes.find(a=>a.ids.includes(102310647))
const kretinka=axes.find(a=>a.ids.includes(113988902))
const bankCaches=new Map([[svitava,new WeakMap()],[kretinka,new WeakMap()]])
function riverAt(x,y){
 if(Math.abs(y-svitava.y)<=70&&Math.abs(x-svitava.x)<=70)return svitava
 if(Math.abs(y-kretinka.y)<=70&&Math.abs(x-kretinka.x)<=70)return kretinka
}
function riverLevel(g,height){
 const bankLevels=bankCaches.get(g)
 if(!bankLevels.has(height)){
  const d=g.b+15
  const banks=height(...localPoint(g,0,-d))+height(...localPoint(g,0,d))
  bankLevels.set(height,terrainZ(banks/2)+g.h)
 }
 return bankLevels.get(height)
}
export function riverBlend(x,y,g=riverAt(x,y)){
 if(!g)return 0
 const v=Math.abs(down(g,x,y)),u=Math.abs(across(g,x,y))
 if(v>=g.b+46||u>=g.w+8)return 0
 return (1-smooth(Math.max(0,(v-g.b-4)/42)))*(1-smooth(Math.max(0,(u-g.w)/8)))
}
export function railElevation(x,y,height,ground=height(x,y)){
 const f=stationBlend(x,y)
 if(!f){
  const original=terrainZ(ground)+railLift(x,y),g=riverAt(x,y)
  const blend=g&&riverBlend(x,y,g)
  return blend?original+(riverLevel(g,height)-original)*blend:original
 }
 return terrainZ(ground)*(1-f)+stationDeckElevation(height)*f
}

const rise=(a,v)=>a.h*(1-smooth(Math.min(1,Math.max(0,(Math.abs(v)-a.b-1)/(a.road?73:42)))))
function additionalLift(x,y){
 let h=0
 for(const a of axes){
  if(Math.abs(y-a.y)>96||Math.abs(x-a.x)>96)continue
  const gap=Math.max(0,Math.abs(across(a,x,y))-a.w)
  if(gap<8)h+=rise(a,down(a,x,y))*(1-smooth(gap/8))
 }
 return h
}
export function otherDecks(a){
 const {point,poly,line,s,cam,P}=a
 for(const g of axes){
  if(!a.visible(...point(g.x,g.y),s*48))continue
  const {h,b}=g,w=(-cam.S*g.C+cam.C*g.S>0?1:-1)*g.w
  const station=g===stationBridge,river=bankCaches.has(g),stvolova=g===stvolovaBridge
  const deckZ=station?stationDeckElevation(cam.height):river?riverLevel(g,cam.height):null
  const p=(u,v,z)=>{
   const xy=localPoint(g,u,v)
   if(!station&&!river)return point(...xy,z)
   // Keep the fascia parallel to the slab even when the banks differ.
   if(river&&Math.abs(v)<=b&&z>=h-.48)return point(...xy,deckZ+z-h,329)
   const base=terrainZ(cam.height(...xy))
   const top=Math.abs(v)<=b+1?deckZ:railElevation(...xy,cam.height)
   const fraction=z/Math.max(.001,rise(g,v))
   return point(...xy,base+(top-base)*fraction,329)
  }
  const quad=(u,v,U,V,z)=>[p(u,v,z),p(U,v,z),p(U,V,z),p(u,V,z)]
  if(!station)poly(quad(-w,-b,w,b,0),'#14243eac')
  const near=cam.S*g.S+cam.C*g.C>0?1:-1
  const thickness=g.road?.85:.48
  for(const sign of [-near,near]){
   const y=sign*b,back=y+sign*2
   if(sign!==near)poly([p(-w,y,0),p(w,y,0),p(w,y,h),p(-w,y,h)],P.edge)
   for(let j=0;j<20;j+=2){
    const y0=y+sign*j,y1=y0+sign*2
    poly([p(w,y0,rise(g,y0)*smooth(j/20)),p(w,y1,rise(g,y1)*smooth((j+2)/20)),p(w,y1,rise(g,y1)),p(w,y0,rise(g,y0))],P.edge)
   }
   poly([p(w,y,0),p(w,back,0),p(w,back,h),p(w,y,h)],P.stone,P.ink,.13*s)
   if(s>1)for(let k=.52;k<h;k+=.64)line([p(w,y,k),p(w,back,k)],P.edge,.075*s)
  }
  poly([p(w,-b,h-thickness),p(w,b,h-thickness),p(w,b,h),p(w,-b,h)],stvolova?P.stone:P.wall,P.ink,.15*s)
  line([p(w,-b,h-thickness),p(w,b,h-thickness)],P.dark,.24*s)
  if(river){
   // Close the gap between the slab and the two separate ballast strips.
   for(const sign of [-1,1])for(let j=0;j<20;j+=2){
    const v=sign*(b+j),end=v+sign*2
    const a=rise(g,v),e=rise(g,end)
    poly([p(-w,v,a),p(w,v,a),p(w,end,e),p(-w,end,e)],P.stone)
   }
  }
  // Opaque ballast across the whole slab, with no inferred railings.
  poly(quad(-w,-b,w,b,h),P.stone,P.edge,.14*s)
  for(const u of [-w,w])line([p(u,-b,h),p(u,b,h)],P.wall,.28*s)
  if(stvolova&&s>=.85)for(const bar of stvolovaRailings(g)){
   const path=bar.map(x=>p(...x))
   line(path,a.t>.55?'#35434e':'#626c72',.14*s)
   line(path,a.t>.55?'#aab4bc':'#e0e1d8',.065*s)
  }
 }
}
export function portalAt(x,y,margin=0){
 for(const a of axes)if(a.road&&Math.abs(y-a.y)<45&&Math.abs(x-a.x)<45&&Math.abs(down(a,x,y))<=a.b+margin&&Math.abs(across(a,x,y))<=a.w+margin)return a
}
function trimPortal(a,x,y,tx,ty,L){
 const offset=across(a,x,y),dir=tx*a.C+ty*a.S
 if(Math.abs(dir)<.35)return [[-L,L]]
 const A=(-a.w-offset)/dir,B=(a.w-offset)/dir
 return [[-L,Math.min(L,A,B)],[Math.max(-L,A,B),L]].filter(([lo,hi])=>hi-lo>.01)
}
