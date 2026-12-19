import {mix} from './palette.js'
import {RELIEF,UP} from './geo.js'

const archedDoorPositions=[.13,.91],recessedDoorPosition=.738

export const square216={
 id:113989493,main:4,east:5,west:2,doors:[archedDoorPositions[0],recessedDoorPosition,archedDoorPositions[1]],
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=WV7_jzlrEbitlJax_2B9oQ&heading=197.88',
 corner:'https://www.google.com/maps/@?api=1&map_action=pano&pano=09G1Dp4dpQkWWQgqP5NqJg&heading=234'
}

export function drawSquare216Facade(a,{j,L,h,shade}){
 const {s,c,box,poly,line,P}=a,tone=col=>mix(col,P.shadow,shade),front=j===square216.main
 const stone=tone('#e3d1b3'),base=tone('#bf9071'),trim=tone('#f2e3c9'),oak=tone('#6a4c38'),glass=tone('#4c6575')
 box(0,-h,L,h,stone)
 box(0,-3.39*s,L,3.39*s,base)
 box(0,-.52*s,L,.52*s,tone('#827567'))
 for(let i=1;i<=5;i++)box(0,-(.58+i*.49)*s,L,.037*s,tone('#ab8069'))
 for(const y of [-3.65*s,-3.47*s,-h+.09*s,-h+.30*s])box(0,y,L,.13*s,trim)
 if(![square216.main,square216.east,square216.west].includes(j))return
 const axes=front?[.058,.237,.34,.50,.66,.762,.932]:j===square216.east?[.30,.72]:[.5]
 if(front){
  box(.445*L,-h,L*.113,h-3.68*s,tone('#cea986'))
  for(const t of [.135,.409,.59,.873]){
   const x=t*L,w=.69*s
   box(x-w/2,-h+.40*s,w,h-4.1*s,tone('#eaddc6'))
   if(s>2.6)for(let k=0;k<8;k++){
    const y=-(4.32+k*.79)*s
    poly([[x,y-.35*s],[x+.26*s,y],[x,y+.35*s],[x-.26*s,y]],tone('#e7d0ac'),tone('#a38870'),.035*s)
    poly([[x,y-.086*s],[x+.08*s,y],[x,y+.086*s],[x-.08*s,y]],oak)
   }
  }
  for(const [t,C] of [[.147,'#f3e1c4'],[.393,'#e7d3b6'],[.601,'#e7d3b6'],[.856,'#f3e1c4']]){
   const x=t*L
   for(let i=0;i<3;i++)box(x+(i-1)*.12*s,-h+.45*s,.046*s,h-4.10*s,tone(C))
  }
 }
 for(const t of axes){
  const x=t*L,width=(front&&t===.5?1.64:1.28)*s
  for(const y of [-9.9*s,-6.43*s]){
   box(x-width*.6,y-.085*s,width*1.2,2.1*s,trim)
   box(x-width/2,y,width,1.98*s,oak)
   box(x-width/2+.065*s,y+.07*s,width-.13*s,1.84*s,glass)
   box(x-.036*s,y,.072*s,1.98*s,oak)
   box(x-width/2,y+.55*s,width,.067*s,oak)
   box(x-width*.64,y+2.01*s,width*1.28,.13*s,tone('#c5a68c'))
   if(front&&s>2.8){
    const W=width*1.24,H=.45*s,v=y-.56*s
    box(x-W/2,v,W,H,tone('#c1a385'))
    box(x-W/2+.06*s,v+.055*s,W-.12*s,H-.11*s,trim)
    for(let i=-1;i<=1;i++)a.ellipse(x+i*W*.27,v+H*.5,W*.078,H*.22,tone('#ba9a7b'))
   }
  }
 }
 const arch=(x,r,center,bottom,fill)=>{
  const crown=Array.from({length:11},(_,i)=>[x+r*Math.cos(Math.PI+Math.PI*i/10),center+r*Math.sin(Math.PI+Math.PI*i/10)])
  poly([[x-r,bottom],...crown,[x+r,bottom]],fill,trim,.085*s)
  return crown
 }
 if(front){
  for(const t of archedDoorPositions){
   const x=t*L
   arch(x,.89*s,-1.89*s,-.25*s,tone('#49382b'))
   box(x-.63*s,-1.80*s,1.26*s,1.48*s,glass)
   box(x-.043*s,-1.8*s,.086*s,1.54*s,oak)
   for(let n=0;n<3;n++)box(x-(1.14-n*.09)*s,-(.09+n*.08)*s,(2.28-n*.18)*s,.065*s,trim)
  }
  // Straight glazed leaves sit inside a wide arched masonry recess.
  const x=recessedDoorPosition*L,w=2.64*s,y=-2.77*s
  const recess=tone('#786d66'),metal=tone('#e3e1da')
  arch(x,w/2,-1.92*s,-.06*s,recess)
  box(x-w*.431,y+.18*s,w*.862,2.59*s,metal)
  for(const sign of [-1,1]){
   const leaf=x+sign*w*.209
   box(leaf-w*.181,y+.285*s,w*.362,2.27*s,glass)
   box(leaf-w*.181,y+1.97*s,w*.362,.073*s,metal)
   box(x+sign*.15*s-.031*s,y+1.29*s,.062*s,.28*s,tone('#f2ece2'))
  }
  box(x-w*.46,-.08*s,w*.92,.08*s,trim)
  for(const t of [.363,.555]){
   const x=t*L,r=1.10*s,y=-1.87*s
   arch(x,r,y,-.73*s,glass)
   line([[x,-.73*s],[x,y-r+.04*s]],trim,.078*s)
   line([[x-r,y],[x+r,y]],trim,.069*s)
   if(t===.363)box(x-r*.77,y-.21*s,r*1.54,.26*s,tone('#e3dcc7'))
  }
 }else{
  for(const t of axes){
   const x=t*L
   box(x-.55*s,-2.36*s,1.10*s,1.51*s,trim)
   box(x-.46*s,-2.27*s,.92*s,1.33*s,glass)
   box(x-.029*s,-2.27*s,.058*s,1.33*s,oak)
  }
 }
 // The panels and steps are flush details, not a projection into the street.
}
export function square216BalconySpecs(ring){
 const west=[ring[3],ring[4]],east=[ring[4],ring[5]]
 const along=([a,b],t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 return [
  {wall:west,t:.56,w:1.18,d:.85,z:[4.64,8.52]},
  {wall:east,t:.955,w:1.29,d:.88,z:[4.64,8.52]},
  {wall:east,t:.50,w:1.37,d:.61,z:[11.72]}
 ].map(o=>({...o,p:along(o.wall,o.t)}))
}
export function drawSquare216Balconies(a,b){
 const {cam,point,poly,s,P,zbuf}=a,jobs=[]
 for(const {wall:[A,B],p:[x,y],w,d,z:levels} of square216BalconySpecs(b.rings[0])){
  const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=dy/L,ny=-dx/L
  if(-cam.S*nx+cam.C*ny<=.05)continue
  const p=(u,v,z)=>[...point(x+dx*u/L+nx*v,y+dy*u/L+ny*v,z,b.base),(b.base-329)*RELIEF*s+z*UP*s]
  const iron=mix('#684333',P.shadow,.5*a.t),stone=mix('#ddc1a0',P.shadow,.43*a.t)
  for(const z of levels){
   const curve=h=>Array.from({length:17},(_,j)=>p(w*Math.cos(Math.PI*j/16),d*Math.sin(Math.PI*j/16),h))
   const upper=curve(z),lower=curve(z-.2),key=zbuf?.face(b.id,upper)
   jobs.push(()=>a.paint(key,()=>poly(upper,stone,iron,.08*s)))
   for(let i=1;i<upper.length;i++){
    const slab=[upper[i-1],upper[i],lower[i],lower[i-1]],key=zbuf?.face(b.id,slab)
    jobs.push(()=>a.paint(key,()=>poly(slab,mix(stone,iron,.26))))
   }
   if(s<1.6)continue
   const high=curve(z+.88)
   const ironLine=(A,B,width)=>{
    const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
    if(L<.01)return
    const u=-dy/L*width*s/2,v=dx/L*width*s/2
    const bands=[[A[0]+u,A[1]+v,A[2]],[B[0]+u,B[1]+v,B[2]],[B[0]-u,B[1]-v,B[2]],[A[0]-u,A[1]-v,A[2]]]
    const key=zbuf?.face(b.id,bands)
    jobs.push(()=>a.paint(key,()=>poly(bands,iron)))
   }
   for(let i=1;i<upper.length;i++){
    ironLine(high[i-1],high[i],.063)
    ironLine(upper[i],high[i],.051)
    if(s>2.75)ironLine(upper[i-1],high[i],.035)
   }
  }
 }
 return ()=>jobs.forEach(run=>run())
}
