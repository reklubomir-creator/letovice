import {centerUnderpass} from './center-road-fixes.js'
import {cemeteryPathWidths,cemeteryPavedPaths,cemeterySouthLink} from './cemetery-review.js'
import {pennyReviewedParkingId,pennyReviewedBays} from './prazska-stred-review.js'
import {straniParking,straniPavedRoads} from './strani-potucky-review.js'
import {reservoirFacility,reservoirFacilityRing,reservoirFacilityPaving,reservoirFacilityRoof,reservoirParkingBays,reservoirParkingRing,reservoirWestParking,reservoirAccess,reservoirBenches,reservoirWalkway} from './prehrada-zazemi.js'
import {smrNorthWidths} from './smrzov-sever-review.js'
import {smrSouthWidths} from './smrzov-jih-review.js'
import {babWidths,babNewHouse,babNewRoof} from './babolky-review.js'
import {podWidths} from './podoli-review.js'
import {kladEastWidths} from './kladoruby-vychod-review.js'
import {kladWidths} from './kladoruby-zapad-review.js'
import {kochWidths} from './kochov-review.js'
import {novChWidths,novNew} from './novici-chlum-review.js'
import {jasWidths,jasNewHouse,jasNewRoof} from './jasinov-review.js'
import {zabWidths} from './zabludov-review.js'
import {lhoWidths,lhoParking,lhoNewHouseRoof} from './lhota-knezevisko-review.js'
import {mezWidths} from './meziricko-review.js'
import {borSlatWidths} from './borova-slatinka-review.js'
import {kroupVysluniWidths,udolParking} from './kroupka-vysluni-review.js'
import {zastChalZahrWidths} from './zastavky-chaloupky-zahrady-review.js'
import {bartovaPavedWalk} from './bartova-kostel-review.js'
import {martHajParking} from './martinu-hajku-review.js'
import {zbonekParking,zbonekRoadWidths} from './zbonek-review.js'
import {parcelLockers} from './parcel-lockers.js'
import {albertWestParking,albertMetalGarages} from './albert-area-review.js'
import {capParking,capRoadWidths,noveMestoBays,noveMestoLotRing,noveMestoLoop} from './capkova-nove-mesto-review.js'
import {manNerParking,manNerPavers,manNerRoadWidths} from './manesova-nerudova-review.js'
import {hasJirParking,hasJirExistingBays,hasJirPavers,hasJirPavedRoads} from './haska-jiraskova-review.js'
import {komBezParking,komBezExistingBays,komBezReplacedLots,komBezPavers,komNorthWalk,komWestNorthWalk,komSouthWalk} from './komenskeho-bezrucova-review.js'
import {refuseShelters,refuseShelterRing} from './estate-refuse-shelters.js'
import {albinaParkingBays,albinaObservedParking} from './albina-parking.js'
import {koupalisteUnmarkedLots} from './u-koupaliste-review.js'
import {devatehoKvetnaBankWalk} from './devateho-kvetna-review.js'
import {reviewSurfaces,reviewSheds,reviewHouses} from './trebetin-review.js'
import {ctvrtkySurfaces,ctvrtkySheds} from './na-ctvrtkach.js'
import {trebetinskaSchoolInfill,trebetinskaSchoolYards} from './trebetinska-school-link.js'
import {trebetinskaWestInfill,trebetinskaWestYards} from './trebetinska-west.js'
import {purkynovaYardInfill,purkynovaYardSurfaces} from './purkynova-yards.js'
import {naKopeckuInfill,naKopeckuSurfaces} from './na-kopecku-infill.js'
import {naPozaruInfill,naPozaruSurfaces} from './na-pozaru-infill.js'
import {westStreetPaved} from './west-street-audit.js'
import {dopazForecourt,shellForecourt} from './prazska-front.js'
import {halasovaWalks} from './halasova-front.js'
import {nadrazniMiddleWalks} from './nadrazni-middle.js'
import {nadrazniFront,nadrazniVolumes,nadrazniLot,nadrazniSidewalk,sixStreetOffset,nadrazniInfill,nadrazniInfillRoof} from './nadrazni-front.js'
import {viaductYardSurfaces} from './viaduct-block.js'
import {tyrsovaParking,tyrsovaWalks} from './tyrsova-centre.js'
import {schoolParking} from './school-parking.js'
import {westParking,karlovParking,karlovCornerId,karlovStreetEdge,karlovRoofClearance,iceHouseId,iceYardAnnexId,iceYardSurfaces,iceHousePlan,iceYardRoof,pivniceId,pivnicePlan,delikasExitTurn,delikasExitJunction,delikasExitId,delikasWestAisleId,delikasWestAisle,delikasApron} from './west-square-layout.js'
import {squareSouthBridgeWalk} from './square-bridge-layout.js'
import {northSquareWalk,northSquareParking} from './north-square-row-layout.js'
import {townRowWalk} from './town-row-layout.js'
import {square1065Parking,square1065Walk} from './square-1065-layout.js'
import {albertParking} from './albert-layout.js'
import {bakeryParking,crossFrontParking,lotexForecourtId,square216Courtyard} from './square-east-parking.js'
import {stands,terminalStands} from './square-stops.js'
// Místní rovinné souřadnice v metrech. Osa x na východ, y na jih.
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
export const geo=([lng,lat])=>[(lng-16.574317)*72360,(49.546680-lat)*111230]
export const wgs=([x,y])=>[16.574317+x/72360,49.546680-y/111230]
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9/]+/g,' ').trim()
export function random(seed){
 let x=seed|0
 return ()=>{x=(Math.imul(x,1664525)+1013904223)|0;return (x>>>0)/4294967296}
}
export const tree=geo([16.5739492,49.5467587])
export const home=[tree[0],tree[1]]
// Local reference photos, Dec 2026; position and dimensions are approximate.
export const bartovaChestnut={p:[690,99.5],height:15,clear:5.2}
export const bartovaStairsId=-170301
export function grid(bytes,w,x0,y0,step){
 const a=new Int16Array(bytes.slice(0)),h=a.length/w
 for(let i=0;i<a.length;i++) if(i%w)a[i]+=a[i-1]
 return (x,y)=>{
  const u=clamp((x-x0)/step,0,w-1.00001),v=clamp((y-y0)/step,0,h-1.00001)
  const j=u|0,k=v|0,i=k*w+j,p=u-j,q=v-k
  return ((a[i]*(1-p)+a[i+1]*p)*(1-q)+(a[i+w]*(1-p)+a[i+w+1]*p)*q)*.25
 }
}
export function terrain(reg,local){
 const broad=grid(reg,1146,-5900,-7850,10),fine=grid(local,581,-1600,-1600,5)
 return (x,y)=>{
  const e=Math.min(x+1600,1300-x,1600-Math.abs(y))
  if(e<0)return broad(x,y)
  if(e>40)return fine(x,y)
  return broad(x,y)*(1-e/40)+fine(x,y)*e/40
 }
}
export const TILT=.58, UP=.89, RELIEF=.68
// Ground depth along an orthographic ray does not depend on terrain height
// or sprite height. At any screen row, subtract that row for the depth buffer.
export const groundDepthY=(cam,x,y,scale,origin)=>(-cam.S*x+cam.C*y)*TILT*scale+origin

