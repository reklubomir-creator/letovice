import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Družstevní 904/2, ČSÚ/RÚIAN + tenant photograph and Street View Aug 2026.
// Footprint stays in city geometry. Heights and the low roof rise are estimated.
export const druzstevni2={id:55936026,levels:2,eave:6.05,ridgeRise:.73,parapetRise:1.04,eastEdge:2,doorFromSouth:.72}
// The shared wall follows the surveyed main building's southern edge.
export const druzstevniGarage={
 id:-170400,ring:[[742.5,179.83],[749.19,178.91],[749.94,184.11],[743.22,185.03]],
 path:437501998,detour:[[754.6,182.2],[751.6,185.32],[749.7,186.65],[742.25,187.26],[738.20,186.0],[734.7,185.5]]
}
const walls={cream:'#d7d1c7',grey:'#969496',pink:'#cb736d',dark:'#51525a',glass:'#526475',white:'#e5e3dd',lip:'#767680'}
export function druzstevni2Frame([sw,nw,ne,se]){
 const at=(u,v)=>[sw[0]+u*(se[0]-sw[0])+v*(nw[0]-sw[0]),sw[1]+u*(se[1]-sw[1])+v*(nw[1]-sw[1])]
 const edge=[[sw,nw],[nw,ne],[se,ne],[sw,se]]
 return {at,edge}
}
export function drawDruzstevni2(a,b,base){
 const {point,s,P,poly,line,add,zbuf,t,c}=a,{eave,ridgeRise,parapetRise,id}=druzstevni2
 const {at,edge}=druzstevni2Frame(b.rings[0]),depth=(base-329)*RELIEF*s
 const p=(u,v,z)=>[...point(...at(u,v),z,base),depth+z*s*UP]
 const faces=[]
 const face=(pts,fill,detail)=>{
  faces.push({pts,fill,detail,key:zbuf?.face(id,pts),depth:pts.reduce((a,p)=>a+p[1]+p[2],0)/pts.length})
 }
 const keyApproach=b.rings[0].map(([x,y])=>point(x,y,0,base))
 const apron=[p(1,0,0),p(1.13,0,0),p(1.13,.97,0),p(1,.97,0)]
 if(s>.66)poly(apron,mix(P.pave,P.snow,.52),mix(P.edge,P.snow,.65),.15*s)
 for(const [j,[A,B]] of edge.entries()){
  const w=Math.hypot(B[0]-A[0],B[1]-A[1])
  const q=(u,z)=>[...point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z,base),depth+z*s*UP]
  const end=j===1||j===3
  const to=eave+(end?parapetRise:0),pts=[q(0,0),q(1,0),q(1,to),q(0,to)]
  const tone=col=>mix(col,P.shadow,Math.min(.61,.11+t*.22+(j%2?.09:0)))
  face(pts,tone(walls.cream),()=>{
   const pane=(u,v,ww,hh,col)=>poly([q(u-ww/2,v),q(u+ww/2,v),q(u+ww/2,v+hh),q(u-ww/2,v+hh)],tone(col))
   pane(.5,0,1,2.50,walls.dark)
   const stripes=j===3?[[.12,.071],[.80,.076]]:j===2?[[.72,.079]]:[]
   for(const [u,ww] of stripes)pane(u,j===3?.0:2.5,ww,to-(j===3?0:2.5),walls.pink)
   if(j===2){pane(.085,2.50,.17,eave-2.50,walls.grey);pane(.965,2.50,.07,eave-2.50,walls.grey)}
   if(j===3){pane(.033,2.50,.066,to-2.50,walls.grey);pane(.955,2.50,.09,to-2.50,walls.grey)}
   if(end)line([q(0,to),q(1,to)],P.snow,Math.max(.4,.13*s))
   else{
    line([q(0,eave-.07),q(1,eave-.07)],tone(walls.lip),.13*s)
    if(j===2)line([q(.015,.16),q(.015,eave)],tone(walls.lip),.115*s)
   }
   if(s<.9)return
   const window=(x,z,ww,hh,blind=false)=>{
    pane(x,z-.095,ww+.017,hh+.17,walls.dark)
    pane(x,z,ww,hh,walls.white)
    pane(x,z+.075,ww*.81,hh-.15,blind?'#b4bac2':walls.glass)
    if(blind&&s>=4)for(let k=1;k<=5;k++)line([q(x-ww*.40,z+hh*k/6),q(x+ww*.40,z+hh*k/6)],tone('#9399a1'),.035*s)
    line([q(x-ww*.59,z-.075),q(x+ww*.59,z-.075)],tone(walls.lip),.075*s)
   }
   if(j===2){
    for(const [u,ww,blind] of [[.25,.100,true],[.50,.075,false],[.72,.055,false],[.89,.058,false]])window(u,3.54,ww,1.43,blind)
    for(const u of [.17,.29,.45,.52,.86,.92]){
     window(u,1.10,.067,.88)
     if(s>3)for(const d of [-.018,.0,.018])line([q(u+d,1.15),q(u+d,1.93)],tone(walls.dark),.055*s)
    }
    const u=druzstevni2.doorFromSouth
    pane(u,.05,.123,2.12,'#282b32')
    pane(u+.008,.12,.078,1.95,'#35424a')
    pane(u+.008,.39,.066,1.34,'#586068')
    line([q(u+.008,.19),q(u+.008,2.06)],tone('#252a2d'),.08*s)
    if(s>2.3){pane(u,2.27,.048,.29,'#ebeadf');pane(u,2.57,.029,.21,'#ab554e')}
   }else if(j===3){
    window(.145,3.15,.058,1.48)
    window(.42,3.54,.048,.77);window(.59,3.57,.048,.77)
    if(s>2)for(const u of [.16,.33,.51,.69,.79])pane(u,5.24,.014,.12,walls.dark)
    const b=.903,W=.147,y=4.05,r=.396
    const swatches=['#f9f2da','#976e43','#f0eadc','#69ab40','#3a393c','#f0e2b9']
    pane(b,y-.09,W+.017,2.52,'#40433f')
    for(let i=0;i<swatches.length;i++){
     const cc=t>.15?mix(swatches[i],i===3?'#7fff36':'#fff4d4',i===4?.07:.33):swatches[i]
     const z=y+i*r,rr=W*.91
     poly([q(b-rr/2,z),q(b+rr/2,z),q(b+rr/2,z+r-.026),q(b-rr/2,z+r-.026)],cc)
     const txt=i===3?'MAiAA':i===1?'RBW':''
     if(txt&&s>2.65){
      const U=q(b-rr/2,z),V=q(b+rr/2,z),X=(V[0]+U[0])/2,Y=q(b,z+.12)[1]
      c.save();c.textAlign='center';c.font='bold '+(.21*s)+'px sans-serif';c.fillStyle='#fff9d5'
      c.fillText(txt,X,Y,Math.abs(V[0]-U[0])*.78);c.restore()
     }
    }
   }else{
    // Only the street-facing east and south sides have documented exact openings.
    for(const u of [.35,.66])window(u,3.62,.075,1.16)
   }
  })
 }
 const ridge=eave+ridgeRise
 face([p(0,0,eave),p(.5,0,ridge),p(.5,1,ridge),p(0,1,eave)],mix(P.snow,P.shade,.13))
 face([p(.5,0,ridge),p(1,0,eave),p(1,1,eave),p(.5,1,ridge)],mix(P.snow,P.pave,.18),()=>{
  if(s>1)line([p(.5,0,ridge),p(.5,1,ridge)],mix(P.edge,P.snow,.68),Math.max(.4,.095*s))
 })
 for(const v of [0,1]){
  const cap=eave+parapetRise,d=v===0?.025:-.025
  face([p(0,v,cap),p(1,v,cap),p(1,v+d,cap),p(0,v+d,cap)],P.snow)
  face([p(0,v+d,eave),p(1,v+d,eave),p(1,v+d,cap),p(0,v+d,cap)],mix(walls.grey,P.shade,.42))
 }
 // Preserve map hit testing and normal depth occlusion when rotated.
 faces.sort((u,v)=>u.depth-v.depth)
 add(Math.max(...keyApproach.map(p=>p[1])),()=>{
  for(const f of faces)a.paint(f.key,()=>{poly(f.pts,f.fill,mix(P.edge,P.ink,.22),Math.min(s*.13,.87));f.detail?.()})
  if(!zbuf)for(const f of faces)a.hits.push([id,f.pts,Math.max(...f.pts.map(p=>p[1]))])
 })
}


