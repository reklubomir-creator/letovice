import {mix} from './palette.js'
import {litWindow} from './day-rhythm.js'

// J. Haška 1096/16 and 1095/14: August 2026 Street View and ČÚZK orthophoto.
// Four full exterior window bands, a pitched attic (five registered storeys).
// Keep the measured building outline; edge numbering uses q -> p.
export const haskaDoublehouse=new Map([
 [113989190,{west:[2,0,8],east:[4,6],outside:3,shared:7,door:.58}],
 [113989049,{west:[9,7,5],east:[1,3],outside:4,shared:0,door:.61}]
])
export function haskaFacadeLayout(b,j){
 const spec=haskaDoublehouse.get(b.id)
 if(!spec)return null
 const [w0,w1,w2]=spec.west,[e0,e1]=spec.east
 const front=j===w0||j===w1||j===w2
 const rear=j===e0||j===e1
 if(j===w1)return {windows:[.50],doors:[spec.door],stairs:[spec.door],balconies:[0],front:true,rear:false,blank:false}
 if(j===w0||j===w2)return {windows:[.24,.70],doors:[],stairs:[],balconies:j===w0?[0]:[1],front:true,rear:false,blank:false}
 if(rear)return {windows:[.21,.51,.80],doors:[],stairs:[],balconies:[],front:false,rear:true,blank:false}
 if(j===spec.outside)return {windows:[.50],doors:[],stairs:[.50],balconies:[],front:false,rear:false,blank:false,end:true}
 return {windows:[],doors:[],stairs:[],balconies:[],front,rear,blank:true}
}
export function paintHaskaDoublehouse(a,b,f,{L,h,shade}){
 const g=haskaFacadeLayout(b,f.j)
 if(!g)return false
 const {s,c,path,box,poly,P}=a
 c.save();path(f.outline);c.clip()
 const col=(k,d=0)=>mix(k,P.shadow,Math.min(.78,shade+d))
 const hh=h/4
 const R=(x,y,w,z,k,d=0)=>{if(w>0&&z>0)box(x,y,w,z,col(k,d))}
 R(0,-h,L,h,'#efd5ae')
 if(g.end){
  // Photographed Bezručova gable: terracotta/pink zigzag and a single narrow stair strip.
  poly([[0,-h*.83],[L*.25,-h*.78],[L*.48,-h*.86],[L*.62,-h*.73],[L,-h*.77],[L,0],[0,0]],col('#d3a096'))
  poly([[0,-h*.30],[L*.23,-h*.33],[L*.45,-h*.23],[L*.74,-h*.35],[L,-h*.35],[L,0],[0,0]],col('#ac6651'))
  R(L*.43,-h,L*.15,h,'#ecd0a2')
 }else if(g.front){
  R(0,-h,L,h,'#e7c2a0')
  // Cream vertical pilasters and peach loggia recesses, not generic grey slab cladding.
  const span=g.doors.length?L*.20:L*.08
  R(0,-h,span,h,'#f3e5c9');R(L-span,-h,span,h,'#f3e5c9')
 }else if(g.rear){R(0,-h,L*.12,h,'#f2dfbe');R(L*.88,-h,L*.12,h,'#f2dfbe')}
 R(0,-hh*.23,L,hh*.23,'#805249')
 for(let j=0;j<g.windows.length;j++){
  const X=L*g.windows[j],bal=g.balconies.includes(j),small=g.end||(!bal&&g.front),door=g.doors.some(t=>Math.abs(X-L*t)<1.9*s)
  const W=Math.min(L*(g.windows.length===1?.67:.42),s*(bal?3.15:small?1.22:1.75)),hi=hh*(bal?.54:small?.43:.49)
  for(let k=0;k<4;k++){
   const bottom=-hh*k,top=bottom-hh*.82
   if(k===0&&door)continue
   if(bal)R(X-W*.56,top-hh*.10,W*1.12,hh*.87,'#a97753',.085)
   R(X-W*.43,top,W*.86,hi,'#f2e7d7')
   const lit=litWindow(b.id,'apartments',f.j,j,k,a.activity,a.t,b.nightWindows)
   R(X-W*.37,top+.07*s,W*.74,hi-.14*s,lit?'#ffc348':'#526d7d')
   R(X-.044*s,top+.06*s,.088*s,hi-.10*s,'#f2e7d7')
   if(bal){
    const base=bottom-hh*.09,rail=hh*.34,bw=W*1.15
    R(X-bw/2,base-rail,bw,rail,'#865739',.04)
    // Wood slats above a readable snow-covered sill.
    if(s>.9)for(let q=1;q<9;q++)R(X-bw/2+bw*q/9,base-rail+.12*s,.066*s,rail-.17*s,'#c6a37b')
    R(X-bw*.52,base-rail,bw*1.04,.10*s,'#754a32');R(X-bw*.52,base,bw*1.04,.16*s,'#f1e4cd')
    R(X-bw*.52,base-.035*s,bw*1.04,.065*s,'#f3f5ff')
   }
  }
 }
 for(const t of g.doors){
  const X=L*t,W=Math.min(1.95*s,L*.76),D=hh*.76
  R(X-W*.57,-D,W*1.14,D,'#f7ead5')
  R(X-W*.47,-D+.10*s,W*.94,D-.10*s,'#6f858b')
  R(X-W*.37,-D+.18*s,W*.74,D*.57,'#405c70')
  R(X-.06*s,-D,.12*s,D,'#e9dfcd')
  R(X-W*.47,-D*.37,W*.94,.10*s,'#f2e7d7')
  R(X-W*.68,-D-.12*s,W*1.36,.16*s,'#8a6547')
 }
 c.restore();return true
}

