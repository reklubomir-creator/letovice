import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {drawSquareFrontGarland} from './square-front-garland.js'
import {westSquareHouses} from './west-square-layout.js'

export function drawWestSquareFront(a,b,f,{L,h,shade}){
 const cfg=westSquareHouses.get(b.id),front=f.j===cfg.front||f.j===cfg.second
 const {s,c,box,poly,P}=a
 const H=h/s,W=L/s,tone=x=>mix(x,P.shadow,shade)
 const white='#eae5d8',glass='#566b75',dark='#4c4a43',green='#345952',ground='#968b82'
 const R=(x,z,w,d,col)=>box(x*s,-z*s,w*s,d*s,tone(col))
 const band=(z,d,col)=>R(0,z,W,d,col)
 const xy=(x,z)=>[x*s,-z*s]
 const G=(q,c)=>poly(q.map(([x,z])=>xy(x,z)),tone(c))
 band(.41,.41,ground)
 if(!front&&f.j!==cfg.side)return false
 band(H,H,cfg.wall);band(.42,.42,ground);band(H,.16,'#a8917d')
 function window(u,z,d,w=1.27,n=2,frame=white,fill=glass){
  const x=u*W-w/2
  R(x-.075,z+.075,w+.15,d+.15,frame);R(x,z,w,d,fill)
  for(let i=1;i<n;i++)R(x+w*i/n-.030,z,.06,d,frame)
  R(x,z-d*.27,w,.052,frame);R(x-.13,z-d,w+.26,.096,frame)
 }
 function door(u,w,z,trim=dark,fill=glass){
  const x=u*W-w/2
  R(x-.11,z+.11,w+.22,z+.11,trim)
  for(const k of [.05,.53])R(x+w*k,z-.08,.42*w,z-.48,fill)
  R(x-.16,.12,w+.32,.12,ground)
 }
 function arch(u,w,z,bottom,trim=white,fill=dark){
  const x=u*W,d=w/2,l=z-d*.55
  const p=(r,e)=>[[x-r,bottom],...Array.from({length:13},(_,i)=>[x-r*Math.cos(i*Math.PI/12),l+e*Math.sin(i*Math.PI/12)]),[x+r,bottom]]
  G(p(d+.105,d*.55+.08),trim);G(p(d,d*.55),fill);R(x-.033,l,.066,l-bottom,trim)
 }
 function sign(u,w,z,title,bg,fg){
  R(u*W-w/2,z,w,.58,bg)
  if(s<1.6)return
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold '+Math.max(.32*s,2.0)+'px sans-serif';c.fillStyle=tone(fg)
  c.fillText(title,u*L,(-z+.29)*s,w*.95*s)
 }
 function awning(u,w,z,col,edge=col){
  const x=u*W-w/2
  G([[x,z],[x+w,z],[x+w+.09,z-.30],[x-.09,z-.30]],col)
  R(x-.09,z-.30,w+.18,.115,edge)
 }
 if(cfg.style==='food'){
  R(.32*W,H,.38*W,H-.42,'#e1dbd6')
  for(const u of (front?[.17,.43,.58,.815]:[.16,.41,.69,.86]))window(u,H-1.11,1.56,1.22)
  if(front){
   band(3.50,3.04,'#b3b0a9')
   window(.397,2.92,2.3,1.93,2)
   door(.266,1.50,2.90,'#6a5856')
   R(.61*W,3.04,.288*W,2.95,'#474c51')
  }
 }else if(cfg.style==='green-awning'){
  for(const u of [.205,.50,.795])window(u,H-.58,1.23,1.48)
  arch(.765,2.36,2.70,.14,'#baa887',dark)
  window(.404,2.76,1.92,1.92)
  door(.215,1.24,2.78)
  awning(.30,4.7,3.32,green)
 }else if(cfg.style==='ornate'){
  const relief='#e7c6a4'
  band(3.37,.30,relief);band(H-.30,.15,relief)
  for(const u of [.20,.51,.80]){
   const x=u*W
   R(x-.83,H-.82,1.66,.19,relief);R(x-.77,H-1.15,.095,1.92,relief);R(x+.69,H-1.15,.095,1.92,relief)
   window(u,H-1.13,1.77,1.20,2,green)
  }
  for(const u of [.525,.80])arch(u,1.63,2.48,.61,'#b99477',green)
  arch(.25,2.25,2.80,.12,relief,'#354e4f')
 }else if(cfg.style.startsWith('clinic')){
  const left=cfg.style==='clinic-west'
  for(const u of (left?[.225,.667]:[.47])){
   window(u,H-1.29,1.07,left?2.54:4.15,4,'#e3ddd2','#626f70')
   for(const v of [.25,.48,.71])R(u*W-(left?1.27:2.075),H-1.34-v, left?2.54:4.15,.042,'#d7ded5')
  }
  band(3.39,3.00,'#c9d1c5')
  for(const u of (left?[.215,.76]:[.26,.55]))window(u,2.89,2.22,1.87,2,'#dce2db')
  door(left?.46:.74,1.36,2.83,'#b5c3bb')
  if(left){awning(.51,7.8,3.41,'#e1d7bc','#b1a77e')}
  else {
   awning(.27,4.0,3.44,'#e7e2ca','#a6876a')
   sign(.74,Math.min(4.0,.41*W),3.65,'STOMATOLOGIE','#e2e2d5','#4a5955')
  }
 }else if(cfg.style==='viaduct-white'){
  for(const u of [.22,.50,.78])window(u,H-.85,1.52,1.34,2,'#817c68','#55616a')
  for(const u of [.22,.50])window(u,2.38,1.21,1.22,2,'#777764')
  door(.76,1.27,2.41,'#6a5a4e','#403b37')
 }else if(cfg.style==='viaduct-arch'){
  band(3.55,.18,'#e1cfad')
  for(const u of [.18,.47,.77])window(u,H-.75,1.56,1.34,2,'#e7d5b8','#5a6062')
  arch(.68,2.80,2.99,.11,'#aa8c68','#483f38')
  window(.43,2.40,1.53,1.64,2,'#d7c3a2')
  door(.18,1.32,2.34,'#746352')
 }else if(cfg.style==='viaduct-peach'){
  band(H-.32,.15,'#eddbcc');band(3.52,.23,'#eddbcc')
  for(const u of [.095,.245,.405,.56,.71,.87]){
   window(u,H-.98,1.68,1.31,2,'#ede3d9','#627079')
   R(u*W-.83,H-.73,1.66,.14,'#efe0d3')
  }
  window(.595,2.61,1.94,1.77,3,'#e4d7cc')
  door(.14,1.31,2.56,'#9b826f')
  door(.36,3.10,2.75,'#92705f','#66554b')
  door(.83,1.08,2.46,'#9d826d')
 }else if(cfg.style==='delikas'){
  for(const u of [.204,.505,.80])window(u,H-.67,1.16,1.84,2)
  for(const u of [.23,.75])window(u,2.91,2.39,2.55,3)
  door(.48,1.47,2.86,white)
  sign(.46,Math.min(6.7,.73*W),3.51,'DELIKAS','#8f4439','#f4e3cc')
  awning(.48,W*.81,3.03,'#a65748','#aa654f')
 }else if(cfg.style==='pilasters'){
  for(const u of [.04,.34,.65,.95]){
   const x=u*W
   R(x-.085,H-.20,.17,H-.57,white);R(x-.20,H-.32,.40,.16,white);R(x-.18,3.49,.36,.19,white)
  }
  for(const u of [.19,.49,.79])window(u,H-.77,1.82,1.06,2)
  band(3.57,.17,white)
  for(const u of [.197,.80])window(u,2.98,2.28,1.56,3)
  if(f.j===cfg.front)door(.59,1.28,2.91,green)
 }else{
  band(3.54,3.16,'#beb1ac');band(4.12,.21,white);band(H-.29,.17,white)
  for(const z of [H-.89,5.87])for(const u of (front?[.12,.265,.41,.557,.70,.85]:[.12,.27,.42,.55,.69,.84])){
   const X=u*W
   window(u,z,1.78,1.34,2,white)
   R(X-.86,z+.29,1.72,.13,white)
  }
  if(front){
   for(const u of [.13,.48,.67,.85])arch(u,2.29,2.98,.49,'#d9c7bc',glass)
   arch(.31,2.45,3.05,.10,'#d7c6b9',dark)
  }
 }
 if(front)drawSquareFrontGarland(a,b.id,f.j,L,h)
 return true
}

