import {mix} from './palette.js'
import {RELIEF,UP} from './geo.js'

export const crossPhoto='https://www.google.com/maps/@?api=1&map_action=pano&pano=09G1Dp4dpQkWWQgqP5NqJg&heading=139.52'
export const square1097={id:113989388,address:'1097/3',eave:6.25,wing:8,bay:6,doors:{6:[.48],8:[.36,.74]},registry:'https://vdp.cuzk.gov.cz/vdp/ruian/stavebniobjekty/25944380'}
export const square1098={id:113989506,address:'1098/3a',eave:6.25,wing:2,sideDoor:1,doors:{1:[.50],2:[.41,.63]},registry:'https://vdp.cuzk.gov.cz/vdp/ruian/stavebniobjekty/25958437'}
export const squareCrossHouses=new Map([square1097,square1098].map(x=>[x.id,x]))

// Common ridge through the shared wall; keep the two original cadastral polygons.
export function crossRoof(ring,id){
 const points=ring.map(p=>[p[0],p[1],0]),ridge=(x,y)=>{points.push([x,y,3.8]);return points.length-1}
 const east=id===square1097.id,join=ridge(124.8+1.6*6.9/14.3,2.6)
 const tip=east?ridge(137.1,1.05):ridge(117.0,3.95)
 const faces=east?[[8,0,tip,join],[4,5,6,7,8,join],[3,4,join],[2,3,join,tip],[0,1,2,tip]]:[
  [1,2,3,join,tip],[3,4,join],[4,0,tip,join],[0,1,tip]
 ]
 return [points.flatMap(p=>p.map(x=>Math.round(x*10))),faces]
}
export function drawCrossFacade(a,b,{j,L,h,shade}){
 const {s,P,c,box}=a,spec=squareCrossHouses.get(b.id),tone=col=>mix(col,P.shadow,shade)
 const bay=j===spec.bay,wing=j===spec.wing,side=j===spec.sideDoor
 const plaster=tone(bay?'#f0ebc8':'#e3dda8'),trim=tone('#f2e7c7'),stone=tone('#b38c68'),wood=tone('#8a522d'),glass=tone('#526b75')
 box(0,-h,L,h,plaster)
 box(0,-.29*s,L,.29*s,tone('#8a7663'))
 box(0,-h,L,.14*s,tone('#76463a'))
 if(!bay&&!wing&&!side)return
 const lintel=-h*.46
 box(0,lintel,L,-lintel-.29*s,stone)
 box(0,lintel-.08*s,L,.075*s,trim)
 if(wing)for(const t of [.135,.385,.625,.87]){
  const x=t*L,y=-h*.79,W=1.27*s,H=1.52*s
  box(x-W/2-.095*s,y-.12*s,W+.19*s,H+.22*s,trim)
  box(x-W/2,y,W,H,wood)
  box(x-W/2+.088*s,y+.086*s,W-.176*s,H-.17*s,glass)
 }
 if(bay){
  box(0,-h,L,.145*s,trim)
  const W=L*.55,x=(L-W)/2,y=-h*.79,H=1.34*s
  box(x,y,W,H,wood);box(x+.09*s,y+.08*s,W-.18*s,H-.16*s,glass)
  for(const t of [.34,.66])box(x+t*W-.021*s,y,.042*s,H,wood)
 }
 const bays=side?[[.18,.82,'','#5e6263']]:bay?[[.10,.90,'KREATIVNÍ POTŘEBY','#744d3e']]:
  b.id===square1097.id?[[.06,.40,'','#805843'],[.46,.95,'PAPÍRNICTVÍ','#9a4a3c']]:
  [[.06,.45,'KVĚTINKA','#3d7855'],[.54,.95,'POČÍTAČE · TELEFONY','#984037']]
 for(const [lo,hi,title,col] of bays){
  const x=lo*L,W=(hi-lo)*L,y=lintel+.05*s,H=-y-.30*s
  box(x,y,W,H,wood)
  box(x+.065*s,y+.37*s,W-.13*s,H-.42*s,glass)
  if(title){
   box(x+.035*s,y,W-.07*s,.36*s,tone(col))
   if(s>3.1){c.font='bold '+(.23*s)+'px sans-serif';c.fillStyle=trim;c.textAlign='center';c.textBaseline='middle';c.fillText(title,x+W/2,y+.18*s,W-.12*s)}
  }
  for(const t of spec.doors[j]||[])if(t>=lo&&t<=hi){
   const u=L*t-.43*s
   box(u,y+.36*s,.86*s,H-.36*s,wood)
   box(u+.08*s,y+.47*s,.70*s,H-.96*s,glass)
   box(u+.62*s,y+H*.66,.057*s,.18*s,trim)
  }
 }
 if(side&&s>2){
  box(L*.26,-h*.83,L*.47,h*.30,trim)
  for(let i=0;i<5;i++)box(L*.32,-h*.80+i*.19*s,L*.34,.068*s,tone('#58646a'))
 }
}
const northDetails={
 113989388:{bay:[[125.3,-3.6],[130.4,-4.1]],dormers:[[132.2,-4.65],[136.4,-5.09]]},
 113989506:{dormers:[[118.5,-3.57],[122.4,-4.02]]}
}
export function crossRoofDetails(a,b){
 if(a.s<.85)return null
 const {point,zbuf,poly,line,s,P}=a,h=b.H,details=northDetails[b.id]
 const vertex=(x,y,z)=>[...point(x,y,z,b.base),(b.base-329)*RELIEF*s+z*UP*s]
 const jobs=[]
 const add=(pts,col,stroke,width=.105)=>{const key=zbuf?.face(b.id,pts);jobs.push(()=>a.paint(key,()=>poly(pts,col,stroke,width*s)))}
 const cream=mix('#ede8c5',P.shadow,.2+.43*a.t),trim=mix('#fbf3d9',P.shadow,.19+.42*a.t),wood=mix('#985933',P.shadow,.32*a.t),glass=mix('#4b6676',P.shadow,.43*a.t)
 if(details.bay){
  const [A,B]=details.bay
  const p=(t,z,d=.023)=>vertex(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-d,h+z)
  const outline=[[0,0],[0,2],[.07,2.88],[.19,3.62],[.32,4.27],[.43,4.49],[.53,4.40],[.61,4.00],[.72,3.98],[.86,3.62],[1,2.96],[1,0]]
  const face=outline.map(([t,z])=>p(t,z)),key=zbuf?.face(b.id,face)
  jobs.push(()=>a.paint(key,()=>{poly(face,cream,P.ink,.08*s);line(face.slice(1,-1),trim,.19*s)}))
  add([p(.19,.62,.045),p(.65,.62,.045),p(.65,1.94,.045),p(.19,1.94,.045)],wood,trim)
  add([p(.217,.71,.070),p(.62,.71,.070),p(.62,1.85,.070),p(.217,1.85,.070)],glass)
  add(Array.from({length:14},(_,i)=>p(.43+Math.cos(i*Math.PI/7)*.066,3.27+Math.sin(i*Math.PI/7)*.33,.06)),mix('#737469',P.shadow,.25*a.t),trim,.065)
 }
 for(const [x,y] of details.dormers){
  const a0=vertex(x-.70,y+.77,h+.66),a1=vertex(x+.70,y+.77,h+.66),a2=vertex(x+.70,y+.77,h+2.25),a3=vertex(x,y+.77,h+3.03),a4=vertex(x-.70,y+.77,h+2.25)
  const roofTop=vertex(x,y+3.42,h+3.10),left=vertex(x-.72,y+3.38,h+2.58),right=vertex(x+.72,y+3.38,h+2.58)
  const roof=mix('#854639',P.snow,.66)
  add([a0,a1,a2,a3,a4],cream,wood)
  add([a4,left,roofTop,a3],roof,wood)
  add([a3,roofTop,right,a2],roof,wood)
  const p=(u,z)=>vertex(x+u,y+.747,h+z)
  add([p(-.34,.77),p(.34,.77),p(.34,2.05),p(-.34,2.05)],wood,trim)
  add([p(-.24,.91),p(.24,.91),p(.24,1.93),p(-.24,1.93)],glass)
 }
 return ()=>jobs.forEach(run=>run())
}
