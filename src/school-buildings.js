import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {litWindow} from './day-rhythm.js'

// Address-matched facades; plans and pedestrian networks stay independent.
export const schoolBuildingSpecs=new Map([
 [113989454,['#eee4c9','#66514c',2,8.7,'library']],
 [55935890,['#e7dcdc','#58484c',2,6.65,'nursery-komenskeho']],
 [113989971,['#a7a896','#696c61',1,3.8,'capkova']],
 [394959882,['#f2df9e','#a35949',2,6.6,'nursery-trebetinska']],
 [113989461,['#e9dfbc','#874b3f',3,9.25,'letokruh']],
 [113989492,['#eeeae1','#777772',4,13.8,'school']],
])
export const flatSchoolRoof=id=>id===55935890||id===113989971
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function trebetinskaRoof(ring){
 if(ring.length!==8)return null
 const [A,B,C,D,E,F,G,H]=ring
 const P=lerp(A,B,.5),Q=lerp(D,C,.5)
 const R=lerp(P,Q,.235),S=lerp(P,Q,.765)
 const T=lerp(lerp(F,G,.5),lerp(E,H,.5),.44)
 const U=lerp(lerp(E,H,.5),lerp(R,S,.5),.34)
 const verts=[...ring,R,S,T,U].flatMap(([x,y],i)=>[Math.round(x*10),Math.round(y*10),[0,0,0,0,0,0,0,0,44,44,22,30][i]])
 return [verts,[[0,1,8],[1,2,9,8],[2,3,9],[3,4,11,9],[4,5,10,11],[5,6,10],[6,7,11,10],[7,0,8,11],[8,9,11]]]
}
// The rear classroom wings are lower and pitched. Split the exact source
// ring into three adjoining polygons (shared edges; no area added).
export function secondaryVolumes(r){
 if(r.length!==24)return null
 const line=p=>p[0]+.173*(p[1]-115)+183.8
 const cut=(i,j)=>lerp(r[i],r[j],line(r[i])/(line(r[i])-line(r[j])))
 const a=cut(4,5),b=cut(20,21),c=cut(12,13),d=cut(18,19)
 return [
  {ring:[a,...r.slice(5,13),c,d,r[19],r[20],b],edges:[4,5,6,7,8,9,10,11,12,-1,18,19,20,-1]},
  {ring:[...r.slice(0,5),a,b,...r.slice(21)],edges:[0,1,2,3,4,-1,20,21,22,23],wing:'north'},
  {ring:[c,...r.slice(13,19),d],edges:[12,13,14,15,16,17,18,-1],wing:'south'},
 ]
}
export function schoolWingRoof(ring){
 const along=([x,y])=>x+.174*y,across=([x,y])=>y-.174*x
 const u=ring.map(along),v=ring.map(across),lo=Math.min(...u),hi=Math.max(...u),mid=(Math.max(...v)+Math.min(...v))*.5
 const from=(x,y)=>[(x-.174*y)/(1+.174**2),(y+.174*x)/(1+.174**2)]
 const n=ring.length,vertices=[...ring,from(lo+(hi-lo)*.23,mid),from(lo+(hi-lo)*.86,mid)]
 const focus=i=>u[i]<(lo+hi)*.5?n:n+1
 const faces=ring.map((_,i)=>{const j=(i+1)%n;return [...new Set([i,j,focus(j),focus(i)])]})
 return [vertices.flatMap(([x,y],i)=>[Math.round(x*10),Math.round(y*10),i<n?0:42]),faces]
}
export function schoolPorchPlan(id){
 if(id===113989971)return {edge:12,t:.60,width:11.5,depth:1.55,z:2.55,slab:.16,posts:3,color:'#73776d'}
 if(id===394959882)return {edge:1,t:.47,width:2.45,depth:1.15,z:2.35,slab:.20,posts:0,color:'#a6614b'}
 if(id===113989461)return {edge:9,t:.51,width:5.3,depth:1.65,z:2.39,slab:.26,posts:2,color:'#e6e1d3'}
 if(id===113989492)return {edge:9,t:.50,width:10.1,depth:1.65,z:2.8,slab:.34,posts:3,color:'#e5e0d4'}
 return null
}
export function schoolPorch(a,b){
 const porch=schoolPorchPlan(b.id)
 if(!porch)return null
 const {edge,t,width,depth,z,slab,posts,color}=porch,ring=b.rings[0]
 const j=b.originalSchoolEdges?b.originalSchoolEdges.indexOf(edge):edge,p=ring[j],q=ring[(j+1)%ring.length]
 if(!p||!q)return null
 const len=Math.hypot(p[0]-q[0],p[1]-q[1]),w=Math.min(width*.5,len*Math.min(t,1-t)-.055)
 if(w<.5)return null
 const [x,y]=lerp(q,p,t),ux=(p[0]-q[0])/len,uy=(p[1]-q[1])/len
 const {s,point,P,zbuf}=a,zh=(b.base-329)*RELIEF*s,faces=[]
 const v=(u,d,h)=>[...point(x+u*ux-d*uy,y+u*uy+d*ux,h,b.base),zh+h*s*UP]
 const face=(pts,col)=>{const ps=pts.map(p=>v(...p));faces.push({ps,col,key:zbuf?.face(b.id,ps)})}
 const prism=(u0,u1,d0,d1,z0,z1,col,top)=>{
  const r=[[u0,d0],[u1,d0],[u1,d1],[u0,d1]]
  face(r.map(([u,d])=>[u,d,z1]),top)
  for(let i=0;i<4;i++){const [u,d]=r[i],[U,D]=r[(i+1)%4];face([[u,d,z0],[U,D,z0],[U,D,z1],[u,d,z1]],mix(col,P.shadow,i%2?.24:.08))}
 }
 if(b.id===394959882){
  // The small red hood is pitched over the south door, not a side entrance.
  const peak=z+.58
  face([[-w,0,z],[w,0,z],[w,depth,z],[-w,depth,z]],color)
  face([[-w,0,z],[-w,depth,z],[0,depth,peak],[0,0,peak]],mix(color,P.snow,.63))
  face([[0,0,peak],[0,depth,peak],[w,depth,z],[w,0,z]],mix(color,P.snow,.43))
  face([[-w,depth,z],[w,depth,z],[0,depth,peak]],'#ead2a4')
 }else prism(-w,w,0,depth,z,z+slab,color,mix(color,P.snow,b.id===113989971?.49:.65))
 for(let i=0;i<posts;i++){
  const u=(i/(posts-1)-.5)*(2*w-.46),r=b.id===113989971?.060:.13
  prism(u-r,u+r,depth-r*2-.08,depth-.08,0,z,b.id===113989971?'#555b55':color,color)
 }
 return ()=>{for(const f of faces)a.paint(f.key,()=>a.poly(f.ps,f.col,P.ink+'70',.075*s))}
}

