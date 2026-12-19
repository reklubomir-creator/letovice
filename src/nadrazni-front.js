import {mix} from './palette.js'
export const nadrazniFront={
 six:113988580,low: -170416,eight:113989544,back: -170417,parking: -20408,walk: -170418
}
export const noNadrazniStreetDoor=id=>id===nadrazniFront.eight||id===nadrazniFront.back
export const nadrazniStyles=[
 [nadrazniFront.low,['#df8d73','#57534d',1,3.54,'nadrazni-six']],
 [nadrazniFront.eight,['#e7d4a9','#555657',3,10.05,'nadrazni-eight']],
 [nadrazniFront.back,['#c7c1ad','#9a9b97',1,5.25,'industrial']]
]
const clip=(ring,value,sign)=>ring.flatMap((p,i)=>{
 const q=ring[(i+1)%ring.length],a=sign*value(p),b=sign*value(q),out=[]
 if(a>=0)out.push(p)
 if((a<0)!==(b<0)){
  const t=a/(a-b);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])
 }
 return out
})
export const sixStreetOffset=([x,y])=>x+172.9+29.3/137.7*(y+213.2)-9
export function nadrazniVolumes(id,ring){
 if(id!==nadrazniFront.six&&id!==nadrazniFront.eight)return null
 const six=id===nadrazniFront.six
 // Same footprint. The dark/white roof seam is visible on the orthophoto.
 const seam=six?p=>sixStreetOffset(p)-3.4:([x,y])=>x+.24*(y+210)+107
 const front=clip(ring,seam,-1),back=clip(ring,seam,1)
 if(front.length<3||back.length<3)return null
 return six?[[id,back],[nadrazniFront.low,front]]:[[id,front],[nadrazniFront.back,back]]
}
export const nadrazniLot={
 ring:[[-164,-235],[-152.65,-231.8],[-157.05,-217.1],[-167,-220.2]],
 // Actual parked orientations, not painted or counted bays. Leave the west approach clear.
 bays:[[-159.1,-230.3,1.8],[-155.9,-229.45,1.8],[-158.7,-221.2,1.8]],
 // A single perimeter trace; its two ends are the ends of the open entrance.
 fence:[[-164.6,-230.3],[-163.9,-235.1],[-151.81,-233.5],[-156.58,-217.55],[-166.6,-220.25],[-165.5,-225.8]]
}
export const nadrazniSidewalk={id:nadrazniFront.walk,w:1.55,pts:[[-162.90,-236],[-168.15,-213.2],[-174.25,-185]]}
export function paintNadrazniFence(a){
 const {s,point,line,visible,add,t}=a,n=nadrazniLot.fence
 if(s<.95||!visible(...point(...n[1]),s*20))return
 const col=t>.55?'#606b74':'#738a88',mesh=t>.55?'#515f6a':'#a0adb0'
 for(let i=1;i<n.length;i++){
  const p=n[i-1],q=n[i],len=Math.hypot(q[0]-p[0],q[1]-p[1]),k=Math.ceil(len/2.1)
  const at=(d,h)=>point(p[0]+(q[0]-p[0])*d,p[1]+(q[1]-p[1])*d,h)
  add((at(0,0)[1]+at(1,0)[1])/2,()=>{
   for(const h of [.16,.64,1.14])line([at(0,h),at(1,h)],h===.64?mesh:col,.055*s)
   for(let j=0;j<=k;j++)line([at(j/k,0),at(j/k,1.18)],col,.085*s)
  })
 }
}
export function paintNadrazniFront(a,b,f,{L,h,shade}){
 const six=b.id===nadrazniFront.low
 if(!six&&b.id!==nadrazniFront.eight)return false
 if(f.j!==b.streetFace)return false
 const {s,box,line,P}=a,Y=z=>-z*h/b.H,C=c=>mix(c,P.shadow,shade)
 const window=(relative,z,W,H)=>{
  const x=relative*L-W*.5*s,w=W*s,y=Y(z+H),y2=Y(z)
  box(x-.08*s,y-.08*s,w+.16*s,y2-y+.13*s,C('#f7eee2'))
  box(x+.045*s,y+.04*s,w-.09*s,y2-y-.08*s,C('#52616d'))
  box(x+w*.48,y,.075*s,y2-y,C('#e3dfd1'))
  line([[x-.11*s,y2],[x+w+.11*s,y2]],C('#a29d8f'),.075*s)
 }
 if(six){
  box(0,Y(b.H),L,h,C('#e89a81'))
  box(0,Y(1.02),L,-Y(1.02),C('#ac5b48'))
  for(const z of [.21,.42,.63,.84])line([[0,Y(z)],[L,Y(z)]],C('#d4927c'),.045*s)
  box(0,Y(b.H),L,.26*s,C('#c77760'))
  box(.18*L,Y(2.42),1.0*s,-Y(2.42),C('#bd7566'))
  box(.18*L+.18*s,Y(2.17),.74*s,-Y(2.17),C('#e7c9b8'))
  window(.37,1.22,1.17,1.2);window(.59,1.22,2.0,1.2)
 }else{
  box(0,Y(b.H),L,h,C('#e9dbb9'))
  for(const x of [.02,.24,.46,.70])box(x*L,Y(b.H),.32*s,h,C('#d4b68a'))
  box(0,Y(b.H),L,.22*s,C('#af996f'))
  for(const x of [.075,.16,.29,.38,.53,.62])window(x,b.H-2.28,.80,1.29)
  window(.57,3.12,.8,1.27);window(.57,5.85,.78,1.25)
 }
 return true
}