export function camera(height,q=0){
 const ang=2.69+q*Math.PI/2,C=Math.cos(ang),S=Math.sin(ang)
 function proj(x,y,z=0,level=height(x,y)){return [C*x+S*y,(-S*x+C*y)*TILT-(level-329)*RELIEF-z*UP]}
 function inverse(u,v){
  const xy=d=>[C*u-S*d,S*u+C*d]
  const residual=d=>d*TILT-(height(...xy(d))-329)*RELIEF-v
  let d=v/TILT
  for(let i=0;i<48;i++){
   const e=residual(d)
   if(Math.abs(e)<.00001)return xy(d)
   d-=e/TILT
  }
  // Steep terrain can make fixed-point iteration oscillate. Bracket the ground intersection.
  let span=32,lo=d-span,hi=d+span
  for(let i=0;i<16&&(residual(lo)>0||residual(hi)<0);i++){span*=2;lo=d-span;hi=d+span}
  if(residual(lo)>0||residual(hi)<0)return xy(d)
  for(let i=0;i<48;i++){
   const mid=(lo+hi)/2,e=residual(mid)
   if(Math.abs(e)<.00001)return xy(mid)
   if(e>0)hi=mid;else lo=mid
  }
  return xy((lo+hi)/2)
 }
 return {proj,inverse,C,S,height,q}
}
// Long straight edges still need intermediate terrain samples. The local
// elevation grid has 5 m spacing. Return an open ring without a duplicate end.
export function terrainRing(ring,closed=true){
 const out=[]
 for(let i=0;i<ring.length;i++){
  const p=ring[i]
  if(!closed&&i===ring.length-1){out.push(p);break}
  const q=ring[(i+1)%ring.length],dx=q[0]-p[0],dy=q[1]-p[1]
  const n=Math.ceil(Math.hypot(dx,dy)/4)
  out.push(p)
  for(let j=1;j<n;j++)out.push([p[0]+dx*j/n,p[1]+dy*j/n])
 }
 return out
}
export function coords(a){
 const pts=[]
 for(let i=0;i<a.length;i+=2)pts.push([a[i]/10,a[i+1]/10])
 return pts
}
export function bounds(pts){
 let x=1e8,y=1e8,X=-1e8,Y=-1e8
 for(const [a,b] of pts){x=Math.min(x,a);y=Math.min(y,b);X=Math.max(X,a);Y=Math.max(Y,b)}
 return [x,y,X,Y]
}
// Pražská: the two mapped axes diverge by 6.09 m over 41.7 m.
export const prazskaFork=[91.5,-265.2],forkRun=27.4
export function distancePath(pts){
 const d=[0]
 for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
 return {pts,d,len:d[d.length-1]}
}
export function along({pts,d,len},at){
 let l=0,r=d.length-1
 at=clamp(at,0,len)
 while(l+1<r){const m=(l+r)>>1;if(at<d[m])r=m;else l=m}
 const a=pts[l],b=pts[r],h=d[r]-d[l]||1,dx=(b[0]-a[0])/h,dy=(b[1]-a[1])/h
 return [a[0]+(at-d[l])*dx,a[1]+(at-d[l])*dy,dx,dy]
}
export const widths={motorway:12,trunk:9,primary:8,secondary:7.6,tertiary:6.4,residential:5.2,unclassified:4.7,living_street:4.4,service:3.3,cycleway:2.5,track:2.7,footway:1.75,steps:1.9,path:1.25,bridleway:1.7,pedestrian:4,platform:3.3,rail:3,river:9.5,stream:1.65,canal:3,weir:1.8,dam:6,wall:.65}
// Local corrections to the historical OSM snapshot (December 2026).
export const removedBytexIds=[113988768,113990187,113989522,113989552]
export const nadrazniParkingId=nadrazniFront.parking
export const stationRiversideShed=113990104
// Model metres from the June 2026 panorama and ČÚZK ortho; the covered
// passage is the real gap between two buildings, not through either one.
export const stationFootways=[
 {id:-273611448,w:1.75,pts:[[-218.0,-1027.9],[-220.3,-1040],[-222.6,-1055.45],[-224.2,-1066.8]]},
 {id:-273611449,w:1.6,pts:[[-222.6,-1055.45],[-227,-1054.9],[-232,-1054.0],[-236,-1053.45]]},
 {id:-432451779,w:1.65,pts:[[-213.7,-1166.9],[-212.7,-1169.2],[-213.5,-1175.5]]}
]

// User-confirmed parking beside the planted island; approximate local metres.
export const squareParkingId=-170304
export const squareParkingRow=[[-159.5,-33.35],[-143.25,-30.5]]
export const squareParkingRoadId=1168439642
// South sidewalk: from the railway abutment to the corner by Tyršova.
 // The straight middle follows the photographed curb, not roof shadows.
