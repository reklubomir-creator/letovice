import {mix} from './palette.js'

// Investor's actual 13 August 2026 photos: camera GPS and azimuth triangulation,
// not the old ortho (the footprint was not present then). Dimensions and position
// approximate: 16.56 × 5.55 m, several metres positional uncertainty.
export const reservoirFacility={
 id:-2312081,pavingId:-2312082,parkingId:67874238,
 p:[-2621.43,-1010.47],bearing:78.53,length:16.56,width:5.55,eaves:2.72,rise:1.04,
 wall:'#f0eeea',roof:'#555a60',
 source:'https://mikroregionletovicko.cz/index.php/aktuality/projekt-socialni-zazemi-vodni-nadrze-letovice-1',
 northPhoto:'https://files.qaro.digiday.cz/site/019f222b-8b20-7a0e-89af-e4d4ef815bb2/news/2026/08/5ed973771561803cade57e99fc04dc09.jpg',
 westPhoto:'https://files.qaro.digiday.cz/site/019f222b-8b20-7a0e-89af-e4d4ef815bb2/news/2026/08/bb9880c6641659e2e9e98483dfc39d64.jpg'
}
// Opening records (Deník, 1 September 2026; ceremony 28 August) plus
// August 2026 Street View: gravel forecourt, log benches, unmarked parking.
export const reservoirOpening='https://blanensky.denik.cz/galerie-leta-ostudy-jsou-pryc-u-kretinky-postavili-nove-zazemi-za-miliony/'
export const reservoirParkingRing=[[-2714,-1006.3],[-2705,-1010.1],[-2680,-1013.4],[-2651,-1017],[-2630,-1019.5],[-2610,-1020],[-2598,-1017.8],[-2590,-1010],[-2590,-997.1],[-2595,-994],[-2617.5,-996.8],[-2632.7,-996.4],[-2637.7,-989.4],[-2649.1,-988.8],[-2671,-992.7],[-2708.7,-992.7],[-2714,-999.5]]
// Tree crowns are visible both in older ortho and the August panoramas.
export const reservoirParkingTrees=[[-2723,-1011.5,6,false],[-2627,-1028,7,false],[-2616,-1029,7,false],[-2598,-1025,8,false],[-2584,-1030,8,false],[-2577,-1023,9,true],[-2622,-991,7,false]]
export const reservoirParkingBays=[]
for(let x=-2703;x<=-2637;x+=3.15)reservoirParkingBays.push([x,-1006.3-(x+2703)*.125,Math.PI/2-.125])
// East of the new facility there is only a short usable strip, not a row through its apron.
for(let x=-2605;x<=-2597;x+=3.2)reservoirParkingBays.push([x,-1010.5+(x+2605)*.24,Math.PI/2+.24])
export const reservoirWestParking={id:-2312083,ring:[[-2765,-1000.9],[-2744,-1003.1],[-2714,-1005.9],[-2714,-1001.8],[-2743,-999.1],[-2765,-997.2]],bays:[]}
for(let x=-2759;x<=-2719;x+=6.0)reservoirWestParking.bays.push([x,-999.5-(x+2759)*.097,-.097])
// The west approach is a continuous asphalt access strip, with a separate grass island between it and II/365.
export const reservoirAccess={id:-2312084,ring:[[-2787,-989.1],[-2779,-994.6],[-2766,-998],[-2740,-998.9],[-2709,-999.4],[-2680,-999.2],[-2666,-998.2],[-2645,-995.8],[-2635,-990.4],[-2629,-982.4],[-2634,-981.9],[-2640,-989.2],[-2648,-991.8],[-2668,-993.2],[-2681,-994.2],[-2709,-994.5],[-2740,-993.7],[-2765,-992.1],[-2778,-988.7]]}
const m=reservoirFacility,b=m.bearing*Math.PI/180
const at=(u,v)=>[m.p[0]+u*Math.sin(b)+v*Math.cos(b),m.p[1]-u*Math.cos(b)+v*Math.sin(b)]
const rect=(x,y)=>[at(-x,-y),at(x,-y),at(x,y),at(-x,y)]
export const reservoirFacilityRing=rect(m.length/2,m.width/2)
export const reservoirFacilityPaving=rect(m.length/2+1,m.width/2+.92)
// Local correction confirmed by the user: both sides of the building form a
// walkable gravel area, not parking. The building apron remains a distinct paved strip.
export const reservoirWalkway={id:-2312085,ring:[at(-10.2,-6.2),at(10.2,-6.2),at(10.7,3.8),at(10.3,9.5),at(4.5,10.3),at(-5.3,10.3),at(-10.4,9.6)]}

