import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Orthophoto & dated exterior photos, see docs/ZAMECKA.md.
export const valea={
 id:69728067,position:[307.8,404.4],terraceEdge:2,entranceEdge:4,entranceT:.545,
 hallT:.805,pano:'https://www.google.com/maps/@?api=1&map_action=pano&pano=5FERp4YgUMJrECxmnUsEfA&heading=248',
 source:'https://valeacaffe.cz/',
 entrancePhoto:'https://foto.turistika.cz/foto/38986/148744/20231021-134032.jpg',
 terracePhoto:'https://d48-a.sdn.cz/d_48/c_img_QM_h/vREFQO.jpeg'
}
export const farmSource='https://www.archmap.cz/cs/objekt/6522'
export const castleCourtSpecs=new Map([
 [valea.id,['#e8ddc8','#984c39',1,4.70,'valea']],
 [69728060,['#dfccb2','#864634',1,4.75,'farm-court']],
 [69728054,['#e4d1ba','#9a5944',1,4.05,'farm-court']],
 [69728058,['#ddc6a9','#a55b45',1,4.25,'farm-court']],
 [69728061,['#d0b38c','#8d5742',1,3.55,'farm-court']],
 [69728096,['#d6b98f','#9a513c',1,3.4,'farm-court']],
 [69728085,['#d7c6ae','#8f5141',1,4.35,'farm-court']],
 [69728109,['#e1cfb8','#a85f4d',1,4.25,'farm-court']],
 [69728081,['#d7cfc0','#949893',1,4,'farm-court']],
 [69728074,['#d2bb9a','#855744',1,4.15,'farm-court']],
])
// One L-shaped roof. Both wings meet at the diagonal hip; a continuous
// west-facing courtyard is left empty, rather than filled by a rectangular box.
export function farmHip(ring){
 if(ring.length!==6)return null
 const [a,b,c,d,e,f]=ring
 const mid=(p,q)=>p.map((v,i)=>(v+q[i])/2)
 const roof=[...ring.map(p=>[...p,0]),[...mid(a,b),39],[...mid(c,f),39],[...mid(d,e),39]]
 return [roof.flatMap(([x,y,h])=>[x*10,y*10,h]),[[0,1,6],[1,2,7,6],[2,3,8,7],[3,4,8],[4,5,7,8],[5,0,6,7]]]
}
export function paintValeaWall(a,f,L,h,shade){
 const {s,c,poly,box,line,P}=a
 const color=k=>mix(k,P.shadow,shade), trim=color('#f3e7d2'), teal=color('#354750')
 const arch=(x,y,w,bottom,r)=>{
  const t=w/2,v=y+r
  return [[x-t,bottom],[x-t,v],[x-t*.86,y+r*.48],[x-t*.55,y+r*.15],[x,y],[x+t*.55,y+r*.15],[x+t*.86,y+r*.48],[x+t,v],[x+t,bottom]]
 }
 const doorway=(X,Y,W,floor,rad,lit)=>{
  poly(arch(X,Y,W,floor,rad),lit?mix('#ffe1a0',P.gold,.58):teal,trim,.17*s)
  for(const u of [-.24,0,.24])line([[X+u*W,Y+(u===0?.08:.36)*rad],[X+u*W,floor]],teal,.095*s)
  for(const v of [.34,.71])line([[X-W*.47,Y+(floor-Y)*v],[X+W*.47,Y+(floor-Y)*v]],teal,.094*s)
 }
 box(0,-.34*s,L,.34*s,color('#a59580'))
 box(0,-h,L,.24*s,color('#a97255'))
 if(f.j===valea.terraceEdge){
  const u=[.31,.38,.45,.52], w=.054*L
  for(const k of u){
   const X=k*L
   poly(arch(X,-h*.67,w,-.24*s,.68*s),color('#d4c4a8'),trim,.115*s)
  }
  doorway(.66*L,-h*.72,Math.min(3.4*s,L*.084),0,.70*s,a.t>.22)
  if(a.t>.22)line([[.275*L,-h+.30*s],[.74*L,-h+.30*s]],mix(P.gold,trim,.48),.075*s)
  for(const k of [.272,.345,.415,.484,.559,.716]){
   box(k*L-.065*s,-h*.58,.13*s,.28*s,a.t>.22?P.gold:teal)
  }
 }else if(f.j===valea.entranceEdge){
  const x=valea.entranceT*L
  doorway(x,-h*.82,Math.min(3.2*s,L*.25),-.96*s,1.05*s,a.t>.22)
  const X=x-2.55*s,Y=-h*.67
  poly([[X-.51*s,Y-.30*s],[X+.51*s,Y-.30*s],[X+.45*s,Y+.18*s],[X,Y+.50*s],[X-.45*s,Y+.18*s]],color('#dcb873'),teal,.11*s)
  if(s>3.1){c.font='bold '+(.33*s)+'px Georgia';c.fillStyle=teal;c.textAlign='center';c.fillText('Valea',X,Y+.10*s,.85*s)}
  for(const d of [4.1,7.3]){
   const u=x+d*s
   poly(arch(u,-h*.51,1.04*s,-h*.23,.43*s),color('#9a9280'),trim,.095*s)
  }
  const X2=valea.hallT*L
  // The north hall opening is lower, wider, and has no separate stairway.
  doorway(X2,-h*.81,Math.min(4.6*s,L*.1),-.93*s,.49*s,a.t>.22)
  for(const u of [-2.95,2.95])box(X2+u*s,-h*.62,.15*s,.22*s,a.t>.22?P.gold:teal)
 }else if(f.len>=6)for(const u of [.25,.72])box(u*L-.38*s,-h*.54,.76*s,.40*s,teal)
}
export function valeaLanding(a,b){
 const {s,P,point,poly,line}=a
 if(s<.75)return
 const ring=b.rings[0],j=valea.entranceEdge, U=ring[j],V=ring[j+1]
 if(!U||!V)return
 const L=Math.hypot(U[0]-V[0],U[1]-V[1]),dx=(U[0]-V[0])/L,dy=(U[1]-V[1])/L
 const t=valea.entranceT,x=V[0]+(U[0]-V[0])*t,y=V[1]+(U[1]-V[1])*t
 // The observed raised landing and steps are approx. in plan.
 const pointOn=(u,v,h)=>point(x+u*dx-dy*v,y+u*dy+dx*v,h,b.base)
 const pls=(uv,z)=>uv.map(([u,v])=>pointOn(u,v,z))
 const step=1.08
 const ash=mix('#ada799',P.snow,.53),edge=mix('#9e9889',P.shadow,.2+.38*a.t),iron=mix('#3d4244',P.ink,.46)
 return ()=>{
  poly(pls([[-2.08,0],[2.08,0],[2.08,1.7],[-2.08,1.7]],step),ash,edge,.10*s)
  poly([pointOn(-2.08,1.7,.02),pointOn(2.08,1.7,.02),pointOn(2.08,1.7,step),pointOn(-2.08,1.7,step)],edge)
  for(const sign of [-1,1])for(let i=0;i<6;i++){
   const h=step*(6-i)/7, u=sign*(2.08+i*.28),v=u+sign*.28
   poly(pls([[u,.10],[v,.10],[v,1.7],[u,1.7]],h),ash,edge,.06*s)
   line([pointOn(u,1.7,h+.94),pointOn(v,1.7,h+.78)],iron,.083*s)
   line([pointOn(u,1.7,h),pointOn(u,1.7,h+.94)],iron,.052*s)
  }
  line([pointOn(-2.08,1.7,step+.89),pointOn(2.08,1.7,step+.89)],iron,.081*s)
  for(let i=0;i<=16;i++){const u=-2.08+4.16*i/16;line([pointOn(u,1.7,step),pointOn(u,1.7,step+.89)],iron,.05*s)}
 }
}


