import {square1065,square1065Arcade} from './square-1065-layout.js'
import {UP,RELIEF} from './geo.js'
import {mix} from './palette.js'

const pink='#d9b7ac',ivory='#e9e9df',green='#294c37',glass='#5b737e'
const mixpt=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t)
export function drawSquare1065Wall(a,{j,L,h,shade}){
 const {c,s,box,P}=a,tint=x=>mix(x,P.shadow,shade),front=[0,1,10].includes(j)
 const G=tint(glass),W=tint(ivory),B=tint(pink),arch=square1065.clear*s*UP
 if(!front){box(0,-h,L,.18*s,W);return}
 // The existing face mask already omits the ground-level opening.
 box(0,-h,L,h,B)
 if(s>2.65){
  for(let x=0;x<L;x+=.64*s)box(x,-h,.028*s,h-arch,tint('#e4c8bd'))
  for(let y=-h+.30*s;y< -arch;y+=.62*s)box(0,y,L,.032*s,tint('#e4c8bd'))
 }
 box(0,-h,L,.20*s,W)
 const pane=(u,w,z,d,floors)=>{
  const X=u*L,Y=-z*s,width=w*s,H=d*s
  box(X-width/2-.075*s,Y-.076*s,width+.15*s,H+.152*s,W)
  box(X-width/2,Y,width,H,G)
  for(let i=1;i<floors;i++)box(X-width/2,Y+H*i/floors,width,.075*s,W)
  if(w>1.55)box(X-.044*s,Y,.088*s,H,W)
 }
 if(j===1){
  for(const u of [.119,.90])pane(u,1.23,9.24,6.52,6)
  box(.22*L,-6.02*s,.78*L,.14*s,W)
  const X=L*.57,Y=-5.94*s,r=Math.min(L*.236,1.99*s)
  c.beginPath();c.arc(X,Y,r,0,Math.PI*2);c.fillStyle=G;c.fill();c.strokeStyle=W;c.lineWidth=.11*s;c.stroke()
  box(X-r,Y-.065*s,2*r,.13*s,W);box(X-.046*s,Y-r,.092*s,2*r,W)
  box(.27*L,-3.56*s,.39*L,.48*s,tint(green))
  if(s>1.6){c.fillStyle=tint('#ffdb91');c.font='bold '+s*.365+'px sans-serif';c.textAlign='center';c.fillText('VINOTÉKA',.465*L,-3.18*s,L*.365)}
 }else if(j===10){
  box(0,-6.58*s,.59*L,.145*s,W)
  box(.028*L,-h,.069*L,h-arch,W)
  pane(.059,1.29,9.06,5.91,6)
  for(const u of [.205,.346,.486,.64,.79,.927])for(const z of [5.82,8.82])pane(u,1.54,z,z>7?1.50:1.77,z>7?2:3)
  box(.23*L,-3.59*s,.34*L,.60*s,tint(green))
  if(s>1.6){c.fillStyle=tint('#ffdb91');c.font='bold '+s*.462+'px sans-serif';c.textAlign='center';c.fillText('VESELÁ VINOTÉKA',.4*L,-3.13*s,.33*L)}
 }else{
  pane(.5,Math.min(.76*L/s,1.5),8.8,5.2,5)
 }
}

export function drawSquare1065Details(a,b){
 if(a.s<.75)return
 const {s,t,point,P,zbuf}=a,{base}=b,ring=b.rings[0],{floor,piers,walls}=square1065Arcade(ring)
 const jobs=[],fixed=(p,z)=>[...point(...p,z,base),(base-329)*RELIEF*s+z*UP*s]
 const tint=(c,k=.19)=>mix(c,P.shadow,k+.36*t)
 function face(points,color,detail){
  const ps=points.map(([p,z])=>fixed(p,z)),key=zbuf?.face(b.id,ps)
  jobs.push(()=>a.paint(key,()=>{a.poly(ps,color);detail?.()}))
 }
 face(floor.map(p=>[p,0]),tint('#bfbdb2',.13))
 face(floor.map(p=>[p,square1065.clear]),tint('#e8ddcb',.26))
 for(const [i,[p,q]] of walls.entries()){
  const at=t=>mixpt(p,q,t)
  const n=i===0?5:12
  const gap=new Set(i===0?[1]:[1,6,10])
  // Paint glass and mullions into the same mask as this wall. Separate
  // coplanar depth faces flicker against the wall at close camera angles.
  const panel=(l,r,z,Z,col)=>a.poly([fixed(at(l),z),fixed(at(r),z),fixed(at(r),Z),fixed(at(l),Z)],tint(col))
  face([[p,0],[q,0],[q,3.04],[p,3.04]],tint('#d7cdbf'),()=>{
   for(let k=0;k<n;k++){
    const l=(k+.013)/n,r=(k+.985)/n
    const door=gap.has(k)
    panel(l,r,door?.028:.32,2.77,'#e1ddce')
    panel(l+.065/n,r-.055/n,door?.10:.42,2.65,k%3===0?'#384d45':'#48606c')
    panel(l+.065/n,r-.055/n,1.93,2.00,'#d7dcd4')
    if(!door&&k%3===0)panel(l+.15/n,r-.15/n,.71,1.38,'#496948')
   }
  })
 }
 for(const {p,r,metal} of piers){
  const foot=Array.from({length:10},(_,i)=>{const a=i/10*2*Math.PI;return [p[0]+r*Math.cos(a),p[1]+r*Math.sin(a)]})
  for(let i=0;i<foot.length;i++){
   const A=foot[i],B=foot[(i+1)%foot.length]
   const stripe=.04+.29*(i%5)/4
   for(const [lo,hi,col] of [[0,.28,'#767a78'],[.28,3.09,metal?'#bebeb5':'#ece9e3']])face([[A,lo],[B,lo],[B,hi],[A,hi]],tint(col,stripe))
  }
 }
 // Round, asymmetric parapet on the north frontage. The roof stays within
 // the cadastral footprint; this upper wall is an approximation from photos.
 const p=ring[1],q=ring[2],left=.22,right=.95,span=12
 for(let i=0;i<span;i++){
  const l=i/span,r=(i+1)/span,U=mixpt(q,p,left+(right-left)*l),V=mixpt(q,p,left+(right-left)*r)
  const raise=f=>1.50*Math.sqrt(Math.max(0,1-(f*.95)**2))-.25*f
  face([[U,b.H-.045],[V,b.H-.045],[V,b.H+raise(r)],[U,b.H+raise(l)]],tint(pink,.17))
  face([[U,b.H+raise(l)-.11],[V,b.H+raise(r)-.11],[V,b.H+raise(r)+.02],[U,b.H+raise(l)+.02]],mix(tint('#bfc3c0'),P.snow,.5))
 }
 return ()=>jobs.forEach(run=>run())
}