// Three timber log seats shown in the opening photograph, aligned with the porch.
export const reservoirBenches=[[-5.3,7.6],[-.6,8.35],[4.7,8.0]].map(([u,v])=>['reservoir_log',...at(u,v),Math.atan2(-Math.cos(b),Math.sin(b))])
export function reservoirFacilityRoof(){
 const r=reservoirFacilityRing
 const xyz=[...r.map(p=>[...p,0]),[...at(-m.length/2,0),m.rise],[...at(m.length/2,0),m.rise]].flatMap(p=>p.map(x=>Math.round(x*10)))
 return [xyz,[[0,1,5,4],[1,2,5],[2,3,4,5],[3,0,4]]]
}
export function paintReservoirFacilityWall(a,b,f,{L,h,shade}){
 if(b.id!==m.id)return false
 const {s,c,box,P}=a,up=.89,W=L/s,H=h/(s*up)
 const tone=x=>mix(x,P.shadow,shade)
 const R=(x,y,w,d,col)=>box(x*s,-y*s*up,w*s,d*s*up,tone(col))
 const door=(x,w=.9)=>{R(x-w/2,2.1,w,1.98,'#282f34');R(x-w/2+.08,2.03,w-.16,.48,'#63757d');R(x-w/2+.08,1.48,w-.16,1.36,'#333b40');R(x-w/2-.12,.13,w+.24,.08,'#878884')}
 const win=(x,z,w,d)=>{R(x-w/2,z,w,d,'#30363a');R(x-w/2+.055,z-.055,w-.11,d-.11,'#62717a')}
 c.save();a.path(f.outline);c.clip()
 R(0,.35,W,.35,'#b7b7b3');R(0,H,W,.12,'#41474c')
 if(f.j===0){ // North façade: east at left, west at right, in investor photo.
  for(const t of [.045,.13,.225,.40,.50])win(W*t,2.42,.70,.38)
  door(W*.29,.83);door(W*.62,.89);win(W*.88,2.22,1.36,1.30)
  R(W*.68,2.50,.11,.08,'#dddcd5')
 }else if(f.j===3){
  door(W*.5,1.02)
  for(const t of [.255,.745])R(W*t-.13,1.86,.26,.23,'#fafaf5')
 }
 else if(f.j===2){
  // Opening photograph: west solid bay with three tall windows, timber
  // colonnade, central horizontal screen and open east porch.
  for(const t of [.075,.145,.215])win(W*t,2.18,.68,1.08)
  R(W*.265,2.49,W*.72,2.19,'#dad9d4')
  for(const t of [.34,.43,.53,.62,.68])door(W*t,.72)
  win(W*.81,2.25,1.38,.50)
  const wood='#bd925a'
  R(W*.28,2.56,W*.69,.14,wood)
  for(const t of [.35,.43,.52,.61,.70,.84,.97])R(W*t,2.53,.115,2.40,wood)
  for(let i=0;i<9;i++)R(W*.35,1.68-i*.107,W*.35,.055,'#d7b275')
 }else if(f.j===1){
  // Covered bin recess at east gable; visible on the opening photograph.
  R(W*.14,2.1,W*.70,1.95,'#52595b')
  R(W*.22,1.17,W*.20,.94,'#466446')
  R(W*.49,1.16,W*.21,.92,'#654c42')
 }

 c.restore();return true
}
export function paintReservoirRoof(a,b,ps,indices){
 if(b.id!==m.id)return false
 const {poly,line,P,s}=a
 if(indices.length===3){
  if(ps[0][0]<=ps[1][0])return true
  poly(ps,mix(m.wall,P.shadow,.14+.24*a.t),mix(m.roof,P.dark,.25),.15*s)
  line([ps[0],ps[2],ps[1]],m.roof,.18*s)
  return true
 }
 const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
 const [A,B,C,D]=ps
 poly(ps,mix(m.roof,P.shadow,.2*a.t),mix(m.roof,P.dark,.35),.20*s)
 // Standing-seam panels, not tiles or dormers. Thin winter snow retained at eave.
 for(let i=1;i<22;i++)line([lerp(A,B,i/22),lerp(D,C,i/22)],mix('#9a9ba0',m.roof,.55),.055*s)
 poly([A,B,lerp(B,C,.12),lerp(A,D,.12)],mix('#dbe1e6',P.snow,.5))
 line([A,B],mix(m.roof,P.dark,.3),.15*s)
 return true
}
