import {paintStateArms} from './town-hall-state-arms.js'
import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {drawSquareFrontGarland} from './square-front-garland.js'
import {townRow} from './town-row-layout.js'

// Two brackets on the north (square-facing) wall. Use world coordinates so
// the flags point into the square and never swivel with the camera.
export function townHallFlags(ring,H){
 const j=townRow.get(113989407).front
 const [x,y]=ring[j+1],[X,Y]=ring[j],L=Math.hypot(X-x,Y-y)
 const ux=(X-x)/L,uy=(Y-y)/L
 const nx=-uy,ny=ux
 return [-1,1].map(side=>{
  const u=L/2+side*6,ax=x+u*ux,ay=y+u*uy
  const dx=nx*.8+ux*.6*side,dy=ny*.8+uy*.6*side
  const at=(d,z)=>[ax+dx*d,ay+dy*d,z]
  const angle=Math.PI/9,c=Math.cos(angle),s=Math.sin(angle)
  // The brackets remain symmetric, but cloth on both follows the same breeze.
  const lateral=side===-1?.60:.73,normal=Math.sqrt(1-lateral*lateral)
  const fx=nx*normal-ux*lateral,fy=ny*normal-uy*lateral
  const hoist=at(1.33,H*.82)
  // 3:2 fly to hoist; the wedge reaches halfway across the fly.
  const v=(u,z)=>[hoist[0]+fx*(u*c-z*s),hoist[1]+fy*(u*c-z*s),hoist[2]-u*s-z*c]
  const A=v(0,0),B=v(2.4,0),C=v(2.4,1.6),D=v(0,1.6)
  const E=v(0,.8),F=v(2.4,.8)
  const rod=[at(.025,H*.46),A]
  const sample=(u,z,time,strength)=>{
   const p=v(u,z)
   const wave=strength*(u/2.4)**1.35*Math.sin(3.2*time-2.7*u+.55*z+.42*side)
   return [p[0]-fy*wave,p[1]+fx*wave,p[2]+wave*.22]
  }
  // Facing the north facade: the eastern (viewer-left) bracket is the place of honour.
  const kind=side===-1?'cz':'eu'
  return {kind,rod,outline:[A,B,C,D],bands:[[A,B,F,E],[E,F,C,D],[A,v(1.2,.8),D]],sample}
 })
}

export function drawTownHallPoles(a,b){
 const {s,point,P,zbuf,line}=a
 if(s<.85||(!zbuf&&!b.faces.some(f=>f.j===townRow.get(b.id).front)))return null
 const v=([x,y,z])=>[...point(x,y,z,b.base),((b.base-329)*RELIEF+z*UP)*s]
 const rods=townHallFlags(b.rings[0],b.H).map(({rod})=>{
  const [A,B]=rod.map(v),width=.075*s
  const sh=(p,d)=>[p[0],p[1]+d,p[2]-d]
  return {key:zbuf?.face(b.id,[sh(A,-width),sh(B,-width),sh(B,width),sh(A,width)]),rod:[A,B]}
 })
 return ()=>{for(const {key,rod} of rods)a.paint(key,()=>line(rod,mix('#4a4140',P.shadow,.16),.15*s))}
}