// Paved guest terrace on the inside of the long wall only. A narrow
// pavement strip does not mark the rest of the farmyard as public.
export function paintValeaTerrace(a,building){
 const {s,poly,line,point,visible,P}=a
 if(s<.6||!building||!visible(...point(302,408),58*s))return
 const ring=building.rings[0],[p,q]=[ring[valea.terraceEdge],ring[valea.terraceEdge+1]]
 const dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy)
 const at=(u,v)=>point(q[0]+u*dx-dy/L*v,q[1]+u*dy+dx/L*v,.016)
 const shade=mix(P.pave,P.snow,.30),seam=mix(shade,P.stone,.32)
 poly([at(.22,0),at(.77,0),at(.77,5.1),at(.22,5.1)],shade,seam,.20*s)
 if(s>1.3){
  for(let i=1;i<=5;i++)line([at(.22,i*.85),at(.77,i*.85)],seam,.050*s)
  for(let i=0;i<5;i++)for(let j=1;j<25;j++){
   const u=.22+.55*(j-(i%2?.5:0))/25
   line([at(u,i*.85),at(u,(i+1)*.85)],seam,.050*s)
  }
 }
}


// Front gravel lay-by, separate from the OSM lot across Zámecká and the
// venue's private event parking. The raised entrance and gate stay clear.
export const valeaParking={
 id:-170397,k:'parking',unmarked:true,
 rings:[[[306.1,375.3],[312.9,372.9],[315.5,381.8],[317.2,399],[323.7,426.0],[313.5,428.1],[311.5,418.4],[308.7,405.8],[307,389.4]]],
 b:[306.1,372.9,323.7,428.1],reviewedBays:[
  [310,377,2.98],[310.51,380.1,2.98],[311.02,383.2,2.98],[311.53,386.3,2.98],
  [312.05,389.4,2.98],[318.60,417.3,2.98],[319.11,420.4,2.98]
 ]
}
export const castleCourtGate={
 id:-170398,position:[302.0,363.7],through:282549770,
 pano:'https://www.google.com/maps/@?api=1&map_action=pano&pano=-1PD54aV4_r9KF1VhdGh1w&heading=308',heritage:'https://www.archmap.cz/cs/objekt/79789'
}
export function paintValeaRail(a,b){
 if(a.s<1.1||!b.faces.some(f=>f.j===valea.entranceEdge&&f.B[0]-f.A[0]>.4*a.s))return
 const {s,P,point,line}=a,ring=b.rings[0],V=ring[5],U=ring[4]
 const L=Math.hypot(U[0]-V[0],U[1]-V[1]),dx=(U[0]-V[0])/L,dy=(U[1]-V[1])/L
 const at=(d,h)=>point(V[0]+d*dx-dy*1.10,V[1]+d*dy+dx*1.10,h,b.base)
 const iron=mix('#2d3335',P.ink,.38)
 return ()=>{
  for(const [a,b] of [[.06,.46],[.63,.756],[.851,.995]]){
   const x=L*a,y=L*b
   for(const z of [.16,1.67])line([at(x,z),at(y,z)],iron,.064*s)
   for(let d=x;d<=y+.01;d+=.24)line([at(d,.10),at(d,1.67)],iron,d===x?.086*s:.043*s)
  }
 }
}
export function paintCourtGate(a){
 const {s,point,visible,cam,zbuf,poly,line,P}=a
 const {position:[x,y],id}=castleCourtGate
 if(s<.7||!visible(...point(x,y),18*s))return
 const base=cam.height(x,y),z0=(base-329)*RELIEF*s,depth=point(x,y)[1],posts=[]
 const at=(u,v,h)=>[...point(x+u*.16+v*.99,y+u*.99-v*.16,h,base),z0+h*UP*s]
 const face=(pts,tone)=>{const pp=pts.map(p=>at(...p));posts.push({pp,tone,key:zbuf?.face(id,pp),depth:pp.reduce((s,p)=>s+p[1]+p[2],0)/pp.length})}
 const stone='#ba9a73',front='#d2b185',dark='#93775b',tile='#905746',cornice='#ead7b8',plinth='#a88360'
 const block=(u,U,v,V,h,H,c=front,cap=c)=>{
  face([[u,v,h],[U,v,h],[U,v,H],[u,v,H]],c)
  face([[u,V,h],[U,V,h],[U,V,H],[u,V,H]],c)
  face([[u,v,h],[u,V,h],[u,V,H],[u,v,H]],mix(c,dark,.24))
  face([[U,v,h],[U,V,h],[U,V,H],[U,v,H]],mix(c,dark,.29))
  face([[u,v,H],[U,v,H],[U,V,H],[u,V,H]],cap)
 }
 const W=1.77,F=.68
 // Wings abut the actual north barn and corner of the Valea wing. They
 // are the wall returns, not extra freestanding pillars in the carriageway.
 block(-5.27,-2.62,-.52,.47,0,3.54,stone,tile)
 block(2.62,6.70,-.47,.50,0,2.38,'#c9ad8b',tile)
 block(-5.29,-2.62,-.63,.55,3.52,3.69,cornice,tile)
 block(2.62,6.73,-.60,.62,2.37,2.51,cornice,tile)
 for(const sign of [-1,1]){
  const span=(lo,hi,z,h,c)=>block(Math.min(sign*lo,sign*hi),Math.max(sign*lo,sign*hi),-F,F,z,h,c)
  span(W,2.66,0,3.86,front)
  for(const [lo,hi] of [[W+.11,W+.30],[W+.39,W+.55]]){
   block(Math.min(sign*lo,sign*hi),Math.max(sign*lo,sign*hi),.68,.78,.26,3.88,cornice)
  }
  span(W,2.64,0,.24,plinth)
  span(W+.07,2.66,3.82,3.99,cornice)
 }
 // Segmental arch: an open reveal, two molding rings and exposed brick
 // patches on its inside. No solid shutter spans the access.
 const arch=f=>2.79+1.23*Math.sqrt(Math.max(0,1-f*f))
 for(let i=0;i<24;i++){
  const l=-1+i/12,r=-1+(i+1)/12,u=W*l,U=W*r,h=arch(l),H=arch(r)
  for(const v of [-F,F]){
   face([[u,v,h],[U,v,H],[U,v,4.59],[u,v,4.59]],front)
   for(const [d,c] of [[.06,cornice],[.14,stone]])face([[u,v+Math.sign(v)*.021,h+d],[U,v+Math.sign(v)*.021,H+d],[U,v+Math.sign(v)*.021,H+d+.048],[u,v+Math.sign(v)*.021,h+d+.048]],c)
  }
  face([[u,-F,h],[U,-F,H],[U,F,H],[u,F,h]],i%8===1||i%11===2?tile:dark)
 }
 face([[-.17,F+.045,4.02],[.17,F+.045,4.02],[.23,F+.045,4.22],[-.23,F+.045,4.22]],cornice)
 block(-2.81,2.81,-.83,.81,4.57,4.72,cornice)
 block(-2.91,2.91,-.94,.92,4.70,4.82,stone,tile)
 block(-2.73,2.73,-.84,.85,4.81,4.93,cornice)
 const cap=u=>{
  const f=Math.abs(u)/2.69
  if(f>.91)return 4.98
  if(f<.29)return 5.37+.17*Math.cos(f/.29*Math.PI*.5)
  const t=(f-.29)/.62;return 4.98+.39*(1-t*t*(3-2*t))
 }
 for(let i=0;i<36;i++){
  const l=-2.69+i*5.38/36,r=l+5.38/36,L=cap(l),R=cap(r)
  for(const v of [-.68,.68]){
   face([[l,v,4.91],[r,v,4.91],[r,v,R],[l,v,L]],front)
   face([[l,v,L],[r,v,R],[r,v,R+.074],[l,v,L+.074]],tile)
  }
  face([[l,-.73,L+.074],[r,-.73,R+.074],[r,.73,R+.074],[l,.73,L+.074]],tile)
 }
 // Pale notice board on the wall south of the arch, not in the opening.
 face([[3.47,.527,.76],[4.4,.527,.76],[4.4,.527,1.58],[3.47,.527,1.58]],cornice)
 face([[-3.63,.506,1.0],[-3.11,.506,1.0],[-3.11,.506,1.36],[-3.63,.506,1.36]],'#c5a15e')
 posts.sort((p,q)=>p.depth-q.depth)
 a.add(depth,()=>{
  for(const o of posts)a.paint(o.key,()=>poly(o.pp,mix(o.tone,P.shadow,.32*a.t)))
  if(!zbuf)for(const o of posts)a.hits.push([id,o.pp,depth])
 })
}
export function paintCourtRamp(a){
 const {point,s,visible,poly,line,P}=a
 if(s<.76||!visible(...point(305,364),25*s))return
 const p=(u,v)=>point(302+u,363.7+v+.09*u,.025)
 const pos=(u,v)=>p(u,v)
 const c=mix('#ada08e',P.snow,.39),edge=mix(c,P.stone,.24)
 poly([pos(1.0,-1.7),pos(12.1,-2.3),pos(12.4,2.4),pos(1.0,1.7)],c,edge,.12*s)
 if(s>1.8)for(let i=1;i<23;i++){
  const u=1+i*.48
  for(let j=0;j<5;j+=2){
   const v=-1.52+j*.63
   line([p(u,v),p(u,v+.63)],edge,.05*s)
  }
 }
}
export function paintNorthBarnGable(a,b){
 if(b.id!==69728074||!b.faces.some(f=>f.j===5))return null
 const {point,s,zbuf,poly,line,P}=a, U=b.rings[0][5],V=b.rings[0][6],z0=(b.base-329)*RELIEF*s
 const steps=[[0,0],[.09,0],[.09,.73],[.18,.73],[.18,1.38],[.26,1.38],[.26,2.12],[.34,2.12],[.34,2.87],[.43,2.87],[.43,3.44],[.57,3.44],[.57,2.87],[.66,2.87],[.66,2.12],[.74,2.12],[.74,1.38],[.82,1.38],[.82,.73],[.91,.73],[.91,0],[1,0]]
 const at=([f,h])=>[...point(U[0]+(V[0]-U[0])*f,U[1]+(V[1]-U[1])*f,b.H+h,b.base),z0+(b.H+h)*UP*s]
 const pp=steps.map(at),key=zbuf?.face(b.id,pp)
 return ()=>a.paint(key,()=>{poly(pp,mix('#d0b38b',P.shadow,.26+.36*a.t));line(pp,mix('#976648',P.shadow,.30),.17*s)})
}
