import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {litWindow} from './day-rhythm.js'

// North of the two panel buildings in local photography. Front is east.
export const pruchodni={id:55936014,edge:1,levels:6,eave:17.65,door:.59,position:[726.6,200.3],parking:282549820}
const plum='#a45247'
const trim='#e6dfd1'
const stone='#584746'

export function paintPruchodniFront(a,b,f,{L,h,shade}){
 if(b.id!==pruchodni.id||f.j!==pruchodni.edge||L<3*a.s)return false
 const {s,box,line,ellipse,t,P}=a
 const color=c=>mix(c,P.shadow,shade),windowShades=['#ffd088','#f3d9b2','#d8e6e5','#f1b6ba','#c8d2ed']
 const Y=z=>-z*s*UP
 box(0,Y(b.H),L,h,color('#e4e0d8'))
 box(0,Y(1.70),L,-Y(1.70),color(stone))
 const columns=[.267,.418,.571,.730],pitch=2.57
 for(let k=0;k<6;k++)for(let j=0;j<columns.length;j++){
  const u=columns[j]*L,X=u-.84*s,w=1.68*s,z=1.91+k*pitch,B=Y(z+1.48),H=Y(z)-B
  if(k===0&&j===2)continue
  const lit=litWindow(b.id,'apartments',f.j,j,k,a.activity,t),fill=lit?windowShades[(k*7+j)%windowShades.length]:color('#465362')
  box(X-.09*s,B-.05*s,w+.18*s,H+.10*s,color('#b7b2ac'))
  box(X,B,w,H,color('#f2ece3'))
  box(X+.075*s,B+.074*s,w-.15*s,H-.148*s,fill)
  box(X+w*.44,B,.066*s,H,color(trim))
  line([[X-.09*s,B+H],[X+w+.09*s,B+H]],color('#989694'),.072*s)
 }
 for(const u of [.292,.41,.69,.796,.898])box(u*L-.36*s,Y(1.25),.72*s,.34*s,color('#a39d98'))
 for(const u of [.337,.497,.660])line([[u*L,Y(1.7)],[u*L,Y(b.H-.14)]],color('#c6c1ba'),.048*s)
 const E=pruchodni.door*L
 box(E-1.13*s,Y(3.21),2.26*s,Y(.74)-Y(3.21),color('#524745'))
 box(E-.77*s,Y(2.65),1.54*s,Y(.79)-Y(2.65),color('#edebe6'))
 box(E-.68*s,Y(2.56),1.36*s,Y(.87)-Y(2.56),color('#435765'))
 box(E-.035*s,Y(2.65),.07*s,Y(.79)-Y(2.65),color('#e8e4de'))
 ellipse(E,Y(2.96),.11*s,.108*s,t>.18?'#ffe5b6':color('#ecede8'))
 return true
}
export function pruchodniParts(a,b){
 if(b.id!==pruchodni.id||!b.faces.some(f=>f.j===pruchodni.edge))return
 const {point,s,P,poly,line,t,zbuf}=a,{base}=b,ring=b.rings[0],Z0=(base-329)*RELIEF*s
 const V=ring[2],V0=ring[1],dx=V0[0]-V[0],dy=V0[1]-V[1],L=Math.hypot(dx,dy),faces=[]
 const p=(u,v,h)=>[...point(V[0]+u*dx-dy/L*v,V[1]+u*dy+dx/L*v,h,base),Z0+h*s*UP]
 const face=(coord,color)=>{const pp=coord.map(v=>p(...v));faces.push({pp,color,key:zbuf?.face(b.id,pp),d:pp.reduce((s,[x,y,z])=>s+y+z,0)/pp.length})}
 const platform=(u,U,v,z,h,H,fill)=>{face([[u,v,z],[U,v,z],[U,v,H],[u,v,H]],fill);face([[u,0,z],[u,v,z],[u,v,H],[u,0,H]],mix(fill,'#725f5a',.19));face([[U,0,z],[U,v,z],[U,v,H],[U,0,H]],mix(fill,'#a78d7e',.27));face([[u,0,h],[U,0,h],[U,v,h],[u,v,h]],trim)}
 for(const side of [.105,.894])for(let i=0;i<6;i++){
  const u=side-.061,U=side+.061,H=1.8+2.57*i,v=1.02
  platform(u,U,v,H-.17,H,H,trim)
  platform(u+.005,U-.005,v,H,H+.78,H+.78,plum)
  if(i===5)platform(u,U,v,H+2.03,H+2.16,H+2.16,trim)
 }
 const u=pruchodni.door-.073,U=pruchodni.door+.073
 platform(u,U,1.14,.55,.75,.75,trim)
 platform(u-.025,U+.025,.96,2.77,2.92,2.92,'#afb4b0')
 for(let j=0;j<4;j++){
  const z=j*.18,v=2.02-j*.20
  face([[u,v,z],[U,v,z],[U,v,z+.18],[u,v,z+.18]],'#b2a898')
  face([[u,v,z+.18],[U,v,z+.18],[U,v-.20,z+.18],[u,v-.20,z+.18]],trim)
 }
 faces.sort((u,v)=>u.d-v.d)
 return ()=>{
  for(const f of faces)a.paint(f.key,()=>poly(f.pp,mix(f.color,P.shadow,.32*t),'#4a434e60',.063*s))
  const rail=mix('#9da4aa',P.shadow,.2+.43*t)
  if(s>1.3)for(const x of [u,U]){
   line([p(x,1.10,1.66),p(x,2.07,.91)],rail,.083*s)
   for(let j=0;j<5;j++)line([p(x,1.10+j*.235,.74-j*.16),p(x,1.10+j*.235,1.66-j*.18)],rail,.045*s)
  }
  if(t>.16&&s>1.15){
   const H=1.80+2.57*2+.81,start=.842,end=.947
   const leds=Array.from({length:18},(_,i)=>p(start+(end-start)*i/17,1.04,H+.07*Math.sin(i*1.27)))
   line(leds,'#eea74e',.072*s)
   for(const [x,y] of leds)a.spark(x,y,Math.max(.35,.07*s),'#ffe3a2',false)
  }
 }
}
export function paintPruchodniSolar(a,b){
 if(b.id!==pruchodni.id||!b.flat||a.s<1.6)return
 const {point,poly,line,P,s}=a,[A,B,C,D]=b.rings[0],at=(u,v)=>point(A[0]+u*(B[0]-A[0])+v*(D[0]-A[0]),A[1]+u*(B[1]-A[1])+v*(D[1]-A[1]),b.H+.065,b.base)
 a.paint(b.roofKey,()=>{
  const col=mix('#344b64',P.shadow,.28*a.t)
  for(let i=0;i<6;i++)for(let j=0;j<9;j++){
   const u=.18+i*.105,v=.18+j*.069
   poly([at(u,v),at(u+.094,v),at(u+.094,v+.058),at(u,v+.058)],col,'#9babb4',.07*s)
  }
 })
}


export function paintPruchodniParking(a,zone){
 const {s,c,point,line,poly,visible,P}=a
 if(!zone||s<.72||!visible(...point(743,205),32*s))return
 const ring=zone.rings[0],pts=ring.map(p=>point(...p,.020)),base=mix('#baa997',P.snow,.53)
 poly(pts,base,mix('#989089',P.snow,.33),.16*s)
 if(s<1.6)return
 c.save();c.beginPath();c.moveTo(...pts[0].slice(0,2));for(const q of pts.slice(1))c.lineTo(...q.slice(0,2));c.closePath();c.clip()
 const {b:[x,y,X,Y]}=zone,color=mix('#a89c8d',P.snow,.42)
 for(let row=0;row<(Y-y)/.47;row++){
  const v=y+row*.47
  line([point(x,v,.025),point(X,v-.09,.025)],color,.038*s)
  for(let u=x+(row%2?.44:0);u<X;u+=.88)line([point(u,v,.025),point(u,v+.47,.025)],color,.033*s)
 }
 for(const v of [200.2,208.3,215.05])line([point(750.2,v,.028),point(751.0,v,.028)],mix('#c2a051',P.snow,.14),.12*s)
 c.restore()
}