export const zusBoardCurb=[[-212,-47.6],[-205,-43.8],[-195,-39.55],[-181,-33.95],[-165,-27.54],[-145,-19.35],[-135,-15.25],[-132.3,-13.7],[-131.0,-11.6],[-131.1,-9.6]]
export const zusBoardSidewalk=[...zusBoardCurb,[-134.5,-8.7],[-162.3,-20.4],[-180.3,-27.4],[-191.7,-32.7],[-203.8,-39.1],[-210.3,-41.8],[-212.1,-43.1]]
const squareBayCurb=zusBoardCurb.slice(2,8)
// Keep platform order and transit data; move only the visible pole.
export function zusStandPosition(n,x,y){
 if(n<1||n>4)return [x,y]
 const i=zusBoardCurb.findIndex(p=>p[0]>=x)
 if(i<1)return [x,y]
 const a=zusBoardCurb[i-1],b=zusBoardCurb[i]
 return [x,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])+.62]
}
export const squareParkingStep=2.85
export const squareParkingAngle=Math.atan2(squareParkingRow[1][1]-squareParkingRow[0][1],squareParkingRow[1][0]-squareParkingRow[0][0])
// Stall axes lean towards the main road, as in the orthophoto. Keep the
// existing island and space for the one-way bus access south of the row.
export const squareBaySkew=.42
export const squareParkingBays=Array.from({length:6},(_,i)=>[
 squareParkingRow[0][0]+i*squareParkingStep*Math.cos(squareParkingAngle),
 squareParkingRow[0][1]+i*squareParkingStep*Math.sin(squareParkingAngle),
 squareParkingAngle-Math.PI/2+squareBaySkew,
])
export const squareParkingRing=(()=>{
 const [a,b]=squareParkingRow,c=Math.cos(squareParkingAngle),s=Math.sin(squareParkingAngle)
 const p=(q,u,v)=>[q[0]+u*c-v*s,q[1]+u*s+v*c]
 const count=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/squareParkingStep)
 const end=p(a,count*squareParkingStep,0),half=squareParkingStep/2
 const width=2.83,lean=width*Math.tan(squareBaySkew)
 return [p(a,-half+lean,-width),p(end,half+lean,-width),p(end,half-lean,width),p(a,-half-lean,width)]
})()
export const bytexGroundId=-13705
// Parking rows interpreted from the supplied aerial photos (30 July 2024).
// Endpoints are approximate local metres; separate rows preserve driveway gaps.
export const estateParkingRows=[
 // Družstevní, on the estate side of the through road
 [[849.8,271.2],[846.1,253.8]],
 [[839.8,232.0],[836.2,220.0]],
 [[832.1,207.5],[827.8,187.4]],
 [[819.1,159.9],[815.7,147.8]],
 [[811.9,132.1],[809.5,121.5]],
 // Průchodní, on the side of the smaller buildings
 [[765.8,256.2],[764.3,250.6]],
 [[758.6,233.8],[755.9,221.1]],
 [[752.2,209.6],[739.5,209.9]],
 [[750.1,192.9],[738.1,193.5]],
 // Komenského, north of the roadway, interrupted at Průchodní
 [[826.2,292.5],[794,294.9]],
 [[766.6,300.5],[751.8,302]]
]
// User-confirmed daytime parking between Nádražní and the station tracks.
// Approximate rows in the spaces between the mapped service-road axes;
// keep the through lanes and platforms free.
export const stationForecourtRows=[
 [[-236.8,-1151],[-241.5,-1178]],
 [[-244.2,-1185],[-246.8,-1195]],
 // Crosswise bays visible on the east edge of the track apron, Ortofoto ČR.
 [[-244.5,-1141],[-249.65,-1174]],
 // South of the station office. Local daytime use, approximate end of row.
 [[-217.7,-968],[-213.1,-934]]
]
export const stationForecourtId=i=>-170410-i
function stationForecourtZone([a,b],i){
 const len=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len
 const p=(u,v)=>[a[0]+u*dx-v*dy,a[1]+u*dy+v*dx]
 const w=i>=2?2.75:1.45
 const ring=[p(-2.6,-w),p(len+2.6,-w),p(len+2.6,w),p(-2.6,w)]
 return {id:stationForecourtId(i),k:'parking',rings:[ring],b:bounds(ring),stationParking:true,stationForecourt:true,crossRow:i>=2,parallelRow:[a,b]}
}
export const estateParkingId=i=>-170200-i
function estateParkingZone([a,b],i){
 const len=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len
 const p=(u,v)=>[a[0]+u*dx-v*dy,a[1]+u*dy+v*dx]
 const ring=[p(-1.4,-2.6),p(len+1.4,-2.6),p(len+1.4,2.6),p(-1.4,2.6)]
 return {id:estateParkingId(i),k:'parking',rings:[ring],b:bounds(ring),rowParking:true,residentialParking:true,unmarked:i===3||i===4}
}
// Adjust only close, parallel sidewalks. Preserve junctions, bridges,
 // surveyed pavement edges and intervening cycle tracks.