export function drawReviewedSchool(a,b,f,{L,h,tint}){
 if(!schoolBuildingSpecs.has(b.id)&&b.id!==113988941)return false
 const {id,kind,levels}=b,{s,c,P}=a,{j,len}=f
 const tone=col=>mix(col,P.shadow,tint)
 const rect=(x,y,w,H,col)=>{if(w>0&&H>0)a.box(x,y,w,H,tone(col))}
 const base=(H,col)=>rect(0,-H,L,H,col)
 const band=(y,H,col)=>rect(0,y,L,H,col)
 const fore=b.schoolWing?null:schoolPorchPlan(id)
 const hasEntry=fore?.edge===j,entry=hasEntry?L*fore.t:null
 const porchDoorWidth=id===113989492?4.8:id===113989461?2.45:1.6
 const window=(x,y,w,H,column,row,{frame='#edece4',bars=2,transom=false,shutter=false}={})=>{
  const rim=Math.max(.4,.095*s),glass=litWindow(id,kind,j,column,row,a.activity,a.t)?'#f5c377':'#52666c'
  rect(x-w/2-rim,y-rim,w+2*rim,H+2*rim,frame)
  rect(x-w/2,y,w,H,shutter&&((column+row*2+j)%5===0)?'#615f5a':glass)
  for(let k=1;k<bars;k++)rect(x-w/2+w*k/bars-.047*s,y,.094*s,H,frame)
  if(transom)rect(x-w*.5,y+H*.60,w,.10*s,frame)
  rect(x-w*.53,y+H+.085*s,w*1.06,.105*s,frame)
 }
 const bays=(n,row,y,H,w,opts)=>{
  for(let i=0;i<n;i++){
   const x=L*(i+.5)/n
   if(row===0&&entry!==null&&Math.abs(x-entry)<(porchDoorWidth*.5+.35)*s+w*.44)continue
   window(x,y,Math.min(w,L/n*.75),H,i,row,opts)
  }
 }
 const door=(x,w,H,frame='#ecede6')=>{
  rect(x-w*.53,-H-.13*s,w*1.06,H+.13*s,frame)
  rect(x-w*.48,-H+.12*s,w*.96,H-.12*s,'#4e6167')
  rect(x-.065*s,-H,.13*s,H,frame)
  rect(x-w*.47,-H*.53,w*.94,.11*s,frame)
 }
 if(id===113989454){
  // Historic envelope shared by the library and nursery: tall bays, rusticated
  // ground floor and rich relief over the floor and below the roof.
  base(h*.44,'#e1ddc8');base(h*.065,'#a18d76')
  band(-h,.43*s,'#c6af8a');band(-h+.41*s,.17*s,'#f1e4c4')
  band(-h*.476,.27*s,'#d7c09d');band(-h*.446,.15*s,'#f2e7cb')
  for(let i=1;i<=5;i++)band(-h*.08-i*h*.058,.045*s,'#a79c86')
  const n=Math.max(1,Math.round(len/2.5))
  for(let i=0;i<n;i++){
   const x=L*(i+.5)/n,W=Math.min(1.02*s,L/n*.47)
   const mapped=(f.mappedDoors||[]).find(d=>Math.abs(x-d.t*L)<L/n*.52)
   const blank=[1,2,3,5,6,7,9,15].includes(j)
   if(blank)continue
   rect(x-W*.7,-h*.85,W*1.4,h*.31,'#d9c49f')
   rect(x-W*.76,-h*.86,W*1.52,.11*s,'#eddfc0')
   window(x,-h*.815,W,h*.253,i,1,{transom:true})
   if(mapped)door(L*mapped.t,1.3*s,h*.36)
   else window(x,-h*.363,W,h*.24,i,0,{transom:true})
   if(s>1.3)for(const d of [-1,1]){
    rect(x+d*W*.865-.09*s,-h*.857,.18*s,h*.325,'#f1dfb8')
    rect(x+d*W*.865-.12*s,-h*.862,.24*s,.12*s,'#c6ae88')
   }
  }
  return true
 }
 if(id===55935890){
  const n=Math.max(1,Math.round(len/4.15)),hw=h*.5
  const stripe=(x,w)=>{
   rect(x,-h+.18*s,w,h-.18*s,'#bf766d')
   const pitch=.115*h
   for(let i=0;i<4;i++)rect(x,-h+.15*s+i*pitch,w,.40*pitch,'#e5d7cf')
  }
  if(j===6||j===0||j===7||j===5){stripe(0,L*.22);stripe(L*.71,L*.29)}
  else if(len>5)stripe(0,L*.30)
  band(-h,.21*s,'#645455');base(.29*s,'#857872')
  bays(n,1,-h*.83,hw*.38,2.25*s,{bars:2})
  bays(n,0,-h*.40,hw*.37,2.25*s,{bars:2})
  return true
 }
 if(id===113989971){
  if([14,16,18,21,24,25].includes(j))base(h,'#c5c6bc')
  band(-h,.25*s,'#777c6b');base(.27*s,'#767a6e')
  if(len>2.8){
   const n=Math.max(1,Math.round(len/3.65))
   for(let i=0;i<n;i++){
    const x=L*(i+.5)/n,w=Math.min(1.34*s,L/n*.53)
    if(entry!==null&&Math.abs(x-entry)<1.70*s)continue
    if([4,12,25].includes(j))rect(x+w*.52,-h*.67,.25*s,h*.46,'#c08653')
    window(x,-h*.66,w,h*.43,i,0,{bars:2})
   }
  }
  if(entry!==null){rect(entry-1.10*s,-h*.69,.28*s,h*.69,'#bb7c4c');door(entry,porchDoorWidth*s,Math.min(h*.70,2.05*s))}
  return true
 }
 if(id===394959882){
  base(.52*s,'#8e9292')
  for(const d of [-.11,0,.11])band(-h*.49+d*s,.057*s,'#c3845b')
  band(-h,.18*s,'#cda97a')
  if(j!==2&&j!==3&&len>3.7){
   const n=Math.max(1,Math.round(len/3.8))
   bays(n,1,-h*.82,h*.26,1.38*s,{transom:true})
   bays(n,0,-h*.41,h*.25,1.38*s,{transom:true})
  }
  if(entry!==null)door(entry,porchDoorWidth*s,Math.min(h*.39,2.25*s))
  return true
 }
 if(id===113989461){
  base(.24*s,'#8f8276');band(-h,.18*s,'#9b8a80')
  if(j===9){
   rect(0,-h,L,h,'#8b9380')
   const W=Math.min(3.55*s,L*.76)
   for(let i=0;i<5;i++)window(L*.5,-h*.85+i*h*.13,W,h*.097,i,1,{bars:3,frame:'#434e4e'})
   const X=L*.5,y=-h*.86
   a.poly([[X-W*.5,y],[X,y-h*.073],[X+W*.5,y]],tone('#647980'),tone('#394747'),.11*s)
   if(entry!==null)door(entry,porchDoorWidth*s,Math.min(h*.29,2.15*s))
  }else if(len>4.5){
   const n=Math.max(1,Math.round(len/2.65))
   for(let k=0;k<levels;k++)bays(n,k,-h*((k+.73)/levels),h*.147,1.20*s,{transom:true})
  }
  return true
 }
 if(id===113988941){
  base(.37*s,'#898d79');band(-h,.18*s,'#a5a9a0')
  if(j===0||j===2)bays(Math.max(1,Math.round(len/3.2)),0,-h*.71,h*.46,1.10*s,{transom:true})
  return true
 }
 // Masarykova SŠ: four rows of white/grey bays and external louvres.
 const n=Math.max(1,Math.round(len/((j===7||j===9)?3.35:3.12)))
 if(j>=0&&len>=3.8)for(let k=0;k<levels;k++)bays(n,k,-h*((k+.77)/levels),h*.131,(j===7||j===9?2.46:1.72)*s,{shutter:true,frame:'#e2ded1'})
 if(entry!==null){
  rect(0,-h*.25,L,h*.25,'#ddd8ce')
  door(entry,porchDoorWidth*s,h*.222)
  if(s>1.08){
   c.fillStyle=tone('#234b77');c.font='bold '+Math.max(3,.49*s)+'px sans-serif';c.textAlign='center'
   c.fillText('Masarykova střední škola Letovice',entry,-h*.248,L*.91)
  }
 }
 return true
}