export function westSquareGable(a,b){
 const cfg=westSquareHouses.get(b.id),style=cfg.style
 if(!['food','ornate'].includes(style)||a.s<1.05)return null
 const f=b.faces.find(f=>f.j===cfg.front)
 if(!f)return null
 const {s,poly,line,zbuf,P}=a
 const K=style==='food'?.49:.26,d=style==='food'?2.16:1.75,h=style==='food'?1.84:1.42
 const dx=(f.B[0]-f.A[0])/f.len,dy=(f.B[1]-f.A[1])/f.len
 const z0=(b.base-329)*RELIEF*s+b.H*UP*s
 const pt=(u,z)=>[f.A[0]+dx*(f.len*K+u),f.A[1]+dy*(f.len*K+u)-(b.H+z)*UP*s,z0+z*UP*s]
 const outline=[[-d,0],[-d,.47],[-d*.73,.62],[-d*.58,1.03],[-d*.22,h],[d*.20,h],[d*.64,.91],[d*.78,.53],[d,.47],[d,0]]
 const pts=outline.map(q=>pt(...q)),key=zbuf?.face(b.id,pts)
 return ()=>a.paint(key,()=>{
  const accent=mix(style==='food'?'#ad7774':'#e5bf98',P.shade,.24+.17*a.t)
  poly(pts,mix(style==='food'?'#e7d9d4':cfg.wall,P.shade,.20+.15*a.t),accent,.12*s)
  if(s<1.35)return
  const iris=.25,z=h*.51
  poly(Array.from({length:16},(_,i)=>pt(iris*Math.cos(i*Math.PI/8),z+iris*Math.sin(i*Math.PI/8))),mix('#455854',P.shadow,.16),accent,.07*s)
  line([pt(-d,0),pt(d,0)],accent,.085*s)
 })
}
