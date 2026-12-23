import {centerUnderpassInterior} from './center-road-fixes.js'
import {masarykStatue} from './masaryk-statue.js'
import {bellPoint,wishingBell} from './wishing-bell.js'
import {viaductBenchPoint,viaductOneWay,delikasSeating,westDelikasRail,delikasPlanters,westBalisets,pivniceBankRail} from './west-square-layout.js'
import {squareBankRailFootprint} from './square-bridge-layout.js'
import {squareRenewalBins} from './square-renewal.js'
import {square1065,square1065Arcade} from './square-1065-layout.js'
import {albert,albertPlatform} from './albert-layout.js'
import {along,clamp,distancePath,pointIn,bounds,bartovaChestnut,bartovaStairsId,squareAccessGap,squareAccessWidth} from './geo.js'
import {surveyedShelters,albinaShelterFrame,isSurveyedShelterBuilding} from './bus-stop-design.js'
import {havelBust,havelParkTree,havelParkBenches,isReplacedHavelParkTree} from './havel-bust.js'
// Shared with the static renderer; all dimensions and positions are local metres.
export const marketLamps=[[-43,-3],[-12,-14],[-5,4],[33,-2],[-54,3]].filter(p=>squareAccessGap(p)>squareAccessWidth/2+1.1)
export const marketSnowmen=[[-20,-6],[24,-3]].filter(p=>squareAccessGap(p)>squareAccessWidth/2+1.1)
export const marketPines=[[-37,9],[-6,13],[37,13],[11,-8],[-82,10],[-85,18],[-89,25],[-82,-7],[-87,1],[-89,-18],[-82,-42],[-87,-61]].filter(p=>squareAccessGap(p)>squareAccessWidth/2+1.1)
// Nine fabric cones in the grass island east of the main tree (photos 23 Dec).
export const marketCones=[[-14.1,-7.2],[-12.0,-7.1],[-10.15,-7.15],[-13.85,-5.7],[-11.9,-5.65],[-10.10,-5.55],[-14.1,-4.2],[-12.05,-4.3],[-10.15,-4.25]].filter(p=>squareAccessGap(p)>squareAccessWidth/2+1.1)
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function segmentDistance(p,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
// Both the ordinary walkers and patrol planner use the same forest. Store each
// tree just once by its centre, and derive its collision/display dimensions only
// when it is actually near a pedestrian.
const forestIndices=new WeakMap()
const forestKey=(x,y)=>x+':'+y
function forestIndex(points,cell){
 if(!points)return new Map()
 if(forestIndices.has(points))return forestIndices.get(points)
 const index=new Map()
 for(const p of points){
  if(distance(p,bartovaChestnut.p)<bartovaChestnut.clear||isReplacedHavelParkTree(...p))continue
  const k=forestKey(Math.floor(p[0]/cell),Math.floor(p[1]/cell))
  let bucket=index.get(k);if(!bucket){bucket=[];index.set(k,bucket)}bucket.push(p)
 }
 forestIndices.set(points,index);return index
}
export function pedestrianClearance(data){
 const roads=new Map(),rails=new Map()
 const cells=new Map(),cell=16,visual=new Map()
 const key=(x,y)=>x+':'+y
 const insert=(o,b)=>{
  for(let x=Math.floor(b[0]/cell);x<=Math.floor(b[2]/cell);x++)for(let y=Math.floor(b[1]/cell);y<=Math.floor(b[3]/cell);y++){
   const k=key(x,y);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(o)
  }
 }
 for(const l of data.lines||[]){
  const rail=l.k==='rail'&&!l.bridge
  if(!rail&&!['primary','secondary','tertiary','residential','unclassified','trunk','service','living_street'].includes(l.k))continue
  for(let i=1;i<l.pts.length;i++){
   const a=l.pts[i-1],b=l.pts[i],w=rail?1.75:(l.w||5)/2,[x,y,u,v]=bounds([a,b]),index=rail?rails:roads
   for(let j=Math.floor((x-w)/cell);j<=Math.floor((u+w)/cell);j++)
    for(let k=Math.floor((y-w)/cell);k<=Math.floor((v+w)/cell);k++){
     const id=key(j,k)
     if(!index.has(id))index.set(id,[])
     index.get(id).push({a,b,w})
    }
  }
 }
 const inCorridor=(index,p)=>index.get(key(Math.floor(p[0]/cell),Math.floor(p[1]/cell)))?.some(o=>segmentDistance(p,o.a,o.b)<o.w)??false
 const inRoad=p=>!centerUnderpassInterior(p)&&inCorridor(roads,p),inRail=p=>inCorridor(rails,p)
 const circle=(p,r,h=0,w=r,kind='solid')=>{
  if(!p)return
  const o={p,r,h,w,kind};insert(o,[p[0]-r,p[1]-r,p[0]+r,p[1]+r]);if(h){const k=key(Math.floor(p[0]/cell),Math.floor(p[1]/cell));if(!visual.has(k))visual.set(k,[]);visual.get(k).push(o)}
 }
 const polygon=rings=>{if(rings?.[0]?.length>2)insert({rings},bounds(rings[0]))}
 for(const b of data.buildings||[])if(b.id!==55935891&&!isSurveyedShelterBuilding(b.id)){
  if(b.id===square1065.id){const arcade=square1065Arcade(b.rings[0]);polygon([arcade.solid]);for(const o of arcade.piers)circle(o.p,o.r)}
  else polygon(b.rings)
  if(b.id===albert.id)for(const ring of albertPlatform(b.rings[0]))polygon([ring])
 }
 for(const ring of squareBankRailFootprint())polygon([ring])
 polygon([[viaductBenchPoint(-1.24,-.35),viaductBenchPoint(1.24,-.35),viaductBenchPoint(1.24,.37),viaductBenchPoint(-1.24,.37)]])
 circle(viaductOneWay,.085,2.43,.30,'sign')
 for(const {p} of delikasSeating)circle(p,.43,.75,.45,"terrace-table")
 for(const [A,B] of westDelikasRail){
  const n=Math.ceil(distance(A,B)/.22)
  for(let i=0;i<=n;i++)circle([A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n],.08)
 }
 for(const p of delikasPlanters)circle(p,.43,.78,.93,'planter')
 for(const p of westBalisets)circle(p,.12,.72,.10,"baliset")
 for(let i=1;i<pivniceBankRail.length;i++){
  const [A,B]=pivniceBankRail.slice(i-1,i+1),n=Math.ceil(distance(A,B)/.25)
  for(let j=0;j<=n;j++)circle([A[0]+(B[0]-A[0])*j/n,A[1]+(B[1]-A[1])*j/n],.08,.95,.1,"railing")
 }
 const school=(data.buildings||[]).find(b=>b.id===55935891)
 const passage=[[587.5,289.1],[588.7,294.9]]
 for(const z of data.zones||[])if(['water','swimming_pool','parking'].includes(z.k))polygon(z.rings)
 const ordinary=p=>distance(p,bartovaChestnut.p)>=bartovaChestnut.clear
 for(const p of data.trees||[])if(ordinary(p))circle(p,1.05,8,3,'tree')
 circle(bartovaChestnut.p,1.1,bartovaChestnut.height,5.4,'tree')
 circle(havelBust.position,havelBust.radius,havelBust.height,havelBust.radius,'statue')
 circle(masarykStatue.position,masarykStatue.radius,masarykStatue.height,masarykStatue.radius,'statue')
 for(const b of havelParkBenches)polygon([b.ring])
 for(const a of surveyedShelters)for(const [A,B] of albinaShelterFrame(a).walls){
  const n=Math.ceil(distance(A,B)/.43)
  for(let j=0;j<=n;j++)circle([A[0]+(B[0]-A[0])*j/n,A[1]+(B[1]-A[1])*j/n],.17,2.2,.19,'shelter-wall')
 }
 circle(havelParkTree.position,havelParkTree.trunkRadius,havelParkTree.height,havelParkTree.height*.38,'tree')
 for(const l of data.lines||[])if(l.id===bartovaStairsId)for(const side of [-.94,.94])for(let i=0;i<=Math.ceil(l.len/.45);i++){
  const [x,y,dx,dy]=along(l,l.len*i/Math.ceil(l.len/.45))
  circle([x-dy*side,y+dx*side],.09,.95,.1,'railing')
 }
 const forest=forestIndex(data.forestPoints,cell)
 for(const l of data.lines||[])if(l.k==='wall')for(let i=1;i<l.pts.length;i++){
  const a=l.pts[i-1],b=l.pts[i],n=Math.max(1,Math.ceil(distance(a,b)/.45))
  for(let j=0;j<=n;j++)circle([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],.35,1,.45,'wall')
 }
 for(const [k,x,y] of data.props||[])if(k!=='crossing'){const shape={bicycle_parking:[.95,.85,.95],waste_basket:[.4,1,.4],fire_hydrant:[.35,.85,.35]}[k];circle([x,y],...(shape||[k==='shelter'?1.65:k==='bench'?1.2:.35,k==='shelter'?2.6:k==='bench'?.8:2.8,k==='shelter'?1.5:k==='bench'?1.2:.45]),k)}
 for(const shelter of data.terminalShelters||[])for(const p of shelter.posts)circle(p,.28,3,.18,'post')
 for(const {p,h} of data.transport?.lamps||[])circle(p,.65,h,.65,'lamp')
 const sq=data.square||{}
 for(const p of sq.trees||[]){const h=p[0]<-40&&p[1]>2?8:3.3+Math.abs(p[0])%1.3;circle(p,.7,h,h*.4,'tree')}
 for(const p of sq.benches||[])circle([p[0]+.9,p[1]+.1],1.2,.8,1.3,'bench')
 for(const r of sq.beds||[])polygon([r])
 // The square fountain is a flush dry deck in the winter scene.
 if(sq.square){
  for(const p of squareRenewalBins)circle(p,.34,1.02,.37,'bin')
  for(const p of marketLamps)circle(p,.4,4.8,.55,'lamp')
  for(const p of marketSnowmen)circle(p,.85,2.65,.9,'snowman')
  for(const p of marketCones)circle(p,.60,2.1,.65,'decoration')
  for(const p of marketPines){const h=6.8+Math.abs(p[0])%3;circle(p,.8,h,h*.255,'pine')}
  for(const p of wishingBell.posts)circle(bellPoint(...p),.095,2.2,.09,'post')
  circle(sq.xmasTree,3.4,21.5,7.5,'pine')
  if(sq.nativityApprox){
   const [x,y]=sq.nativityApprox
   polygon([[[-2,-2],[2,-2],[2,2],[-2,2]].map(([u,v])=>[x+u,y+v])])
  }
 }
 function safe(p,r=.5){
  if(school){
   // The school is solid except for the actual ground-level passage.
   // Include the pedestrian radius outside the footprint as for other walls.
   const ring=school.rings[0],B=school.b||bounds(ring)
   if(p[0]>=B[0]-r&&p[0]<=B[2]+r&&p[1]>=B[1]-r&&p[1]<=B[3]+r){
    const hits=pointIn(p,ring)||ring.some((a,i)=>segmentDistance(p,a,ring[(i+1)%ring.length])<r)
    const [A,C]=passage,dx=C[0]-A[0],dy=C[1]-A[1],L=Math.hypot(dx,dy)
    const along=((p[0]-A[0])*dx+(p[1]-A[1])*dy)/L
    const lateral=Math.abs((p[0]-A[0])*dy-(p[1]-A[1])*dx)/L
    const tunnel=along>=-r-.25&&along<=L+r+.25&&lateral+r<=.88
    if(hits&&!tunnel)return false
   }
  }
  const found=new Set()
  for(let x=Math.floor((p[0]-r)/cell);x<=Math.floor((p[0]+r)/cell);x++)for(let y=Math.floor((p[1]-r)/cell);y<=Math.floor((p[1]+r)/cell);y++){
   for(const o of cells.get(key(x,y))||[]){
    if(found.has(o))continue;found.add(o)
    if(o.p){if(distance(p,o.p)<r+o.r)return false}
    else if((pointIn(p,o.rings[0])&&!o.rings.slice(1).some(q=>pointIn(p,q)))||o.rings.some(q=>q.some((a,i)=>segmentDistance(p,a,q[(i+1)%q.length])<r)))return false
   }
  }
  // A tree can touch a pedestrian from the neighbouring centre cell.
  const range=r+.95
  for(let x=Math.floor((p[0]-range)/cell);x<=Math.floor((p[0]+range)/cell);x++)for(let y=Math.floor((p[1]-range)/cell);y<=Math.floor((p[1]+range)/cell);y++){
   for(const q of forest.get(key(x,y))||[])if(distance(p,q)<range)return false
  }
  return true
 }
 // The baked static scenery is below the animated canvas. Conservatively
 // suppress a sprite when it is behind a foreground object, not when in front.
 function occluded(M,p,u,v,profile){
  const s=M.z,scale=clamp(s*.224,.64,4.35)*profile.height
  const top=v-10.5*scale,left=u-(profile.type==='stroller'?6:2.5)*scale,right=u+(profile.type==='stroller'?6:2.5)*scale
  const nearby=[]
  for(let x=Math.floor((p[0]-35)/cell);x<=Math.floor((p[0]+35)/cell);x++)for(let y=Math.floor((p[1]-35)/cell);y<=Math.floor((p[1]+35)/cell);y++)nearby.push(...(visual.get(key(x,y))||[]))
  for(const o of nearby){
   if(Math.abs(o.p[0]-p[0])>35||Math.abs(o.p[1]-p[1])>35)continue
   const [x,y]=M.screen(...o.p),H=o.h*s,W=o.w*s
   if(y<v-.35*s||top>=y||v<=y-H||right<x-W||left>x+W)continue
   const bottom=y
   if(top<bottom&&v>y-H)return true
  }
  for(let x=Math.floor((p[0]-35)/cell);x<=Math.floor((p[0]+35)/cell);x++)for(let y=Math.floor((p[1]-35)/cell);y<=Math.floor((p[1]+35)/cell);y++){
   for(const q of forest.get(key(x,y))||[]){
    if(Math.abs(q[0]-p[0])>35||Math.abs(q[1]-p[1])>35)continue
    const n=(Math.imul(q[0],593)+Math.imul(q[1],1171))>>>0,h=5+n%8
    const [X,Y]=M.screen(...q),H=h*s,W=h*(n%5<3?.255:.38)*s
    if(Y>=v-.35*s&&top<Y&&v>Y-H&&right>=X-W&&left<=X+W)return true
   }
  }
  return false
 }
 return {safe,occluded,inRoad,inRail}
}
export const walkerRadius=profile=>profile.type==='stroller'?1.05:profile.type==='cane'?.56:profile.type==='child'?.36:.40
export function clearWalkSegments(l,r,safe){
 const parts=[];let run=[]
 const n=Math.max(1,Math.ceil(l.len/.35))
 const flush=()=>{if(run.length>1){const p=distancePath(run);if(p.len>3)parts.push(p)}run=[]}
 for(let i=0;i<=n;i++){
  const p=along(l,l.len*i/n).slice(0,2)
  if(safe(p,r)&&(!run.length||safe([(p[0]+run.at(-1)[0])/2,(p[1]+run.at(-1)[1])/2],r)))run.push(p)
  else flush()
 }
 flush();return parts
}
export function roomFor(p,r,others){
 return others.every(o=>distance(p,o.p)>=r+o.r+.12)
}
// Keep the previous pose when blocked, then turn around after a short wait.
// Never advance through another pedestrian to catch up with wall-clock time.
export function stepWalker(a,dt,others,safe){
 if(a.still||!a.route)return
 const step=Math.min(.18,Math.max(0,dt))*a.speed
 let d=a.d+a.dir*step,dir=a.dir
 if(d<0||d>a.route.len){dir=-dir;d=clamp(d,0,a.route.len)}
 const p=along(a.route,d).slice(0,2)
 if(safe(p,a.r)&&roomFor(p,a.r,others)){a.d=d;a.dir=dir;a.p=p;a.wait=0}
 else {a.wait=(a.wait||0)+Math.max(0,dt);if(a.wait>1.8){a.dir=-a.dir;a.wait=0}}
}
