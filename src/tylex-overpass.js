import {mix} from './palette.js'
import {UP,RELIEF} from './geo.js'

// Roof outline measured from the ČÚZK orthophoto. August 2026 panorama
// tOirtYMrYV43J0xxv3o_fg confirms this is an enclosed ochre factory link,
// not a pipe or a public pedestrian bridge. The paired columns stand behind
// the southern kerb and the whole carriageway remains open below.
export const tylexOverpass={a:[358.0,1108.15],b:[364.15,1134.65],width:2.75,underside:4.7,top:7.25,pierAt:.63}
const {a:A,b:B,width,underside,top,pierAt}=tylexOverpass
const len=Math.hypot(B[0]-A[0],B[1]-A[1]),dx=(B[0]-A[0])/len,dy=(B[1]-A[1])/len
export const tylexPoint=(t,v=0)=>[A[0]+t*len*dx+dy*v,A[1]+t*len*dy-dx*v]
export const tylexPierRings=[-.87,.87].map(v=>[
 tylexPoint(pierAt-.010,v-.23),tylexPoint(pierAt+.010,v-.23),
 tylexPoint(pierAt+.010,v+.23),tylexPoint(pierAt-.010,v+.23)
])
export function drawTylexOverpass(a){
 const {s,P,cam,point,visible,poly,line,t}=a
 if(s<.55||!visible(...point(...tylexPoint(.5)),20*s))return
 const base=cam.height(...tylexPoint(.37)),half=width/2
 const p=(u,v,z)=>[...tylexPoint(u,v),z]
 const pt=([x,y,z])=>point(x,y,z,base)
 const vertex=([x,y,z])=>[...point(x,y,z,base),((base-329)*RELIEF+z*UP)*s]
 const ochre=mix('#ba9862',P.shadow,.16+t*.31),dark=mix('#a17e4f',P.shadow,.2+t*.28),glass=mix('#9da6a0',P.shadow,.10+t*.34)
 const faces=[]
 const make=(q,col,detail)=>{const ps=q.map(vertex),key=a.zbuf?.face(0,ps),depth=q.reduce((d,r)=>d+point(r[0],r[1],0,base)[1],0)/q.length;faces.push({ps,key,depth,col,detail})}
 for(const ring of tylexPierRings){
  const q=(i,z)=>[...ring[i],z]
  for(let i=0;i<4;i++){const j=(i+1)%4;make([q(i,cam.height(...ring[i])-base),q(j,cam.height(...ring[j])-base),q(j,underside),q(i,underside)],i%2?dark:ochre)}
 }
 for(const v of [-half,half]){
  const side=(u,z)=>p(u,v,z)
  make([side(0,underside),side(1,underside),side(1,top),side(0,top)],v<0?dark:ochre,()=>{
   line([pt(side(0,top-.12)),pt(side(1,top-.12))],mix('#8b7255',P.shadow,t*.25),.09*s)
   // Eight runs of translucent glass bricks with the central masonry joint.
   for(const u of [.11,.205,.30,.395,.595,.69,.785,.88]){
    const L=u-.038,R=u+.038,z0=underside+1.12,z1=top-.30,rect=[side(L,z0),side(R,z0),side(R,z1),side(L,z1)]
    poly(rect.map(pt),glass,mix('#6e6759',P.shadow,t*.2),.07*s)
    if(s>2.0){for(let j=1;j<6;j++){const f=L+(R-L)*j/6;line([pt(side(f,z0)),pt(side(f,z1))],mix('#e1d6b7',P.shadow,t*.33),.045*s)}
     for(let j=1;j<=2;j++){const h=z0+(z1-z0)*j/3;line([pt(side(L,h)),pt(side(R,h))],mix('#e1d6b7',P.shadow,t*.33),.045*s)}}
   }
  })
 }
 // Both ends are joined into the mapped factory walls. Roof has very shallow
 // fascia and snow, no invented ground-level volume or public route.
 for(const u of [0,1])make([p(u,-half,underside),p(u,half,underside),p(u,half,top),p(u,-half,top)],dark)
 make([p(0,-half,top),p(1,-half,top),p(1,half,top),p(0,half,top)],mix('#c8c8c1',P.snow,.83))
 for(const f of faces.sort((u,v)=>u.depth-v.depth)){
  a.add(f.depth,()=>a.paint(f.key,()=>{poly(f.ps,f.col,mix('#88735e',P.shadow,.24),.08*s);f.detail?.()}))
 }
}