// Gabled dormers over the street-facing entrance and opposite roof slope.
// Their front triangle is glazed; the remaining two planes are roof faces.
// Mesh is kept inside the actual building footprint.
export function addHaskaDormers(b,mesh){
 const spec=haskaDoublehouse.get(b.id)
 if(!spec)return mesh
 const [xyz,faces]=mesh,ring=b.rings[0],ridge=ring[spec.west[1]],next=ring[(spec.west[1]+1)%ring.length]
 const [x,y]=ridge.map((v,i)=>(v+next[i])/2)
 const ux=(ridge[0]-next[0])/Math.hypot(ridge[0]-next[0],ridge[1]-next[1]),uy=(ridge[1]-next[1])/Math.hypot(ridge[0]-next[0],ridge[1]-next[1])
 const nx=Math.abs(uy),ny=ux* Math.sign(uy)*-1
 const append=(cx,cy,side,width)=>{
  const p=xyz.length/3,ox=nx*side,oy=ny*side
  const corner=(u,d,z)=>[(cx+ux*u+ox*d)*10,(cy+uy*u+oy*d)*10,z*10]
  xyz.push(...corner(-width/2,.12,.20),...corner(width/2,.12,.20),...corner(0,.12,2.0),...corner(0,3.8,2.7))
  faces.push([p,p+1,p+2],[p,p+2,p+3],[p+1,p+3,p+2])
 }
 append(x,y,1,2.7)
 // The small opposite dormer seen in orthophoto: align with the eastern wall.
 const p=ring[spec.east[0]],q=ring[(spec.east[0]+1)%ring.length],t=.88
 append(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,-1,2.7)
 return mesh
}
export function paintHaskaDormer(a,b,ps,indices){
 if(!haskaDoublehouse.has(b.id)||indices.length!==3||indices.some(i=>i<20))return false
 const [A,B,C]=ps,{poly,line,s,P}=a
 if(!([20,24].includes(indices[0])&&indices[1]===indices[0]+1&&indices[2]===indices[0]+2)){
  poly(ps,mix(b.roof,P.snow,.67),mix(b.roof,P.ink,.22),.095*s);return true
 }
 const mixp=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t)
 poly(ps,mix('#f1d8b0',P.shadow,.16+.28*a.t),b.roof,.12*s)
 const M=mixp(A,B,.5),baseL=mixp(A,M,.18),baseR=mixp(B,M,.18),peak=mixp(M,C,.78)
 poly([baseL,baseR,peak],mix('#587583',P.shadow,.18+.36*a.t),'#ece9da',.08*s)
 line([mixp(baseL,baseR,.5),peak],'#e9e3ce',.07*s)
 return true
}