// Two dormers over the courtyard and four over the pitch, as seen on
// the ČÚZK roof image. Sample the already mapped roof so no dormer floats.
const spektrumDormers=[[-202.4,407.65,-1],[-186.9,406.3,-1],[-206.5,421.0,1],[-200.9,420.05,1],[-185.8,417.8,1],[-179.5,416.45,1]]
export function spektrumRoofHeight([x,y],roof){
 if(!roof?.length)return null
 const [v,faces]=roof
 for(const [a,...tail] of faces){
  for(let i=1;i<tail.length;i++){
   const b=tail[i-1],c=tail[i],ax=v[3*a]/10,ay=v[3*a+1]/10,bx=v[3*b]/10-ax,by=v[3*b+1]/10-ay,cx=v[3*c]/10-ax,cy=v[3*c+1]/10-ay,det=bx*cy-cx*by
   if(Math.abs(det)<.01)continue
   const u=((x-ax)*cy-(y-ay)*cx)/det,w=(bx*(y-ay)-by*(x-ax))/det
   if(u>=-.00001&&w>=-.00001&&u+w<=1.00001)return (v[3*a+2]*(1-u-w)+v[3*b+2]*u+v[3*c+2]*w)*.0735
  }
 }
 return null
}
export function spektrumRoofDetails(a,b){
 if(b.id!==113989461||a.s<1.28||!b.pts)return null
 const {s,point,P,zbuf}=a,offset=(b.base-329)*RELIEF*s,plan=[]
 for(const [x,y,side] of spektrumDormers){
  const floor=spektrumRoofHeight([x,y],b.roofData)
  if(floor===null)continue
  const p=(u,d,h)=>{
   const H=b.H+floor+h
   return [...point(x+u*.987+d*side*.16,y-u*.16+d*side*.987,H,b.base),offset+H*s*UP]
  }
  const face=(ps,color)=>plan.push({ps,color,k:zbuf?.face(b.id,ps)})
  const L=p(-.93,.36,-.23),R=p(.93,.36,-.23),lt=p(-.93,.36,.91),rt=p(.93,.36,.91),tip=p(0,.36,1.43)
  const back=p(0,-1.23,1.33),bl=p(-.93,-1.23,.67),br=p(.93,-1.23,.67)
  face([L,R,rt,tip,lt],mix('#eae8db',P.shadow,.16+.26*a.t))
  face([L,lt,bl],mix('#b6beb7',P.shadow,.23+.26*a.t))
  face([R,br,rt],mix('#a4afa8',P.shadow,.25+.26*a.t))
  face([tip,back,bl,lt],mix('#6c6063',P.snow,.5))
  face([tip,rt,br,back],mix('#6c6063',P.snow,.65))
  face([p(-.61,.39,.03),p(.61,.39,.03),p(.61,.39,.69),p(-.61,.39,.69)],'#536872')
  face([p(-.050,.405,.03),p(.050,.405,.03),p(.050,.405,.69),p(-.050,.405,.69)],'#dddaca')
 }
 return ()=>{for(const f of plan)a.paint(f.k,()=>a.poly(f.ps,f.color,P.ink+'85',.072*s))}
}
