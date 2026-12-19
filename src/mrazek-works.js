import {mix} from './palette.js'

// Former Mrázek ceramics factory. Keep the whole OSM footprint and roof mass.
export const mrazekWorks={
 id:113988528,position:[-353.8,-1225],east:[4,6,8],west:[2],
 source:'https://pamatkovykatalog.cz/areal-keramicke-tovarny-18810351'
}
export const mrazekStack={
 id:-170319,position:[-369.2,-1245.5],height:30,baseRadius:1.55,topRadius:1.02,glazed:true,
 source:'https://www.archmap.cz/cs/objekt/79764'
}
export function paintMrazekFront(a,f,L,h,shade){
 const {s,c,box,poly,line,ellipse,P}=a
 const east=mrazekWorks.east.includes(f.j),west=mrazekWorks.west.includes(f.j)
 const w=L/s,H=h/s,tone=x=>mix(x,P.shadow,shade)
 const R=(x,z,w,h,col)=>box(x*s,-z*s,w*s,h*s,tone(col))
 const stroke=(pts,col,width)=>line(pts.map(([x,z])=>[x*s,-z*s]),tone(col),Math.max(.4,width*s))
 if(!east&&!west){
  R(0,H,w,H,'#e6decb')
  R(0,H-.075,w,.15,'#858076')
  R(0,Math.min(.62,H*.2),w,Math.min(.62,H*.2),'#a29681')
  // Smooth warehouse elevations in the photos; no residential glazing or garlands.
  if((f.j===12||f.j===18)&&w>15)for(const u of [.31,.66]){
   R(w*u-.35,H*.47,.77,.94,'#e9dfcc')
   R(w*u-.27,H*.46,.61,.77,'#8a8b7c')
  }
  return true
 }
 const wash='#dcc8a4',plaster='#eee1cb',umber='#a78367',low='#a99a82',frame='#ede3cb',glass='#4c575c'
 R(0,H,w,H,east?wash:plaster)
 const floor=H*.49,foot=H*.19,eave=H-.26
 R(0,foot,w,foot,low)
 R(0,eave,w,.19,'#9b8973')
 R(0,eave-.15,w,.42,east?umber:'#b8a188')
 R(0,floor,w,.11,umber)
 const n=Math.max(2,Math.round(w/(east?2.45:3.35))),step=w/n
 for(let i=0;i<n;i++){
  const x=(i+.5)*step,ww=Math.min(step*.51,.98),g=Math.max(.56,H*.21)
  const z=H*.80
  R(x-ww/2-.063,z+.05,ww+.126,g+.11,frame)
  R(x-ww/2,z,ww,g,glass)
  R(x-.028,z,.056,g,frame)
  for(const d of [.23,.52,.78])R(x-ww/2,z-g*d,ww,.057,frame)
  R(x-ww/2-.075,z-g+.01,ww+.15,.085,low)
  if(east||i%2===0){
   const lower=H*.36,gw=east?ww*.82:ww*.71
   R(x-gw/2-.055,lower+.05,gw+.11,H*.15+.10,frame)
   R(x-gw/2,lower,gw,H*.15,glass)
   if(s>2.8)for(let k=1;k<4;k++)R(x-gw/2+gw*k/4,lower,.029,H*.15,'#a09e8c')
  }
  if(s<1.6)continue
  const y=H*.54,folio=i%3===0?'#ab7662':'#9c7f64',sep=i*step
  if(east||i%3!==2){
   const sw=Math.min(.29,.12*step)
   R(sep+.05,H*.85,sw,H*.31,folio)
   for(let j=0;j<4;j++){
    const Z=H*.57+H*j*.061
    stroke([[sep+.09,Z],[sep+.24,Z+.11],[sep+.26,Z+.26],[sep+.15,Z+.30],[sep+.10,Z+.19]],wash,.046)
   }
  }
  if(east){
   const pts=[[-.39,0],[-.25,.09],[-.09,.065],[0,.17],[.09,.065],[.25,.09],[.39,0]].map(([u,z])=>[x+step*u,y+z])
   stroke(pts,'#936d55',.075)
   const z1=eave-.35
   const dy=[0,.16,.23,.15,0,-.10,.06,.17,0]
   stroke(dy.map((d,k)=>[x+step*(k/9-.44),z1+d]),plaster,.09)
   if(s>2.4){
    ellipse(x*s,-(z1+.10)*s,.079*s,.061*s,tone(i%2?'#a87866':'#7e9193'))
    poly([[x*s-.07*s,-(y+.005)*s],[x*s+.09*s,-(y+.005)*s],[x*s+.07*s,-(y-.19)*s],[x*s,-(y-.24)*s],[x*s-.06*s,-(y-.18)*s]],tone(i%2?'#b29270':'#b48164'))
   }
  }
 }
 if(east){
  // Dark edge of existing canopy across loading frontage; same wall plane.
  R(.06*w,floor+.15,.88*w,.16,'#4e4b45')
  R(.06*w,floor-.01,.88*w,.11,'#817768')
  if(s>2.7)for(const u of [.18,.52,.85])stroke([[u*w,floor],[u*w-.25,floor-.43]],'#574e45',.089)
 }
 return true
}
