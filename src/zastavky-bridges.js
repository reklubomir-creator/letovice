import {mix} from './palette.js'
// Actual OSM bridge termini and August 2026 panoramas. DTM road surface
// is interpolated between banks rather than dipping into riverbed.
export const zastavkyBridges=[
 {id:147029247,p:[305.6,1179.8],q:[320.6,1207],half:5.25,west:7.7,road:4.0,depth:.9,color:'#356a9d',guard:true},
 {id:1041220273,p:[273.4,1242],q:[279,1234.6],half:2.66,road:2.52,depth:.55,color:'#537d70',guard:false},
]
const run=g=>Math.hypot(g.q[0]-g.p[0],g.q[1]-g.p[1])
export function bridgePoint(g,u,v=0){const dx=g.q[0]-g.p[0],dy=g.q[1]-g.p[1],L=run(g);return [g.p[0]+u*dx-v*dy/L,g.p[1]+u*dy+v*dx/L]}
const bankCache=new WeakMap()
function bankLevel(height,g,u){
 if(!bankCache.has(height))bankCache.set(height,new Map())
 const m=bankCache.get(height)
 if(!m.has(g.id)){const r=3.0/run(g);m.set(g.id,[height(...bridgePoint(g,-r)),height(...bridgePoint(g,1+r))])}
 const [a,b]=m.get(g.id);return a+(b-a)*Math.max(0,Math.min(1,u))+.06
}
export function zastavkyRoadLevel(height,x,y,id){
 for(const g of zastavkyBridges){
  // The mapped footway parallel to I/43 is on the bridge deck; the
  // separate riverbank path remains at terrain level beneath it.
  if(id===1168442912)continue
  if(id!=null&&![g.id,1325496506,147029246,39578248,1041220274,493910786].includes(id))continue
  const L=run(g),dx=(g.q[0]-g.p[0])/L,dy=(g.q[1]-g.p[1])/L,X=x-g.p[0],Y=y-g.p[1],u=(X*dx+Y*dy)/L,r=3/L
  if(u < -r||u>1+r||Math.abs(-X*dy+Y*dx)>(g.west??g.half)+.25)continue
  const t=Math.max(0,Math.min(1,1+Math.min(u,1-u)/r)),f=t*t*(3-2*t)
  return bankLevel(height,g,u)*f+height(x,y)*(1-f)
 }
 return null
}
export function drawZastavkyBridge(a,lines,rails){
 const {s,P,point,visible,cam,poly,line}=a
 for(const g of zastavkyBridges){
  if(!lines.some(l=>l.id===g.id)||!visible(...point(...bridgePoint(g,.5)),run(g)*s))continue
  const p=(u,v,z=0)=>{const level=bankLevel(cam.height,g,u);return [...point(...bridgePoint(g,u,v),z,level),((level-329)*.68+z*.89)*s]}
  const depth=face=>{if(s>=1.15)(a.staticDepthFaces??=[]).push(face)}
  const sides=[-g.half,g.west??g.half].sort((a,b)=>p(.5,a)[1]-p(.5,b)[1])
  if(!rails){
   const stone=mix('#9da4a5',P.shadow,.16),edge=mix(stone,P.dark,.25)
   for(const v of sides){
    const wall=[p(0,v,-g.depth),p(1,v,-g.depth),p(1,v,.02),p(0,v,.02)];poly(wall,stone,edge,.10*s);depth(wall)
    for(const [u,w] of [[-.015,.055],[.945,1.015]])poly([p(u,v,-g.depth-.7),p(w,v,-g.depth-.7),p(w,v,0),p(u,v,0)],stone,edge,.08*s)
   }
   const deck=[p(0,-g.half,.015),p(1,-g.half,.015),p(1,g.west??g.half,.015),p(0,g.west??g.half,.015)];poly(deck,mix('#aaaeb1',P.snow,.30),edge,.08*s);depth(deck)
  }else{
   const n=Math.max(2,Math.ceil(run(g)/(g.guard?1.6:1.75)))
   for(const v of sides){
    line([p(0,v,.98),p(1,v,.98)],g.color,.14*s)
    line([p(0,v,.48),p(1,v,.48)],g.color,.09*s)
    for(let i=0;i<=n;i++){line([p(i/n,v,0),p(i/n,v,1.0)],g.color,.10*s)}
    if(g.guard){
     if(s>1.3)for(let i=0;i<=n*5;i++)line([p(i/(n*5),v,.08),p(i/(n*5),v,.98)],g.color,.045*s)
     const w=Math.sign(v)*(g.road+.15)
     line([p(0,w,.46),p(1,w,.46)],'#9da5a9',.18*s)
     for(let i=0;i<=n;i++)line([p(i/n,w,0),p(i/n,w,.48)],'#849195',.09*s)
     line([p(0,Math.sign(v)*(g.road-.15),.025),p(1,Math.sign(v)*(g.road-.15),.025)],P.snow,.12*s)
    }
   }
  }
 }
}