export function drawTownRowFront(a,b,f,{L,h,shade}){
 const row=townRow.get(b.id),j=f.j,{s,c,box,poly,P}=a
 const tint=x=>mix(x,P.shadow,shade),front=j===row.front
 const white=tint('#eee9dd'),glass=tint('#4e616a'),stone=tint('#a49587'),metal=tint('#777b7a'),wood=tint('#765341')
 // A narrow eave and simpler sides; decorate public frontages only.
 box(0,-h,L,.18*s,tint('#dbcec0'))
 box(0,-.40*s,L,.40*s,stone)
 if(!front && j!==row.side)return false
 box(0,-h,L,h,tint(row.wall))
 const R=(X,Y,w,d,col)=>box(X*s,-Y*s,w*s,d*s,col)
 const band=(z,w,col=white,l=0,r=1)=>box(l*L,-z*s,(r-l)*L,w*s,col)
 function panes(u,W,z,H,{columns=2,beam=.27,frame=white,fill=glass,door=false}={}){
  const X=u*L/s,w=Math.min(W,L/s*.89),left=X-w/2
  R(left-.07,z+.07,w+.14,H+.11,frame)
  R(left,z,w,H,fill)
  for(let n=1;n<columns;n++)R(left+w*n/columns-.03,z,.06,H,frame)
  if(beam!==0)R(left,z-H*beam,w,.065,frame)
  if(door){
   R(X-.038,z-.92,.076,.26,frame)
   R(left,z-H+.24,w,.19,frame)
   R(left-.09,.09,w+.18,.09,stone)
  }
 }
 function strip(l,r,z,H,columns,frame=white){
  const width=(r-l)*L/s
  panes((l+r)*.5,width,z,H,{columns,frame,beam:.27})
 }
 function label(u,z,W,text,weight='bold',color='#36404a',bg=null,size=.39){
  if(bg)R(u*L/s-W/2,z,W,size*1.52,tint(bg))
  if(s<1.46)return
  c.textAlign='center';c.font=weight+' '+Math.max(3,s*size)+'px sans-serif';c.fillStyle=tint(color)
  c.fillText(text,u*L,(-z+size*1.17)*s,W*s*.96)
 }
 if(row.style==='cafe'||row.style==='shops'||row.style==='police'){
  const cafe=row.style==='cafe',shops=row.style==='shops',police=row.style==='police'
  band(.32,.32,tint(cafe?'#948779':'#6e6660'))
  band(3.21,2.89,tint(cafe?'#e4ded2':shops?'#cea58d':'#b0a393'))
  band(3.40,.17,tint('#c6bcaa'))
  band(h/s-.08,.15,white)
  if(cafe&&!front){
   for(const u of [.15,.37,.59,.81])panes(u,Math.min(L/s*.203,2.25),2.88,2.23)
   strip(.41,.90,5.88,1.43,7)
   return true
  }
  if(cafe||shops){
   for(const z of [5.93,8.03]){
    strip(.055,.413,z,1.46,7,shops?metal:white)
    strip(.464,.561,z,1.36,2,shops?metal:white)
    strip(.606,.951,z,1.46,6,shops?metal:white)
   }
  }else{
   strip(.045,.941,8.07,1.12,19)
   for(const u of [.136,.329,.531,.735,.9])panes(u,Math.min(3.24,L/s*.16),5.87,1.58,{columns:3})
   band(4.02,.105,white)
  }
  if(cafe){
   for(const u of [.097,.268,.435,.80,.935])panes(u,Math.min(L/s*.128,1.8),2.69,2.11)
   panes(row.doors[0],Math.min(1.65,L/s*.17),2.57,2.57,{columns:2,door:true})
   label(.585,3.184,Math.min(L/s*.65,7.8),'Kavárna K+K','italic bold','#243c55','#e9e3d6',.43)
  }else if(shops){
   panes(.13,2.49,2.85,2.32,{columns:2})
   panes(.29,1.53,2.66,2.66,{door:true})
   panes(.506,2.65,2.73,2.18,{columns:2})
   panes(.78,1.83,2.67,2.67,{door:true,frame:tint('#84573b')})
   panes(.926,1.18,2.64,1.98)
   label(.235,3.18,3.27,'OBUV','bold','#423e34','#eddfc9')
  }else if(police){
   band(.68,.68,tint('#513c37'))
   if(s>2.7){
    const mortar=tint('#94837c')
    for(let i=1;i<4;i++){
     const y=i*.165
     band(y,.021,mortar)
     for(let x=(i%2)*.24;x<L/s;x+=.48)R(x,y,.021,.167,mortar)
    }
   }
   strip(.027,.326,2.77,2.04,3)
   strip(.434,.741,2.77,2.04,3)
   panes(row.doors[0],1.79,2.77,2.77,{columns:2,door:true})
   panes(row.doors[1],1.52,2.57,2.57,{columns:2,door:true})
   for(const u of [.765,.793])R(u*L/s-.18,1.31,.36,1.20,tint('#524034'))
   label(.827,3.10,1.20,'POLICIE','bold','#25252a','#e6c668',.30)
   const W=Math.min(8.7,.45*L/s),X=.36*L/s,C='#174d82'
   R(X-W/2,3.71,W,.70,tint('#82b4de'))
   if(s>=1.46){
    c.fillStyle=tint(C);c.textAlign='left'
    c.font='bold '+Math.max(3,.365*s)+'px sans-serif'
    c.fillText('ČESKÁ',(X-.76)*s,-3.36*s,1.27*s)
    c.font=''+Math.max(2,.265*s)+'px sans-serif'
    c.fillText('spořitelna',(X-.76)*s,-3.10*s,1.31*s)
    const red=tint('#c5372e')
    R(X+.61,3.54,.34,.083,red);R(X+.61,3.40,.34,.088,red)
    R(X+.87,3.48,.082,.15,red);R(X+.615,3.42,.09,.13,red)
    a.ellipse((X+.78)*s,-3.61*s,.058*s,.051*s,red)
   }
  }
 }else if(row.style==='town'){
  band(.54,.54,tint('#8d7e76'))
  band(4.19,.25,white);band(4.40,.12,tint('#ba9a89'))
  band(h/s-.065,.19,white)
  for(const u of [.164,.29,.408,.546,.673,.799,.92]){
   const X=u*L
   panes(u,1.52,7.18,2.16);if(Math.abs(u-.548)>.055)panes(u,1.43,3.30,1.97)
   box(X-1.04*s,-7.42*s,2.08*s,.14*s,white)
   box(X-1.02*s,-4.96*s,2.04*s,.19*s,white)
   box(X-.67*s,-4.99*s,1.34*s,.12*s,tint('#8d4f43'))
  }
  // Slim glazed connector shared by the modern and historic streetscape.
  const X=.022*L,D=.084*L
  box(X,-h+.28*s,D,h-.44*s,tint('#685950'))
  for(let u=0;u<4;u++)for(let v=0;v<8;v++){
   box(X+u*D/4+.058*s,-h+.39*s+v*(h-.55*s)/8,D*.25-.116*s,(h-.66*s)/8-.077*s,tint(v%2?'#46515b':'#657277'))
  }
  for(const t of [.131,.469,.611,.972]){box(t*L-.107*s,-h+.24*s,.214*s,h-.64*s,white);box(t*L-.21*s,-4.5*s,.42*s,.24*s,white)}
  const door=row.doors[0],center=door*L/s,W=3.18,X0=center-W/2
  R(X0-.17,4.20,W+.34,4.20,white)
  R(X0,4.02,W,4.02,tint('#924a31'))
  R(X0+.083,3.94,W-.166,1.22,tint('#4a5357'))
  R(center-.49,3.95,.069,.76,tint('#8f432d'));R(center+.424,3.95,.069,.76,tint('#8f432d'))
  R(X0+.07,3.23,W-.14,.052,tint('#91492e'))
  label(door,3.13,W-.26,'MĚSTSKÝ ÚŘAD','bold','#f7eedb','#383333',.29)
  for(const [u,width] of [[.033,.125],[.18,.306],[.514,.306],[.843,.125]]){
   R(X0+u*W,2.63,width*W,2.02,tint('#485357'))
   R(X0+u*W,1.02,width*W,.075,tint('#c3b9a2'))
  }
  R(center-.11,1.46,.047,.29,tint('#c8c0af'));R(center+.062,1.46,.047,.29,tint('#c8c0af'))
  paintStateArms(a,center*s,-3.91*s,.50*s,.59*s)
 }else{
  band(.38,.38,tint('#806f5b'))
  band(h/s-.08,.14,tint('#ae8059'))
  for(const u of [.21,.51,.79])panes(u,1.55,4.84,1.44,{frame:tint('#7a5942'),columns:2})
  panes(.50,1.55,2.53,1.67,{frame:tint('#69523c')})
  for(const t of row.doors)panes(t,1.28,2.35,2.35,{frame:tint('#665047'),door:true,columns:2})
 }
 drawSquareFrontGarland(a,b.id,j,L,h)
 return true
}