export function drawDruzstevniGarage(a,base){
 const {id,ring}=druzstevniGarage,{point,cam,s,P,t,zbuf,poly,line,visible}=a
 if(s<.55||!visible(...point(746,182),12*s))return
 const Z=(base-329)*RELIEF*s,H=2.40,faces=[]
 const q=([x,y],z)=>[...point(x,y,z,base),Z+z*s*UP]
 const face=(p,c,fn)=>{
  const d=p.reduce((s,[x,y,z])=>s+y+z,0)/p.length
  faces.push({p,c,fn,d,key:zbuf?.face(id,p)})
 }
 for(let i=0;i<4;i++){
  const A=ring[i],B=ring[(i+1)%4]
  const at=(u,h)=>q(A.map((v,j)=>v+(B[j]-v)*u),h)
  face([q(A,0),q(B,0),q(B,H),q(A,H)],i===0?'#ada191':'#c6b7a0',()=>{
   if(i!==1||s<.81)return
   const frame=mix('#693a38',P.shadow,.16+.34*t)
   for(const [a,b] of [[.06,.497],[.503,.94]]){
    poly([at(a,.055),at(b,.055),at(b,2.25),at(a,2.25)],mix('#ad5349',P.shadow,.15+.37*t),frame,.105*s)
    line([at(a+.018,1.16),at(b-.018,1.16)],mix('#8b3e39',P.shadow,.34*t),.073*s)
   }
   line([at(.5,.14),at(.5,2.24)],frame,.12*s)
   line([at(.48,1.12),at(.522,1.12)],mix('#dfbf98',P.shadow,.34*t),.10*s)
  })
 }
 face(ring.map(p=>q(p,H+.025)),mix('#9b968f',P.snow,.66))
 faces.sort((a,b)=>a.d-b.d)
 a.add(Math.max(...ring.map(r=>point(...r)[1])),()=>{
  for(const f of faces)a.paint(f.key,()=>{poly(f.p,mix(f.c,P.shadow,.32*t),'#72685fad',.073*s);f.fn?.()})
 })
}
