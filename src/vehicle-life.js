import {zbonekTruckRest} from './klevetov-review.js'
import {dopazTruckYard} from './prazska-front.js'
import {squareParkingId,pointIn,random,distancePath,clamp,intersects} from './geo.js'
import {roadOverlap} from './road-collision.js'
import {parkingRate,isChristmasEve} from './day-rhythm.js'
import {pennyReviewedParkingId} from './prazska-stred-review.js'
const inZone=(p,z)=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(r=>pointIn(p,r))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
// Include facade clearance and the monastery's through-gate approaches.
const wallClearance=(p,b)=>inZone(p,b)||b.rings.some(r=>r.some((a,i)=>gap(p,a,r[(i+1)%r.length])<.7))
const gateA=[359.172,243.092],gateB=[369,239.35]
const gd=Math.hypot(gateB[0]-gateA[0],gateB[1]-gateA[1])
const gx=(gateB[0]-gateA[0])/gd,gy=(gateB[1]-gateA[1])/gd
const gateFrom=[gateA[0]-gx*9,gateA[1]-gy*9],gateTo=[gateB[0]+gx*9,gateB[1]+gy*9]
export const blocksMonasteryGate=p=>gap(p,gateFrom,gateTo)<3.1
export function parkingFootprint(x,y,angle){
 const co=Math.cos(angle),si=Math.sin(angle)
 return [[-2.4,-1.15],[-2.4,1.15],[2.4,1.15],[2.4,-1.15],[0,0],[0,1.15],[0,-1.15],[-2.4,0],[2.4,0]].map(([u,v])=>[x+co*u-si*v,y+si*u+co*v])
}
// Approximate local metres from the supplied 30 July 2024 aerial photos.
export const stationParkingRows=[[-225.3,-1223,-1187],[-214.8,-1227,-1196],[-209.8,-1230,-1196],[-199.8,-1233,-1201]]
// Ortofoto ČR shows three diagonal buses. Slide along each axis to keep the mapped service lane open.
export const stationDepotBays=[[-197,-1283.4],[-199.8,-1288.2],[-202.6,-1293]]
export function depotBuses(data){
 const angle=2.43,dx=Math.cos(angle),dy=Math.sin(angle)
 return stationDepotBays.map(([x,y],i)=>({x,y,angle,color:i,occupancy:[.15,.42,.71][i],depot:true,stationParking:true,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]])}))
 .filter(b=>!data.buildings.some(o=>[-5,0,5].some(d=>[-1.2,0,1.2].some(v=>inZone([b.x+dx*d-dy*v,b.y+dy*d+dx*v],o)))))
}
const residentialLots=new Set([282549822,283442019,283442021,437497916,437497917,437497918,437502662,593857442,593857443,593857444,593857445,593857446,708044380,708044384,708044390,708046176,1287059497,1287059498,1287059500,1287059501,1287059502,1330868172])
const retailPlaces=[[86.7,-85.4],[34.6,-475.4],[513.7,231.3],[126,-746.9]]
export function parkingKind(car){
 if(car.truckYard)return 'truck'
 if(car.depot)return 'depot'
 if(car.stationParking||car.lot===985142071)return 'station'
 if(car.residentialParking||residentialLots.has(car.lot))return 'residential'
 if([47157571,69728059,69728098].includes(car.lot))return 'pool'
 if(car.lot===283440873)return 'cemetery'
 if(car.category)return car.category
 if(retailPlaces.some(([x,y])=>Math.hypot(car.x-x,car.y-y)<100))return 'retail'
 if(Math.hypot(car.x,car.y)<300)return 'centre'
 return 'general'
}
export function parkingCategory(zone,buildings){
 if(zone.residentialParking||residentialLots.has(zone.id))return 'residential'
 const [x,y,X,Y]=zone.b,cx=(x+X)/2,cy=(y+Y)/2
 if(retailPlaces.some(([u,v])=>Math.hypot(cx-u,cy-v)<100))return 'retail'
 if(Math.hypot(cx,cy)<300)return 'centre'
 const neighbours=buildings.filter(b=>intersects([x-55,y-55,X+55,Y+55],b.b))
 const residential=neighbours.filter(b=>['house','residential','apartments','detached','semidetached_house','terrace','dormitory'].includes(b.k)).length
 const jobs=neighbours.filter(b=>['industrial','commercial','office','school','warehouse','retail'].includes(b.k)).length
 return residential>=2&&residential>jobs?'residential':jobs>0?'work':'general'
}
export function parkedVehicles(data){
 const all=[],furniture=(data.props||[]).filter(([k])=>['waste_basket','fire_hydrant','bicycle_parking'].includes(k))
 for(const z of data.zones.filter(z=>z.k==='parking'&&!z.noAutoParking)){
  if(z.id===dopazTruckYard.id||z.id===zbonekTruckRest.id){
   const slots=z.id===zbonekTruckRest.id?zbonekTruckRest.slots:dopazTruckYard.slots
   const r=random(z.id)
   for(const [x,y,angle,kind] of slots){
    const dx=Math.cos(angle),dy=Math.sin(angle),L=kind==='semi'?8.1:kind==='bus'?5.2:2.4,W=kind==='car'?1.1:1.3
    const footprint=[-L,0,L].flatMap(u=>[-W,0,W].map(v=>[x+dx*u-dy*v,y+dy*u+dx*v]))
    if(!footprint.every(p=>inZone(p,z)))continue
    if(data.lines.some(l=>['primary','service'].includes(l.k)&&intersects(l.b,[x-L-5,y-L-5,x+L+5,y+L+5])&&footprint.some(p=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<(l.w||3)/2+.4))))continue
    if(all.some(v=>Math.hypot(v.x-x,v.y-y)<(kind==='car'?3:4)))continue
    all.push({x,y,angle,color:kind==='semi'&&z.id!==zbonekTruckRest.id?4:Math.floor(r()*600),occupancy:r(),lot:z.id,heavy:kind==='semi',depot:kind==='bus',truckYard:true,path:distancePath([[x-dx*10,y-dy*10],[x+dx*10,y+dy*10]]),at:10})
   }
   continue
  }
  const ring=z.rings[0],b=z.b
  if(b[2]-b[0]<2||b[3]-b[1]<2)continue
  const category=z.stationForecourt?'station':parkingCategory(z,data.buildings)
  const nearby=data.lines.filter(l=>intersects([b[0]-8,b[1]-8,b[2]+8,b[3]+8],l.b)&&['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','footway','path','pedestrian','cycleway','rail','platform','wall','busway','steps','living_street'].includes(l.k))
  const buildings=data.buildings.filter(l=>intersects([b[0]-4,b[1]-4,b[2]+4,b[3]+4],l.b))
  let best=0,axis=0
  for(let i=0;i<ring.length;i++){const a=ring[i],q=ring[(i+1)%ring.length],d=Math.hypot(q[0]-a[0],q[1]-a[1]);if(d>best){best=d;axis=Math.atan2(q[1]-a[1],q[0]-a[0])}}
  const co=Math.cos(axis),si=Math.sin(axis),uv=ring.map(([x,y])=>[x*co+y*si,-x*si+y*co])
  const lo=Math.min(...uv.map(p=>p[0])),hi=Math.max(...uv.map(p=>p[0])),bot=Math.min(...uv.map(p=>p[1])),top=Math.max(...uv.map(p=>p[1]))
  const r=random(z.id),slots=[]
  const addWorld=(x,y,a,mapped=null)=>{
   const footprint=parkingFootprint(x,y,a)
   if(z.id===37345683&&footprint.some(([u,v])=>u<-140&&v>-52))return
   if(!footprint.every(p=>inZone(p,z)))return
   if(footprint.some(p=>blocksMonasteryGate(p)||buildings.some(b=>wallClearance(p,b))))return
   if(buildings.some(b=>b.rings[0].some(p=>{const dx=p[0]-x,dy=p[1]-y;return Math.abs(dx*Math.cos(a)+dy*Math.sin(a))<3.1&&Math.abs(-dx*Math.sin(a)+dy*Math.cos(a))<1.85})))return
   if(nearby.some(l=>footprint.some(p=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<l.w/2+.25))))return
   if(all.some(v=>mapped?Math.hypot(v.x-x,v.y-y)<20&&roadOverlap({x,y,dx:Math.cos(a),dy:Math.sin(a),half:2.4,width:1.15},{x:v.x,y:v.y,dx:Math.cos(v.angle),dy:Math.sin(v.angle),half:v.heavy?8.1:v.depot?5.2:2.4,width:v.heavy||v.depot?1.3:1.15},.12):Math.hypot(v.x-x,v.y-y)<2.65))return
   if(furniture.some(([k,u,v])=>Math.abs((u-x)*Math.cos(a)+(v-y)*Math.sin(a))<3.4&&Math.abs(-(u-x)*Math.sin(a)+(v-y)*Math.cos(a))<2.15))return
   const color=Math.floor(r()*600),occupancy=r(),flip=r()<.5,angle=a+(z.id===squareParkingId||!flip?0:Math.PI),dx=Math.cos(angle),dy=Math.sin(angle)
   const car={x,y,angle,color,occupancy,lot:z.id,category,residentialParking:z.residentialParking,stationParking:z.id===985142071||z.stationParking,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]])}
   if(mapped){car.mappedSpace=mapped.id;car.mappedRing=mapped.ring||null}
   slots.push(car);all.push(car)
  }
  if(z.reviewedBays){
   for(const [x,y,a] of z.reviewedBays)addWorld(x,y,a)
   continue
  }
  if(z.parallelRow){
   const [a,b]=z.parallelRow,len=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len
   for(let d=0;d<=len;d+=z.crossRow?2.85:5.5)addWorld(a[0]+dx*d,a[1]+dy*d,Math.atan2(dy,dx)+(z.crossRow?Math.PI/2:0))
   continue
  }
  const add=(u,v,a)=>addWorld(u*co-v*si,u*si+v*co,a)
  const width=top-bot
  if(z.id===283440873){
   // One row along the wall. Keep the entrances and the turning end open.
   for(let d=7;d<60;d+=2.9){
    if(Math.abs(d-46)<3.3)continue
    addWorld(259.8+.876*d+1.54,-260.3-.482*d+2.8,Math.atan2(.876,.482))
   }
   continue
  }
  if(z.id===985142071){
   for(const [x,from,to] of stationParkingRows)for(let y=from;y<=to;y+=2.65)addWorld(x,y,0)
   continue
  }
  if(z.osmSpaces?.length){
   for(const space of z.osmSpaces)addWorld(...space.p,space.angle,space)
   if(slots.length)continue
  }
  if(z.osmOrientation==='parallel'){
   const rows=width>=9?[bot+1.35,top-1.35]:[(bot+top)/2]
   for(const v of rows)for(let u=lo+2.7;u<=hi-2.7;u+=5.5)add(u,v,axis)
   continue
  }
  if(z.osmOrientation==='diagonal'&&width>=5.6){
   const rows=width>=11?[bot+2.65,top-2.65]:[(bot+top)/2]
   for(const v of rows)for(let u=lo+2.65;u<=hi-2.65;u+=3.8)add(u,v,axis+Math.PI/4)
   if(slots.length)continue
  }
  if(z.osmOrientation==='perpendicular'&&width>=5.2){
   const rows=width>=10.8?[bot+2.65,top-2.65]:[(bot+top)/2]
   for(const v of rows)for(let u=lo+1.4;u<=hi-1.4;u+=2.8)add(u,v,axis+Math.PI/2)
   if(slots.length)continue
  }
  if(z.rowParking){for(let u=lo+1.4;u<=hi-1.35;u+=2.8)add(u,(bot+top)/2,axis+Math.PI/2)}
  else if(width<5.4){for(let u=lo+2.7;u<=hi-2.7;u+=5.5)add(u,(bot+top)/2,axis)}
  else {
   const rows=[bot+2.65]
   if(width>=10.8)rows.push(top-2.65)
   for(let v=bot+15;v<=top-12;v+=13)rows.push(v,v+4.9)
   for(const v of rows)for(let u=lo+1.35;u<=hi-1.35;u+=2.8)add(u,v,axis+Math.PI/2)
  }
  if(!slots.length&&!z.rowParking)add((lo+hi)/2,(bot+top)/2,axis)
 }
 return clearParking(all.concat(depotBuses(data)),data)
}
// Final SAT pass catches corners between the nine samples, including long trucks.
// Manual zones are considered first. Never edit the original parking polygons.
export const bayBody=v=>({x:v.x,y:v.y,dx:Math.cos(v.angle),dy:Math.sin(v.angle),half:v.heavy?8.1:v.depot?5.2:2.13,width:v.heavy||v.depot?1.21:.99})
function intersectsSide(b,p,q,w){
 const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)
 return l>.001&&roadOverlap(b,{x:(p[0]+q[0])/2,y:(p[1]+q[1])/2,dx:dx/l,dy:dy/l,half:l/2,width:w},.10)
}
export function clearParking(cars,data){
 const kept=[],bodies=[]
 const fixed=data.lines.filter(l=>['rail','wall','platform','busway','steps','primary','secondary','tertiary','service','footway','cycleway','residential','unclassified','living_street','pedestrian'].includes(l.k))
 const rank=c=>c.lot<0||c.depot||c.truckYard||c.stationParking?0:c.mappedSpace?1:2
 for(const v of cars.slice().sort((a,b)=>rank(a)-rank(b))){
  const b=bayBody(v),r=b.half+6,box=[v.x-r,v.y-r,v.x+r,v.y+r]
  if(bodies.some(k=>Math.abs(k.x-b.x)<19&&Math.abs(k.y-b.y)<19&&roadOverlap(b,k,.12)))continue
  if(data.buildings.some(o=>intersects(o.b,box)&&(inZone([v.x,v.y],o)||o.rings.some(r=>r.some((p,i)=>intersectsSide(b,p,r[(i+1)%r.length],.05))))))continue
  if(fixed.some(l=>intersects(l.b,box)&&l.pts.some((q,i)=>i>0&&intersectsSide(b,l.pts[i-1],q,(l.w||1)/2))))continue
  kept.push(v);bodies.push(b)
 }
 return kept
}
// Event crowds fill only already validated centre/retail bays; never roads, private residential rows or depot spaces.
export function christmasSoupParking(car,event){
 return event?.key==='stedrodenni-polevka'&&Math.hypot(car.x,car.y)<230&&['centre','retail'].includes(parkingKind(car))
}
export function parkingOccupancy(car,hour,weekend=false,event=null,actual=null){
 const kind=parkingKind(car)
 if(isChristmasEve(actual)){
  // Penny is closed all day; only two of the current 26 validated bays are occupied.
  if(car.lot===pennyReviewedParkingId)return car.occupancy<.10
  // No invented parked vehicles: empty mapped retail spots after the event.
  if(actual.hour>=14&&(kind==='retail'||[437497917,437497918].includes(car.lot)))return false
  if(christmasSoupParking(car,event))return true
  if(actual.hour>=16&&kind==='centre')return car.occupancy<.10
 }
 if(christmasSoupParking(car,event))return true
 const rate=car.truckYard&&!car.heavy&&!car.depot?.35:parkingRate(kind,hour,weekend)
 return car.occupancy<rate
}
export function emergencyTrips(day,hour,routeIds){
 if(!routeIds.length)return []
 const r=random((day*24+hour)*97813+7531),types=['police','ambulance','fire']
 return Array.from({length:3},(_,j)=>{
  const kind=types[Math.floor(r()*types.length)]
  const id=routeIds[Math.floor(r()*routeIds.length)],minute=j*20+3+r()*13,active=r()<.38
  return {id,minute,kind,active,speed:active?(kind==='fire'?17.8:19.5):kind==='fire'?11:13}
 })
}
export function vehicleLampEnds({train=false,engine=false,tail=false,parked=false}={}){
 return {front:!parked&&(!train||engine),rear:!parked&&(!train||tail)}
}

// The outward end normal must point towards the camera. The projected
// lateral edge changes sign when the map rotates; edge-on faces are hidden.
export function vehicleEndVisible(end,projectedEdge){return end*projectedEdge<-.05}
