import {mix} from './palette.js'
import {RELIEF,UP} from './geo.js'

export const stationFront={id:273611448,edge:3,doors:[.22,.55],canopy:{from:.155,to:.625,depth:1.04,z:3.37,thickness:.15}}

// Layout is measured from the photographed street face. Edge t starts at
// the southern corner (q). Keep the existing pedestrian doorway anchors.
export function paintStationFront(a,b,f,{L,h,shade}){
 if(b.id!==stationFront.id||f.j!==stationFront.edge)return false
 const {s,c,box,line,P}=a,Y=z=>-z*h/b.H,C=col=>mix(col,P.shadow,shade)
 const window=(t,z,w,m)=>{
  const left=t*L-w*s/2,top=Y(z+m),bot=Y(z)
  box(left-.08*s,top-.08*s,(w+.16)*s,bot-top+.15*s,C('#f1eddd'))
  box(left,top,w*s,bot-top,a.t>.67&&z<3&&t<.38?'#bc9c58':C('#53626c'))
  if(s>1.3){
   line([[left+w*s/2,top],[left+w*s/2,bot]],C('#eee9dd'),.08*s)
   for(const u of [.31,.60])line([[left,top+(bot-top)*u],[left+w*s,top+(bot-top)*u]],C('#dedbcf'),.055*s)
  }
  box(left-.11*s,bot,(w+.22)*s,.065*s,C('#8c8a83'))
 }
 box(0,Y(.37),L,-Y(.37),C('#333537'))
 box(0,Y(b.H),L,.17*s,C('#828274'))
 for(const t of [.078,.204,.330,.454,.579,.703,.830,.947])window(t,5.25,.87,1.51)
 for(const t of [.078,.327,.717,.841,.946])window(t,1.33,.96,1.38)
 for(const [i,t] of stationFront.doors.entries()){
  const w=(i===1?1.31:1.03)*s,left=t*L-w/2
  box(left-.13*s,Y(2.94),w+.26*s,-Y(2.94),C('#b9af7c'))
  box(left,Y(2.70),w,-Y(2.70),C('#534f3e'))
  box(left+.14*s,Y(2.45),w-.28*s,-Y(2.45),C('#766d56'))
  if(i===1){
   box(left+.20*s,Y(2.34),w-.40*s,Y(.92)-Y(2.34),C('#4f616b'))
   line([[t*L,Y(2.34)],[t*L,Y(.92)]],C('#c7c5b4'),.07*s)
  }
 }
 const x=L*.46,signW=2.78*s
 box(x-signW/2,Y(4.20),signW,.59*s,'#204b80')
 if(s>1.1){c.font='600 '+Math.max(3,.51*s)+'px sans-serif';c.fillStyle='#f6faf8';c.textAlign='center';c.fillText('Letovice',x,Y(3.64),signW*.91)}
 return true
}

export function stationCanopy(a,b){
 const {edge,canopy}=stationFront
 const ring=b.rings[0],p=ring[edge],q=ring[(edge+1)%ring.length]
 const len=Math.hypot(p[0]-q[0],p[1]-q[1]),dx=(p[0]-q[0])/len,dy=(p[1]-q[1])/len
 // East face: the canopy projects toward the street by about a metre.
 const dir=dy>0?1:-1,nx=dy*dir,ny=-dx*dir
 const {s,point,P,zbuf}=a,z0=(b.base-329)*RELIEF*s
 const v=(t,d,z)=>[...point(q[0]+(p[0]-q[0])*t+nx*d,q[1]+(p[1]-q[1])*t+ny*d,z,b.base),z0+z*s*UP]
 const {from,to,depth,z,thickness}=canopy
 const top=[[from,0],[to,0],[to,depth],[from,depth]],faces=[]
 const add=(pts,color)=>{faces.push({pts,color,key:zbuf?.face(b.id,pts)})}
 add(top.map(([t,d])=>v(t,d,z+thickness)),mix('#a7a5a1',P.snow,.66))
 for(let i=0;i<4;i++){
  const [t,d]=top[i],[u,e]=top[(i+1)%4]
  add([v(t,d,z),v(u,e,z),v(u,e,z+thickness),v(t,d,z+thickness)],mix('#c3b9a2',P.shadow,.16+.15*a.t))
 }
 return ()=>{for(const f of faces)a.paint(f.key,()=>a.poly(f.pts,f.color,P.ink+'70',.075*s))}
}
