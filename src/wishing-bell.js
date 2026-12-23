import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {coldStrand,coolLed} from './cool-holiday-led.js'

// User's 23 Dec 2026 photo: bell beside the ring lamp in front of the pharmacy.
const half=.60, post=.52, overhang=.12
const cos=Math.cos(.09),sin=Math.sin(.09)
export const wishingBell={
 id:-170629,p:[-39,4],height:2.66,
 source:'https://mksletovice.cz/ImageViewer/4750687#image4750687',
 footprint:[[-half,-half],[half,-half],[half,half],[-half,half]],
 posts:[[-post,-post],[post,-post],[post,post],[-post,post]],
}
export const bellPoint=(u,v)=>[wishingBell.p[0]+cos*u-sin*v,wishingBell.p[1]+sin*u+cos*v]

export function drawWishingBell(a){
 const {s,c,point,line,poly,ellipse,visible,P,add}=a
 if(s<.7||!visible(...point(...wishingBell.p),5*s))return
 const paint=(u,v,z=0)=>point(...bellPoint(u,v),z)
 const depth=([u,v,z])=>[...paint(u,v,z),((a.cam.height(...bellPoint(u,v))-329)*RELIEF+z*UP)*s]
 const face=(vertices,color)=>{
  const ps=vertices.map(depth)
  poly(ps,color)
  if(s>=1.15)(a.staticDepthFaces??=[]).push(ps)
  return ps
 }
 const boxAt=(u,v,w,d,z,h,color,top=color)=>{
  const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[u+x*w/2,v+y*d/2,z])
  const ceiling=ring.map(([x,y])=>[x,y,z+h])
  for(let i=0;i<4;i++){
   const j=(i+1)%4,[x,y]=depth(ring[i]),[X,Y]=depth(ring[j])
   if((X-x)*(depth(ceiling[i])[1]-y)-(Y-y)*(depth(ceiling[i])[0]-x)>0)
    face([ring[i],ring[j],ceiling[j],ceiling[i]],mix(color,P.shadow,.10+i*.05))
  }
  return face(ceiling,top)
 }
 const feet=paint(0,0),wood=mix('#8f5a37',P.shade,.22)
 const warm=mix('#e2c89d',P.snow,.26),roof=mix('#a4794e',P.shadow,.30)
 a.shadow(...feet,.86*s,.61*s)
 add(feet[1],()=>{
  const front=([u,v])=>paint(u,v)[1]
  const posts=wishingBell.posts.slice().sort((u,v)=>front(u)-front(v))
  const picks=[boxAt(0,0,2*half,2*half,0,.115,wood,mix('#47413b',P.snow,.27))]
  const post=([u,v])=>{
   boxAt(u,v,.09,.09,.115,2.13,wood)
   // Spiral strand follows the four faces of the wooden post. Paint only
   // the visible semicircle on each turn, avoiding LEDs through the timber.
   const N=24,wire=[]
   for(let i=0;i<=N;i++){
    const q=i/N*2*Math.PI*5,dx=.070*Math.cos(q),dy=.070*Math.sin(q),z=.22+i/N*1.94
    const frontness=paint(u+dx,v+dy,z)[1]-paint(u,v,z)[1]
    if(frontness>=-.01){
     const spot=paint(u+dx,v+dy,z);if(wire.length)line([wire.at(-1),spot],'#415567',Math.max(.4,.018*s))
     wire.push(spot);coolLed(a,...spot,.05*s)
    }else wire.length=0
   }
  }
  for(const p of posts.slice(0,2))post(p)
  // Small bronze bell and pull under the arch, with a clapper below the lip.
  const [X,Y]=paint(0,0,2.19),k=s*.89
  poly([[X-.045*k,Y],[X+.045*k,Y],[X+.07*k,Y+.10*k],[X+.115*k,Y+.16*k],[X-.115*k,Y+.16*k],[X-.07*k,Y+.10*k]],mix('#795536',P.shadow,.24))
  ellipse(X,Y+.156*k,.116*k,.031*k,'#443328')
  line([[X,Y+.155*k],paint(0,0,1.22)],mix('#614b3b',P.shadow,.18),Math.max(.5,.026*s))
  ellipse(X,Y+.196*k,.023*k,.025*k,'#63503b')
  for(const p of posts.slice(2))post(p)
  for(const v of [-half,half]){
   if(front([0,v])<front([0,-v]))continue
   const A=paint(-.6,v,2.55),B=paint(.6,v,2.55)
   const arch=[[-.60,2.16],[-.44,2.20],[-.29,2.285],[-.15,2.34],[0,2.36],[.15,2.34],[.29,2.285],[.44,2.20],[.60,2.16]]
   picks.push(face([[-.60,v,2.55],[.60,v,2.55],...arch.slice().reverse().map(([u,z])=>[u,v,z])],warm))
   const lips=arch.map(([u,z])=>paint(u,v,z-.045))
   coldStrand(a,lips,.048*s)
   if(s>5 && v<0){
    const C=paint(0,v,2.425),dx=(B[0]-A[0])/1.2,dy=(B[1]-A[1])/1.2,flip=Math.sign(dx)||1
    c.save();c.transform(flip*dx,flip*dy,0,s*UP,...C);c.font='bold .205px Georgia, serif'
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=mix('#422719',P.shadow,.20);c.fillText('Letovice',0,0,1.05);c.restore()
   }
  }
  for(const u of [-.6,.6]){
   if(front([u,0])<front([-u,0]))continue
   face([[u,-half,2.20],[u,half,2.20],[u,half,2.55],[u,-half,2.55]],mix(warm,P.shadow,.23))
   coldStrand(a,Array.from({length:10},(_,i)=>paint(u,-half+2*half*i/9,2.18)),.046*s)
  }
  const eaves=wishingBell.footprint.map(([u,v])=>[u+Math.sign(u)*overhang,v+Math.sign(v)*overhang,2.55])
  const cap=wishingBell.footprint.map(([u,v])=>[Math.sign(u)*.115,Math.sign(v)*.115,2.66])
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   picks.push(face([eaves[i],eaves[j],cap[j],cap[i]],mix(roof,P.snow,.045+i*.038)))
   line([paint(...eaves[i]),paint(...eaves[j])],mix(roof,P.shadow,.20),.072*s)
  }
  face(cap,mix(roof,P.snow,.22))
  face([[-.135,-.145,2.657],[-.032,-.157,2.657],[-.029,.025,2.666],[-.115,.040,2.666]],mix(P.snow,roof,.12))
  // The open centre remains visually transparent, but the object is tappable.
  const v=front([0,-half])>front([0,half])?-half:half
  const pick=[[-.59,v,.08],[.59,v,.08],[.59,v,2.54],[-.59,v,2.54]].map(depth)
  ;(a.surfacePicks??=[]).push({id:wishingBell.id,faces:[...picks,pick]})
  for(const f of [...picks,pick])a.hits.push([wishingBell.id,f,feet[1]])
 })
}
