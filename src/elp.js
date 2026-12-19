import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

export const officialDepartures='https://iris.idsjmk.cz/departures/index'
export const elpBoards=[
 {id:-170308,key:'elp-namesti',group:'center',x:-153.03,y:-21.61,pole:[-153.50,-21.70],front:[-.364,.931],height:2.99,width:1.26,
  name:'ELP · náměstí',sub:'Letovice, náměstí · autobusové odjezdy',
  description:'Panel na sloupu proti ZUŠ. Displej svítí směrem k budově.',
  source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=7JgXBek4OITDsnD1twlUrg&heading=140'},
 {id:-170309,key:'elp-nadrazi',group:'terminal',x:-223.78,y:-1052.34,front:[.983,-.183],height:3.20,width:1.18,
  name:'ELP · nádraží',sub:'Letovice, železniční stanice · autobusové odjezdy',
  description:'Panel na uliční fasádě hlavní budovy u krytého průchodu. Není to vlaková tabule uvnitř čekárny.',
  source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=KeewFsHPiTsXPePG7Eegpg&heading=254'}
]
export const elpByKey=new Map(elpBoards.map(b=>[b.key,b]))
export const elpPlaces=elpBoards.map(b=>({id:b.key,name:b.name,sub:b.sub,x:b.x,y:b.y,z:16,up:b.height,ids:[b.id],kind:'place',
 alias:'elp odjezdova tabule elektronicky panel autobus '+b.sub,sources:[b.source,officialDepartures]}))

export function squareElpReflection(a,L,s,outline){
 if(a.t<.51)return
 const {c}=a,xx=L*.73,yy=-2.65*s,R=2.2*s
 c.save();a.path(outline);c.clip();c.translate(xx,yy);c.scale(1.09,.67)
 a.glow(0,0,R,'#e14646',Math.min(.46,(a.t-.49)*.84))
 c.restore()
}

export function drawElps(a){
 const {point,cam,s,P,t,zbuf,poly,line,add,visible}=a
 if(s<.86)return
 for(const board of elpBoards){
  const {x,y,id,front:[nx,ny],height:H,width:W}=board,base=cam.height(x,y)
  const [X,Y]=point(x,y,0,base)
  if(!visible(X,Y,7*s))continue
  const depth=(base-329)*RELIEF*s
  const p=(u,v,z)=>[...point(x+ny*u+nx*v,y-nx*u+ny*v,z,base),depth+z*s*UP]
  const tint=c=>mix(c,P.shadow,t*.24),frame=tint(board.pole?'#45494d':'#b6bfc2'),caseBack=tint(board.pole?'#262e38':'#76858a')
  const face=(ps,color,detail)=>({ps,color,detail,key:zbuf?.face(id,ps),depth:ps.reduce((a,p)=>a+p[1]+p[2],0)/ps.length})
  const q=(u,v)=>[p(-W/2,u,H+v),p(W/2,u,H+v)]
  const d=.057,l=-.34,h=.34
  const backLo=q(-d,l),backHi=q(-d,h),frontLo=q(d,l),frontHi=q(d,h)
  const [A,B,C,D]=[backLo[0],backLo[1],backHi[1],backHi[0]]
  const [E,F,G,K]=[frontLo[0],frontLo[1],frontHi[1],frontHi[0]]
  const paintFace=()=>{
   const r=(u,U,l,h,col)=>poly([p(u,d,H+l),p(U,d,H+l),p(U,d,H+h),p(u,d,H+h)],col)
   if(!board.pole){r(-.52,.52,.233,.31,'#dee6e4');r(-.52,.52,.16,.234,'#456346')}
   const top=board.pole ? .23 : .13,led=t>.52?'#ff6656':'#be4d3e'
   for(let j=0;j<5;j++){
    const zz=top-j*.086
    for(const [u,w] of [[-.50,.13],[-.27,.28],[.28,.19]])r(u,u+w,zz-.025,zz,led)
   }
  }
  const faces=[
   face([A,B,C,D],caseBack),face([E,F,G,K],tint('#171a1f'),paintFace),
   face([D,C,G,K],frame),face([A,D,K,E],frame),face([B,C,G,F],frame),face([A,B,F,E],frame)
  ].sort((a,b)=>a.depth-b.depth)
  // Paint LEDs only on the visible display side. The large panel is not
  // a rotating billboard; its world-facing side stays fixed.
  const forward=-cam.S*nx+cam.C*ny
  add(Y,()=>{
   if(board.pole){
    const [u,v]=board.pole,ground=point(u,v)
    line([ground,point(u,v,6.12)],tint('#7a888b'),Math.max(.7,s*.10))
    line([point(u,v,6.02),point(u-.39,v-.22,6.26),point(u-.68,v-.34,6.23)],tint('#879297'),.09*s)
    line([point(u-.60,v-.30,6.25),point(u-.96,v-.46,6.24)],tint('#49555c'),.13*s)
    if(t>.18){const [lx,ly]=point(u-.83,v-.40,6.21);a.glow(lx,ly,1.6*s,'#eddbad',.13*t)}
    line([point(u,v,2.77),point(x,y,2.77)],tint('#666f72'),.09*s)
   }else line([point(x+.03,y+.28,H+.36,base),point(x+.03,y+.28,H-.79,base)],tint('#d8dad2'),.063*s)
   for(const f of faces)a.paint(f.key,()=>{poly(f.ps,f.color,frame,Math.max(.4,s*.024));if(forward>.025)f.detail?.()})
   if(!zbuf)for(const f of faces)a.hits.push([id,f.ps,Y])
  })
 }
}