export function alignSidewalks(lines){
 const roads=lines.filter(l=>!l.bridge&&['primary','secondary','tertiary','residential','unclassified','living_street','trunk'].includes(l.k))
 const barriers=lines.filter(l=>['cycleway','rail','wall','row','stream','river'].includes(l.k))
 const counts=new Map()
 for(const l of lines)for(const p of l.pts)counts.set(String(p),(counts.get(String(p))||0)+1)
 const near=(l,d)=>[l.b[0]-d,l.b[1]-d,l.b[2]+d,l.b[3]+d]
 for(const l of lines){
  if(l.k!=='footway'||l.bridge||l.len<8||l.id===1287059506||[437501989,437501988,708041207,1287059507].includes(l.id))continue
  const area=near(l,9),segments=[],paved=[]
  for(const road of roads){
   if(!intersects(road.b,area))continue
   if(road.pavement)paved.push(...road.pavement)
   const paths=road.pavement?road.pavement.map(r=>[...r[0],r[0][0]]):[road.pts]
   for(const path of paths)for(let j=1;j<path.length;j++){
    const [x,y]=path[j-1],[u,v]=path[j],len=Math.hypot(u-x,v-y)
    if(len>.1&&intersects(bounds([path[j-1],path[j]]),area))
     segments.push({x,y,len,dx:(u-x)/len,dy:(v-y)/len,w:road.pavement?0:road.w})
   }
  }
  if(!segments.length)continue
  const guards=barriers.filter(b=>intersects(b.b,area))
  const blocked=(x,y)=>guards.some(b=>b.pts.some(([a,c],i)=>{
   if(!i)return false
   const dx=b.pts[i-1][0]-a,dy=b.pts[i-1][1]-c
   const t=clamp(((x-a)*dx+(y-c)*dy)/(dx*dx+dy*dy||1),0,1)
   return Math.hypot(x-a-dx*t,y-c-dy*t)<2.5+b.w/2
  }))
  const pts=[]
  let changed=false
  for(let i=1;i<l.pts.length;i++){
   const A=l.pts[i-1],B=l.pts[i],len=l.d[i]-l.d[i-1],n=Math.max(1,Math.ceil(len/4))
   const samples=[]
   let moved=false
   for(let j=0;j<n;j++){
    const t=j/n,x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t
    if(!j&&(i===1||counts.get(String(A))>1)){samples.push(A);continue}
    let best=null,dist=Infinity
    for(const e of segments){
     const u=(x-e.x)*e.dx+(y-e.y)*e.dy
     if(u<0||u>e.len)continue
     const v=(y-e.y)*e.dx-(x-e.x)*e.dy,gap=Math.abs(v)-(e.w+l.w)/2
     if(gap>=dist)continue
     dist=gap;best={e,sign:Math.sign(v)}
    }
    if(!best||dist<.32||dist>2.25||Math.abs((B[0]-A[0])*best.e.dx+(B[1]-A[1])*best.e.dy)<.97*len||
     blocked(x,y)||paved.some(r=>pointIn([x,y],r[0]))){samples.push([x,y]);continue}
    const {e,sign}=best
    const shift=Math.min(dist-.18,1.35,(2.25-dist)*2,l.d[i-1]*.3+t*len*.3,(l.len-l.d[i-1]-t*len)*.3)*sign
    samples.push([x+e.dy*shift,y-e.dx*shift]);moved=changed=true
   }
   if(moved)pts.push(...samples)
   else pts.push(A)
  }
  if(changed){
   pts.push(l.pts.at(-1))
   Object.assign(l,distancePath(pts),{b:bounds(pts)})
  }
 }
}
// Approximate local geometry from the supplied December 2026 map reference.
// The endpoints match existing street graph nodes. No general traffic is generated here.
// Follow the facade-side edge of the square and curve into the existing bridge approach.
// Both terminal coordinates are actual shared road nodes; do not move the existing roads.
// The facade-side corridor reaches the existing small-bridge approach. A separate
// transverse access joins road 365 before the river, not at the road bridge.
// Approximate alignment from the supplied Mapy.com reference, in local metres.
const squareRoadStart=[-60.6,-26.2],squareRoadEnd=[40,-13.3]
const squareJunctionX=-46.5
export const squareRoadJunction=[squareJunctionX,squareRoadStart[1]+(squareJunctionX-squareRoadStart[0])/(squareRoadEnd[0]-squareRoadStart[0])*(squareRoadEnd[1]-squareRoadStart[1])]
export const squareAccessPoints=[[44.6,18.3],[40,17.9],[32,17.2],[12,14.7],[-8,12.1],[-28,9.7],[-40,8.2],[-49,7.2],[-53.2,6.6]]
export const squareCrossAccess=[[-49,7.2],[-49.2,3],[-48.5,-5],[-47.5,-15],squareRoadJunction]
export const squareAccessPaths=[squareAccessPoints,squareCrossAccess]
export const squareAccessWidth=4.4
export function squareAccessGap(p){
 return Math.min(...squareAccessPaths.flatMap(path=>path.slice(1).map((b,i)=>{
  const a=path[i],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy),0,1)
  return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
 })))
}
export function cityData(city,sq){
 const zones=city.zones.filter(([id])=>id!==708044390).map(([id,k,r])=>{const rings=r.map(coords);return {id,k,rings,b:bounds(rings[0])}})
 const reservoirLot=zones.find(z=>z.id===reservoirFacility.parkingId)
 if(reservoirLot){reservoirLot.rings=[reservoirParkingRing];reservoirLot.b=bounds(reservoirParkingRing);reservoirLot.rings.push(reservoirWalkway.ring);reservoirLot.unmarked=true;reservoirLot.reviewedBays=reservoirParkingBays}
 zones.push({id:reservoirWestParking.id,k:'parking',rings:[reservoirWestParking.ring],b:bounds(reservoirWestParking.ring),unmarked:true,reviewedBays:reservoirWestParking.bays})
 zones.push({id:reservoirAccess.id,k:'paved',rings:[reservoirAccess.ring],b:bounds(reservoirAccess.ring),noAutoParking:true})
 zones.push({id:reservoirWalkway.id,k:'cleared',rings:[reservoirWalkway.ring,reservoirFacilityPaving],b:bounds(reservoirWalkway.ring),noAutoParking:true})
 zones.push({id:reservoirFacility.pavingId,k:'paved',rings:[reservoirFacilityPaving],b:bounds(reservoirFacilityPaving),noAutoParking:true})
 zones.push({...dopazForecourt,k:'paved',b:bounds(dopazForecourt.rings[0])})
 zones.push({...shellForecourt,k:'paved',noAutoParking:true,b:bounds(shellForecourt.rings[0])})
 for(const {id,ring} of westStreetPaved)zones.push({id,k:'paved',rings:[ring],b:bounds(ring)})
 // Keep existing paved areas, but replace their automatic parking layout with individual rows.
 for(const z of zones){
  if([282549820,708044390].includes(z.id))z.noAutoParking=true
  if(z.id===437497579){z.reviewedBays=noveMestoBays;z.rings=[noveMestoLotRing];z.b=bounds(noveMestoLotRing)}
  if(komBezReplacedLots.has(z.id))z.noAutoParking=true
  if(hasJirExistingBays.has(z.id)){z.reviewedBays=hasJirExistingBays.get(z.id);z.residentialParking=true}
  if(komBezExistingBays.has(z.id))z.reviewedBays=komBezExistingBays.get(z.id)
  if(albinaParkingBays.has(z.id)){z.reviewedBays=albinaParkingBays.get(z.id);z.unmarked=true}
  if(koupalisteUnmarkedLots.has(z.id))z.unmarked=true
  if(z.id===lotexForecourtId){z.k='paved';z.noAutoParking=true}
  if(z.id===pennyReviewedParkingId)z.reviewedBays=pennyReviewedBays
  if(z.id===albertParking.id){z.rings=[albertParking.ring];z.b=bounds(z.rings[0]);z.reviewedBays=albertParking.bays}
  if(westParking.has(z.id)){const o=westParking.get(z.id);z.rings=[o.ring];z.b=bounds(o.ring);z.reviewedBays=o.bays}
  if(z.id===northSquareParking.id){z.rings=[northSquareParking.ring];z.b=bounds(z.rings[0]);z.reviewedBays=northSquareParking.bays}
  if(z.id===bakeryParking.id){z.rings=[bakeryParking.ring];z.b=bounds(z.rings[0]);z.reviewedBays=bakeryParking.bays}
 }
 for(const {id,k,ring} of [...iceYardSurfaces,...viaductYardSurfaces,...naPozaruSurfaces,...naKopeckuSurfaces,...purkynovaYardSurfaces,...trebetinskaWestYards,...trebetinskaSchoolYards])zones.push({id,k,rings:[ring],b:bounds(ring)})
 for(const {id,k,ring} of [...ctvrtkySurfaces,...reviewSurfaces])zones.push({id,k,rings:[ring],b:bounds(ring),unmarked:k==='parking',noAutoParking:true})
 for(const {id,ring,bays} of [...albinaObservedParking,...komBezParking,...hasJirParking,...manNerParking,...capParking,...albertWestParking,...zbonekParking,...martHajParking,...udolParking,...lhoParking,...straniParking])zones.push({id,k:'parking',rings:[ring],b:bounds(ring),reviewedBays:bays,unmarked:true,residentialParking:true})
 zones.push({id:karlovParking.id,k:'parking',rings:[karlovParking.ring],b:bounds(karlovParking.ring),reviewedBays:karlovParking.bays})
 zones.push({id:square1065Parking.id,k:'parking',rings:[square1065Parking.ring],b:bounds(square1065Parking.ring),reviewedBays:square1065Parking.bays})
 zones.push({id:square216Courtyard.id,k:'parking',rings:[square216Courtyard.ring],b:bounds(square216Courtyard.ring),reviewedBays:square216Courtyard.bays})
 zones.push({id:crossFrontParking.id,k:'parking',rings:[crossFrontParking.ring],b:bounds(crossFrontParking.ring),parallelRow:crossFrontParking.row})
 zones.push(...estateParkingRows.map(estateParkingZone),...stationForecourtRows.map(stationForecourtZone))
 // Reuse the former footprints as clickable cleared ground; keep ELIM and the street-side businesses.
 for(const [id,, ,r] of city.buildings)if(removedBytexIds.includes(id)){
  const rings=r.map(coords);zones.push({id:bytexGroundId,k:'cleared',rings,b:bounds(rings[0])})
 }
 // Small parking lot between no. 8 and the next building to the south; set back from the road.
 const parking=nadrazniLot.ring
 zones.push({id:nadrazniParkingId,k:'parking',rings:[parking],b:bounds(parking),unmarked:true,reviewedBays:nadrazniLot.bays})
 zones.push({id:squareParkingId,k:'parking',rings:[squareParkingRing],b:bounds(squareParkingRing),reviewedBays:squareParkingBays})
 for(const lot of [...schoolParking,tyrsovaParking])zones.push({id:lot.id,k:'parking',rings:[lot.ring],b:bounds(lot.ring),reviewedBays:lot.bays})
 // Omit the single riverside outbuilding by request, without modifying OSM.
 const buildings=city.buildings.filter(([id])=>!removedBytexIds.includes(id)&&id!==113989770&&id!==640382241).map(([id,k,l,r,roof])=>{
  let rings=r.map(coords)
  if(id===iceHouseId){const plan=iceHousePlan(rings[0]);rings[0]=plan.ring;roof=plan.roof}
  if(id===pivniceId){const plan=pivnicePlan(rings[0]);rings[0]=plan.ring;roof=plan.roof}
  if(id===karlovCornerId){
   rings=rings.map(ring=>ring.map(karlovStreetEdge))
   roof=karlovRoofClearance(roof)
  }
  if(id===stationRiversideShed){
   // The small roof is behind the railing and below street grade, not
   // a house sitting on the sidewalk. Keep its narrow bank-side footprint.
   rings=rings.map(ring=>ring.map(([x,y])=>[x+1.12,y]))
   k='shed';l=1;roof=[]
  }
  // ZŠ Komenského: the mapped outer ring ends with a 0.5 m-wide,
  // nearly retraced spur. Trim only this verified source geometry artifact.
  if(id===55935891){
   const ring=rings[0],first=ring[0],last=ring.at(-1),prev=ring.at(-2)
   if(first[0]===622.2&&first[1]===311&&last[0]===622.7&&last[1]===310.9&&prev[0]===622.1&&prev[1]===306.5){
    const next=ring[1],t=(prev[1]-first[1])/(next[1]-first[1])
    rings[0]=[[first[0]+t*(next[0]-first[0]),prev[1]],...ring.slice(1,-2)]
    roof=[]
   }
  }
  // Nádražní 167/6: trim the erroneous street-side footprint to the
  // eastern side of the road, with a larger sidewalk clearance.
  if(id===113988580){
   const side=sixStreetOffset
   rings=rings.map(ring=>ring.flatMap((p,i)=>{
    const q=ring[(i+1)%ring.length],a=side(p),b=side(q),out=[]
    if(a>=0)out.push(p)
    if((a<0)!==(b<0)){const t=a/(a-b);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}
    return out
   })).filter(ring=>ring.length>=3)
   roof=[]
  }
  const b=bounds(rings[0]),x=(b[0]+b[2])/2,y=(b[1]+b[3])/2
  return {id,k,l,rings,roof,b,x,y}
 }).flatMap(b=>{
  const volumes=nadrazniVolumes(b.id,b.rings[0])
  if(!volumes)return [b]
  return volumes.map(([id,ring])=>{
   const bb=bounds(ring),x=(bb[0]+bb[2])/2,y=(bb[1]+bb[3])/2
   const score=ring.map((p,j)=>{
    const q=ring[(j+1)%ring.length]
    return (p[0]+q[0])/2+10*Math.abs(p[0]-q[0])/Math.max(1,Math.abs(p[1]-q[1]))
   })
   const streetFace=score.indexOf(Math.min(...score))
   return {...b,id,x,y,b:bb,rings:[ring],roof:[],streetFace}
  })
 })
 for(const {id,ring,ridge} of [...nadrazniInfill,...naPozaruInfill,...naKopeckuInfill,...purkynovaYardInfill,...trebetinskaWestInfill,...trebetinskaSchoolInfill,...ctvrtkySheds,...reviewSheds]){
  const b=bounds(ring),x=(b[0]+b[2])/2,y=(b[1]+b[3])/2
  buildings.push({id,k:'shed',l:1,rings:[ring],roof:nadrazniInfillRoof(ring,ridge),b,x,y})
 }
 for(const {id,ring} of reviewHouses){
  const b=bounds(ring),x=(b[0]+b[2])/2,y=(b[1]+b[3])/2
  buildings.push({id,k:'house',l:1,rings:[ring],roof:id===babNewHouse?babNewRoof(ring):id===jasNewHouse.id?jasNewRoof(ring):id===-174395||id===novNew.id?lhoNewHouseRoof(ring):[],b,x,y})
 }
 const fac=reservoirFacility
 buildings.push({id:fac.id,k:'service',l:1,rings:[reservoirFacilityRing],roof:reservoirFacilityRoof(),b:bounds(reservoirFacilityRing),x:fac.p[0],y:fac.p[1]})
 const ice=city.buildings.find(([id])=>id===iceHouseId)
 if(ice){
  const ring=iceHousePlan(coords(ice[3][0])).annex
  const b=bounds(ring),x=(b[0]+b[2])/2,y=(b[1]+b[3])/2
  buildings.push({id:iceYardAnnexId,k:'shed',l:1,rings:[ring],roof:iceYardRoof(ring),b,x,y})
 }
 for(const [items,k] of [[parcelLockers,'parcel-locker'],[albertMetalGarages,'garage']])for(const o of items){
  const ring=o.ring,b=bounds(ring),x=(b[0]+b[2])/2,y=(b[1]+b[3])/2
  buildings.push({id:o.id,k,l:1,rings:[ring],roof:[],b,x,y})
 }
 for(const o of refuseShelters){
  const ring=refuseShelterRing(o),b=bounds(ring)
  buildings.push({id:o.id,k:'shelter',l:1,rings:[ring],roof:[],b,x:o.p[0],y:o.p[1],localShelter:true})
 }
 const sharedWalk=city.lines.find(l=>l[0]===1287059506&&l[1]==='footway')
 const sharedPts=sharedWalk?coords(sharedWalk[4]):null
 const lines=city.lines.map(([id,k,name,bridge,a],index)=>{
  let pts=coords(a)
  if(id===708041743)pts=noveMestoLoop.map(p=>[...p])
  if(id===devatehoKvetnaBankWalk.id&&k==='footway')pts=devatehoKvetnaBankWalk.pts.map(p=>[...p])
  // These two rear paths were hidden by building shadows in the ortho.
  // Street View shows them north of the north-facing entrances, not through the footprint.
  if(id===437501989)pts=komNorthWalk.map(p=>[...p])
  if(id===437501988)pts=komWestNorthWalk.map(p=>[...p])
  if(id===708041207)pts=komSouthWalk.map(p=>[...p])
  if(id===1287059507)pts=[[565.6,367.1],[575,367.0],[618,361.4],[637,359.4],[667,355.4],[681,354.6],[695,352.7],[702.4,351.0]]
  if(id===708044385)pts=[[806.5,210.8],[808,222.0],[775.5,227.1],[768.3,227.9],[763.2,229.9]]
  if(id===708044387)pts=[[816.7,243],[818.2,254.7],[785,262.1],[780.2,262.7],[774.4,263.4]]
  if(id===1168439646)pts=[...pts.slice(0,2),delikasExitTurn]
  // Insert a graph node without changing the existing main-road alignment.
  if(id===69728072&&pts[0]?.[0]===-60.6&&pts[1]?.[0]===40)pts.splice(1,0,squareRoadJunction)
  let detail=city.details?.[id]
  if(hasJirPavedRoads.has(id)||straniPavedRoads.has(id)){detail=[...(detail??[null,null,null,null,0])];detail[1]='paving_stones'}
  // Úvoz: bow the track around the west face of house 260571503.
  if(id===871719196&&k==='track')pts.splice(2,0,[3052.1,-918],[3052.8,-892])
  // Completed cycleway west from Průchodní to J. Haška, on the south side of Komenského.
  // Local report, December 2026; alignment estimated from the existing endpoint and street geometry.
  if(id===1450109699&&k==='cycleway'&&Math.hypot(pts.at(-1)[0]-789.9,pts.at(-1)[1]-314.8)<.2){
   // Reuse the mapped sidewalk alignment as a single shared path, not a second parallel path.
   pts.push([751,319.8],[705,326],[689.6,328],...(sharedPts?[sharedPts[1],sharedPts[0]]:[[656.5,332],[608,338.1],[554.7,344.5]]))
  }
  // Retain the perpendicular footpath to the housing estate; its longitudinal part is now the shared cycleway.
  if(id===1287059506&&sharedPts)pts=pts.slice(1)
  return {id,k,name,bridge,detail,walkPavers:id===1168442912||id===1325496505||id===1325496506||komBezPavers.has(id)||hasJirPavers.has(id)||manNerPavers.has(id)||bartovaPavedWalk.has(id),main:city.mainRails?.includes(id),pavement:city.pavement?.[index]?.map(poly=>poly.map(coords)),w:smrNorthWidths.has(id)?smrNorthWidths.get(id):smrSouthWidths.has(id)?smrSouthWidths.get(id):babWidths.has(id)?babWidths.get(id):podWidths.has(id)?podWidths.get(id):kladEastWidths.has(id)?kladEastWidths.get(id):kladWidths.has(id)?kladWidths.get(id):kochWidths.has(id)?kochWidths.get(id):novChWidths.has(id)?novChWidths.get(id):jasWidths.has(id)?jasWidths.get(id):zabWidths.has(id)?zabWidths.get(id):lhoWidths.has(id)?lhoWidths.get(id):mezWidths.has(id)?mezWidths.get(id):borSlatWidths.has(id)?borSlatWidths.get(id):kroupVysluniWidths.has(id)?kroupVysluniWidths.get(id):zastChalZahrWidths.has(id)?zastChalZahrWidths.get(id):zbonekRoadWidths.has(id)?zbonekRoadWidths.get(id):capRoadWidths.has(id)?capRoadWidths.get(id):manNerRoadWidths.has(id)?manNerRoadWidths.get(id):[708044385,708044387].includes(id)?1.65:[282549776,282549779,708044383,708044386,708044388].includes(id)?3.1:id===282549730?3.3:detail?.[0]==='3'?9.6:detail?.[0]==='1'?3.9:k==='river'&&name==='Křetínka'?6.5:widths[k]||3,b:bounds(pts),...distancePath(pts)}
 })
 // Actual entrance retains the existing graph; access is continuous asphalt.
 const reservoirDrive=lines.find(l=>l.id===967391160)
 if(reservoirDrive)reservoirDrive.w=4.8
 // The internal gravel aisle remains apart from the new facility and its porch.
 const reservoirInner=lines.find(l=>l.id===1041457600)
 if(reservoirInner){
  const pts=reservoirInner.pts.flatMap(([x,y])=>x===-2641.4?[[-2649,-996.2],[-2644,-997.0],[-2639,-996.7]]:x===-2629.8?[[-2633.3,-995.8],[-2627.4,-995.4]]:x===-2618.2?[[-2618.2,-995.1],[-2610,-995.8]]:[[x,y]])
  Object.assign(reservoirInner,distancePath(pts),{b:bounds(pts),w:3.8})
 }
 // The one-way exit is a branch, not the end of the service aisle.
 const delikas=lines.find(l=>l.id===1168439646)
 if(delikas){
  delikas.pavement=[[delikasApron]]
  for(const [id,pts,oneway] of [[delikasExitId,[delikasExitTurn,[-124.3,-43.13],[-122.43,-40.61],delikasExitJunction],1],[delikasWestAisleId,delikasWestAisle,0]]){
   lines.push({id,k:'service',name:'',bridge:0,detail:[null,'paving_stones',null,null,oneway],w:delikas.w,b:bounds(pts),...distancePath(pts)})
  }
 }
 // The original yard axis cuts through a barn. Route between the corners
 // of the two barns and use the full service width on the corrected axis.
 const farm=lines.find(l=>l.id===1049820432)
 if(farm){
  const pts=[...farm.pts.slice(0,2),[1137.1,-1925.3],[1154.6,-1911.6],[1169,-1903.55],[1187,-1894.8],farm.pts.at(-1)]
  Object.assign(farm,distancePath(pts),{b:bounds(pts),pavement:undefined})
 }
 // The baked pavement was cut against the *old* footprint of Nádražní 167/6.
 // Rejoin the two east kerbs at their true offset intersection, preserving the
 // west kerb, the next frontage and the centreline used by vehicles.
 const street=lines.find(l=>l.id===283082965)
 const edge=street?.pavement?.[0]?.[0]
 if(edge){
  // The old clipped road polygon retained an indentation at the Karlov corner.
  // Join the two unchanged east-curb points on either side of that cut.
  const karlovCut=edge.findIndex(([X,Y])=>Math.abs(X+192.915)<.001&&Math.abs(Y+108.4643)<.001)
  if(karlovCut>0&&Math.abs(edge[karlovCut+4]?.[0]+191.8573)<.001)
   edge.splice(karlovCut,4)
  const [a,b,c]=street.pts.slice(-3)
  const normal=([x,y],[u,v])=>{const d=Math.hypot(u-x,v-y);return [(v-y)/d,(x-u)/d]}
  const [x,y]=normal(a,b),[u,v]=normal(b,c),r=street.w/2/(1+x*u+y*v)
  const start=edge.findIndex(([X,Y])=>X>-178&&X<-168&&Y>-190&&Y<-186)
  if(start>=0){
   let end=start
   while(end<edge.length&&inside(edge[end],[-178,-215,-168,-186]))end++
   edge.splice(start,end-start,[b[0]+(x+u)*r,b[1]+(y+v)*r])
  }
 }
 // Keep both lanes paved until their centre lines are four metres apart.
 const trunk=lines.find(l=>l.id===1370663842)
 if(trunk){
  const [x,y]=prazskaFork,t=forkRun/Math.hypot(16.1,38.4)
  const pts=[[x+16.1*t,y+38.4*t],...trunk.pts]
  Object.assign(trunk,distancePath(pts),{b:bounds(pts)})
 }
 // Pražská: taper the extra lane over the approach to PENNY.
 const approach=lines.find(l=>l.id===299638891)
 if(approach&&!approach.pavement&&approach.len>30){
  const edge=side=>[0,approach.d[1],approach.len-26,approach.len-18,approach.len-8,approach.len].map(d=>{
   const [x,y,dx,dy]=along(approach,d),t=clamp((approach.len-d)/26,0,1)
   const r=side*(4+.8*t*t*(3-2*t))
   return [x-dy*r,y+dx*r]
  })
  approach.pavement=[[[...edge(1),...edge(-1).reverse()]]]
 }
 // Pražská near the fire station: fill the paved merge between the two one-way axes.
 // Keep routing axes unchanged; the merge is a surface, not an additional traffic route.
 const forkA=lines.find(l=>l.id===39116457),forkB=lines.find(l=>l.id===1370663848)
 if(forkA&&forkB){
  const ring=[]
  for(let d=0;d<=36;d+=3){
   const [x,y,dx,dy]=along(forkA,forkA.len-d)
   ring.push([x-dy*2.15,y+dx*2.15])
  }
  for(let d=36;d>=0;d-=3){
   const [x,y,dx,dy]=along(forkB,d)
   ring.push([x-dy*2.15,y+dx*2.15])
  }
  const pts=[prazskaFork,[prazskaFork[0]+1,prazskaFork[1]+2]]
  lines.push({id:-1370663842,k:'primary',name:'',bridge:0,w:8,pavement:[[ring]],b:bounds(ring),...distancePath(pts)})
 }
 alignSidewalks(lines)
 {const {id,k,width:w,pts}=centerUnderpass;lines.push({id,k,w,name:"",bridge:0,tunnel:true,b:bounds(pts),...distancePath(pts)})}
 // Connect the southern sidewalk to the single surveyed zebra.
 const chestnutAccess=lines.find(l=>l.id===437501996)
 if(chestnutAccess){const pts=[[693.14,105.3],[694.95,107.8],[692.8,113.1],...chestnutAccess.pts.slice(1)];Object.assign(chestnutAccess,distancePath(pts),{b:bounds(pts)})}
 // Pedestrian link through the grassy corner from Bártova to Albína Krejčího.
 const cornerWalks=[{id:-170300,k:'footway',pts:[[681.7,95.3],[682.3,99.9]]},
  {id:bartovaStairsId,k:'steps',pts:[[682.3,99.9],[684.1,103.6]]},
  {id:-170302,k:'footway',pts:[[684.1,103.6],[687.1,102.5],[691.6,103.2],[693.14,105.3]]}]
 for(const {id,k,pts} of cornerWalks)lines.push({id,k,name:'',bridge:0,w:1.75,b:bounds(pts),...distancePath(pts)})
 // Two parallel bays on the south side of Albína Krejčího, clear of the junction and zebra.
 const curbA=[709.9,92.7],curbB=[752.6,71.7],curbLen=Math.hypot(curbB[0]-curbA[0],curbB[1]-curbA[1])
 const ux=(curbB[0]-curbA[0])/curbLen,uy=(curbB[1]-curbA[1])/curbLen
 const curb=(u,v)=>[curbA[0]+u*ux-v*uy,curbA[1]+u*uy+v*ux]
 const cornerParking=[curb(10,3.8),curb(23,3.8),curb(23,6.6),curb(10,6.6)]
 zones.push({id:-170303,k:'parking',rings:[cornerParking],b:bounds(cornerParking),residentialParking:true})
 // The apron meets the centreline of Nové Město on the segment 107.1–135.8.
 const apron=[[119.25,121.15],[115.7,132],[112,148.2-4.9*8.2/28.7]]
 // One continuous paved surface. The centreline remains for routing only.
 const forecourt=[[109.9,118.6],[128.6,123.7],[126.7,128.0],[125.7,133.5],[126.0,136.2],[128.0,138.2],[130.4,139.1],[132.3,141.0],[107.1,148.2],
  [98.6,147.9],[99.1,146],[100.8,145.5],[101.7,144.5],[105.5,130.9]]
 lines.push({id:-113989789,pavement:[[forecourt]],k:'service',name:'',bridge:0,w:6,b:bounds(apron),...distancePath(apron)})
 // East access from the street to the rear drill yard.
 const yard=[[143.1,136.8],[144.1,131.4],[147.8,117],[148.3,112],[146.2,108.2],[141,105.6],[132.7,103.4]]
 lines.push({id:-113989790,k:'service',name:'',bridge:0,w:3.7,b:bounds(yard),...distancePath(yard)})
 const walk=[[126.8,127.6],[126.2,130.3],[126.4,134.3],[128.2,136.2],[137.8,134.5],[143.1,136.8]]
 lines.push({id:-113989791,k:'footway',name:'',bridge:0,w:1.55,b:bounds(walk),...distancePath(walk)})
 const cemetery=zones.find(z=>z.id===47198373)
 if(cemetery){
  const [a,b,c,d,e]=cemetery.rings[0]
  // Verified paths remain pedestrian-only, and preserve the original centerlines.
  for(const l of lines)if(cemeteryPathWidths.has(l.id)){
   l.w=cemeteryPathWidths.get(l.id)
   if(cemeteryPavedPaths.has(l.id))l.walkPavers=true
  }
  const link=cemeterySouthLink
  lines.push({id:link.id,k:'footway',w:link.w,walkPavers:true,bridge:0,name:'',b:bounds(link.pts),...distancePath(link.pts)})
  // Break the perimeter at the mapped paths and the two service entrances.
  const walls=[[[213,-236.1],a,e,d,c,[303.5,-284.34]],[[298.7,-281.7],[263,-262.06]],[[252.7,-256.63],[219.3,-239.38]]]
  walls.forEach((pts,i)=>lines.push({id:-471983730-i,k:'wall',w:.5,bridge:0,name:'',b:bounds(pts),...distancePath(pts)}))
 }
 if(lines.some(l=>l.id===338711226))for(const {id,w,pts} of halasovaWalks)lines.push({id,w,walkPavers:true,k:'footway',name:'',bridge:0,b:bounds(pts),...distancePath(pts)})
 const middleNadrazni=nadrazniMiddleWalks(lines,nadrazniSidewalk.pts[0])
 if(middleNadrazni){const {east,rest}=middleNadrazni;Object.assign(east,distancePath(rest),{b:bounds(rest)})}
 for(const {id,w,pts} of [...stationFootways,nadrazniSidewalk,...(middleNadrazni?.walks||[]),square1065Walk,townRowWalk,northSquareWalk,...tyrsovaWalks])lines.push({id,k:'footway',name:'',bridge:0,w,b:bounds(pts),...distancePath(pts)})
 // The road bridge has joined sidewalks on both sides. The OSM north
 // edge and the separate southern cycle bridge remain independent routes.
 const {id:bridgeWalkId,w:bridgeWalkW,pts:bridgeWalkPts}=squareSouthBridgeWalk
 lines.push({id:bridgeWalkId,k:'footway',name:'',bridge:1,w:bridgeWalkW,b:bounds(bridgeWalkPts),...distancePath(bridgeWalkPts)})
 // Ground-level pedestrian passage under the connecting wing of ZŠ Komenského.
 const passagePts=[[587.5,289.1],[588.7,294.9]]
 lines.push({id:-55935891,k:'footway',name:'',bridge:0,w:1.75,b:bounds(passagePts),...distancePath(passagePts)})
 const square={}
 for(let [k,v] of Object.entries(sq))if(Array.isArray(v))square[k]=k==='beds'?v.map(r=>r.map(geo)):typeof v[0]==='number'?geo(v):v.map(geo)
 // Keep furnishings out of the designated service corridor.
 square.trees=(square.trees||[]).filter(p=>squareAccessGap(p)>squareAccessWidth/2+1.1)
 square.benches=(square.benches||[]).filter(p=>squareAccessGap([p[0]+.9,p[1]+.1])>squareAccessWidth/2+1.3)
 for(const [i,path] of squareAccessPaths.entries())lines.push({id:-180011-i,k:'service',name:'',bridge:0,w:squareAccessWidth,detail:['1','paving_stones'],policeOnly:true,b:bounds(path),...distancePath(path)})
 if(square.xmasTree)square.nativityApprox=[square.xmasTree[0]-10.9,square.xmasTree[1]-.9]
 // The source has a crossing for each direction at the same node.
 const props=(city.props||[]).filter(([k,x,y,angle])=>
  !(k==='shelter'&&Math.hypot(x-367.56,y+4774.38)<.15)&&!(trunk&&k==='crossing'&&Math.hypot(x-prazskaFork[0],y-prazskaFork[1])<.2&&angle>0)&&!(k==='bus_stop'&&x>=-157&&x<-155&&y>-50&&y<-37))
 for(let i=props.length-1;i>=0;i--){const [k,x,y]=props[i];if(k==='bus_stop'&&x>-240&&x<-175&&y>-1200&&y<-1070)props.splice(i,1)}
 props.push(...reservoirBenches)
 for(const [n,x,y] of terminalStands)props.push(['bus_stop',x,y,0,n])
 if(zones.some(z=>z.id===69728111)){
  for(const [n,x,y] of stands)props.push(['bus_stop',...zusStandPosition(n,x,y),0,n])
  const bay=lines.find(l=>l.id===squareParkingRoadId)
  if(bay){
   const pts=[[-191.1,-43.8],[-187,-39],[-184,-36.72],[-136,-18.24],[-131,-18.8],[-123.7,-19.3]]
   // Locally confirmed: one traffic lane, from railway bridge towards Svitava.
   const detail=[...(bay.detail||[])]
   detail[0]='1';detail[4]=1
   Object.assign(bay,distancePath(pts),{detail,w:4.5,b:bounds(pts),pavement:[[[[-191.1,-47],[-180,-40],[-167,-34],[-136,-23],[-129,-24],[-123,-29],[-123.7,-16],...squareBayCurb.slice().reverse(),[-195,-43]]]]})
  }
 }
 return {buildings,zones,lines,square,props,tracks:city.tracks.map(a=>distancePath(coords(a))),trees:coords(city.trees)}
}
export function viewBounds(cam,u,v,w,h,d=45){
 const pts=[]
 for(let i=0;i<5;i++) for(let j=0;j<5;j++)if(!i||!j||i===4||j===4)pts.push(cam.inverse(u+(i/4-.5)*w,v+(j/4-.5)*h))
 const [x,y,X,Y]=bounds(pts)
 return [x-d,y-d,X+d,Y+d]
}
export const intersects=([x,y,X,Y],b)=>x<=b[2]&&X>=b[0]&&y<=b[3]&&Y>=b[1]
export const inside=([x,y],b)=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]
export function pointIn([x,y],ps){
 let a=false
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
  const p=ps[i],q=ps[j]
  if((p[1]>y)!==(q[1]>y)&&x<(q[0]-p[0])*(y-p[1])/(q[1]-p[1])+p[0])a=!a
 }
 return a
}

