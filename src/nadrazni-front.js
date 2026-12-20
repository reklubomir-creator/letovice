import {mix} from './palette.js'
export const nadrazniFront={
 four:113990290,six:113988580,low: -170416,eight:113989544,greenEight:113989080,back: -170417,parking: -20408,walk: -170418
}
// The low green 204/8 frontage is a separate footprint from the tall wall.
export const noNadrazniStreetDoor=(id,edge)=>id===nadrazniFront.eight||id===nadrazniFront.back||(id===nadrazniFront.greenEight&&edge===0)
// The photographed low ancillary buildings are not additional address points.
export const nadrazniInfill=[
 {id:-170431,ring:[[-184.74,-135.52],[-175.05,-133.83],[-176.25,-126.66],[-186.20,-128.25]],wall:'#c0a475',tiles:'#93604c',height:2.9,ridge:.9},
 {id:-170432,ring:[[-189.51,-113.38],[-183.02,-111.95],[-183.78,-107.82],[-190.34,-109.04]],wall:'#ddd0a3',tiles:'#aa6852',height:2.7,ridge:.48},
 {id:-170433,ring:[[-173.38,-133.97],[-167.72,-133.40],[-168.37,-106.23],[-174.05,-106.52]],wall:'#beb3a1',tiles:'#81736c',height:2.55,ridge:.56},
 {id:-170434,ring:[[-186.20,-128.25],[-176.25,-126.66],[-176.65,-122.30],[-187.05,-123.80]],wall:'#d3ba83',tiles:'#716e69',height:2.27,ridge:.18}
]
export function nadrazniInfillRoof(r,rise){
 const midpoint=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
 const left=midpoint(r[0],r[3],.5),right=midpoint(r[1],r[2],.5)
 const ridge=[midpoint(left,right,.18),midpoint(right,left,.18)]
 const points=[...r.map(p=>[...p,0]),...ridge.map(p=>[...p,rise])].flatMap(p=>p.map(v=>Math.round(v*10)))
 return [points,[[0,1,5,4],[1,2,5],[2,3,4,5],[3,0,4]]]
}
export const nadrazniStyles=[
 ...nadrazniInfill.map(({id,wall,tiles,height})=>[id,[wall,tiles,1,height,'nadrazni-annex']]),
 [nadrazniFront.four,['#c6a14e','#755646',2,5.75,'nadrazni-four']],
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
// Wall alignment is from the unchanged no. 8 footprint. Draw two parallel
// returns into that wall, not a fourth (east) fence line across its façade.
const lotWallX=y=>-151.4-5.8*(y+234.4)/19.2
const wallNorth=[lotWallX(-233.5),-233.5],wallSouth=[lotWallX(-217.55),-217.55]
const westCorner=(p,x)=>[x,p[1]+(x-p[0])*.25]
const northWest=westCorner(wallNorth,-162.65),southWest=westCorner(wallSouth,-166.26)
const entranceAt=y=>[northWest[0]+(southWest[0]-northWest[0])*(y-northWest[1])/(southWest[1]-northWest[1]),y]
export const nadrazniLot={
 ring:[[-164,-235],[-152.65,-231.8],[-157.05,-217.1],[-167,-220.2]],
 // Actual parked orientations, not painted or counted bays. Leave the west approach clear.
 bays:[[-159.1,-230.3,1.8],[-155.9,-229.45,1.8],[-158.7,-221.2,1.8]],
 // The frontage has a single gap. Its two sides are not joined across the wall.
 fences:[[wallNorth,northWest,entranceAt(-230.3)],[wallSouth,southWest,entranceAt(-225.8)]]
}
// The pale curb-side strip is visible on the orthophoto toward the
// north frontage and around the Karlov corner. Keep its narrowest profile
// beside no. 4, not the wide floating stub along the factory.
export const nadrazniSidewalk={id:nadrazniFront.walk,w:.78,pts:[
 [-154.07,-275],[-157.69,-260],[-162.46,-240],[-168.86,-213.2],[-174.88,-185],
 [-177.69,-173],[-178.06,-171.5],[-180.13,-161.25],[-180.39,-159.5],[-182.33,-150],[-190.18,-113],
 [-198.16,-75.5],[-200.95,-59.2],[-201.30,-54.7],[-200.57,-52.54],[-198.85,-52.4]
]}
// Subdivide by posts and project every foot on the same local terrain as the lot.
export function nadrazniFencePanels(){
 return nadrazniLot.fences.flatMap(f=>f.slice(1).flatMap((q,i)=>{
  const p=f[i],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/1.85)
  const at=t=>p.map((x,j)=>x+(q[j]-x)*t)
  return Array.from({length:n},(_,j)=>[at(j/n),at((j+1)/n),i===f.length-2&&j===n-1])
 }))
}
// Match the same depth convention as building faces. A span behind a wall
// must not overprint it even if the average depth of the long wall is smaller.
export function visibleNadrazniFenceRuns(a,p,z,q,Z){
 const A=a.point(...p,z),B=a.point(...q,Z),d=a.depthY(...p),e=a.depthY(...q)
 if(!a.zbuf)return [[A,B]]
 const n=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])*1.5))
 const lerp=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]
 const runs=[]
 let start=-1
 for(let j=0;j<=n;j++){
  const t=j/n,[u,v]=lerp(t),x=Math.floor(u),y=Math.floor(v)
  const seen=x>=0&&y>=0&&x<a.w&&y<a.h&&d+(e-d)*t+.12*a.s>=a.zbuf.levels[y*a.w+x]+y+.5
  if(seen&&start<0)start=t
  if((!seen||j===n)&&start>=0){
   const end=seen?t:Math.max(start,t-.5/n)
   if(end>start)runs.push([lerp(start),lerp(end)])
   start=-1
  }
 }
 return runs
}
export function paintNadrazniFence(a){
 const {s,point,line,visible,add,t}=a,n=nadrazniLot.fences.flat()
 if(s<.95||!n.some(p=>visible(...point(...p),5*s)))return
 const col=t>.55?'#455b62':'#4d6b66',wire=t>.55?'#6f858b':'#849994'
 const stroke=(p,z,q,Z,c,w)=>{
  for(const run of visibleNadrazniFenceRuns(a,p,z,q,Z))line(run,c,w*s)
 }
 for(const [p,q,last] of nadrazniFencePanels()){
  add((a.depthY(...p)+a.depthY(...q))/2,()=>{
   for(const h of [.20,.60,1.05])stroke(p,h,q,h,h===.60?wire:col,.052)
   stroke(p,0,p,1.12,col,.092)
   if(last)stroke(q,0,q,1.12,col,.092)
  })
 }
}
export const nadrazniTerrainWall=id=>id===nadrazniFront.four||id===nadrazniFront.eight||id===nadrazniFront.back||nadrazniInfill.some(p=>p.id===id)
export function paintNadrazniFront(a,b,f,{L,h,shade}){
 const six=b.id===nadrazniFront.low,four=b.id===nadrazniFront.four
 if(!six&&!four&&b.id!==nadrazniFront.eight)return false
 if(four?![3,4,0].includes(f.j):f.j!==b.streetFace){
  if(b.id===nadrazniFront.eight&&f.westFacing)return true
  return false
 }
 const {s,box,line,P}=a,Y=z=>-z*h/b.H,C=c=>mix(c,P.shadow,shade)
 const window=(relative,z,W,H)=>{
  const x=relative*L-W*.5*s,w=W*s,y=Y(z+H),y2=Y(z)
  box(x-.08*s,y-.08*s,w+.16*s,y2-y+.13*s,C('#f7eee2'))
  box(x+.045*s,y+.04*s,w-.09*s,y2-y-.08*s,C('#52616d'))
  box(x+w*.48,y,.075*s,y2-y,C('#e3dfd1'))
  line([[x-.11*s,y2],[x+w+.11*s,y2]],C('#a29d8f'),.075*s)
 }
 if(four){
  box(0,Y(b.H),L,h,C('#c7a255'))
  box(0,0,L,.54*s,C('#a89b8b'))
  box(0,Y(b.H),L,.30*s,C('#694c3b'))
  const trimmed=(x,z)=>{
   box(x*L-.53*s,Y(z+1.23),1.06*s,1.34*s,C('#b26956'))
   window(x,z,.77,1.08)
  }
  if(f.j===3){for(const x of [.30,.70])for(const z of [1.32,3.98])trimmed(x,z)}
  if(f.j===0||f.j===4){
   if(f.j===0){
    box(L*.26,Y(2.42),.94*s,2.24*s,C('#664c3d'))
    box(L*.20,Y(2.86),1.52*s,.11*s,C('#7b6c60'))
   }else{trimmed(.44,3.98)}
  }
 }else if(six){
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
