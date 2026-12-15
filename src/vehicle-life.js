import {pointIn,random,distancePath,clamp,intersects} from './geo.js'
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
export const stationDepotBays=[[-194.5,-1285.5],[-197.7,-1290.0],[-200.9,-1294.5]]
export function depotBuses(data){
 const angle=2.43,dx=Math.cos(angle),dy=Math.sin(angle)
 return stationDepotBays.map(([x,y],i)=>({x,y,angle,color:i,occupancy:[.15,.42,.71][i],depot:true,stationParking:true,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]])}))
 .filter(b=>!data.buildings.some(o=>[-5,0,5].some(d=>[-1.2,0,1.2].some(v=>inZone([b.x+dx*d-dy*v,b.y+dy*d+dx*v],o)))))
}
export function parkedVehicles(data){
 const all=[]
 for(const z of data.zones.filter(z=>z.k==='parking'&&!z.noAutoParking)){
  if(z.id===985142057){
   // Aerial reference: heavy vehicles around the perimeter, open manoeuvring yard.
   const slots=[[-124,-1593,.74,'semi'],[-118,-1599,.74,'semi'],[-143,-1570,.86,'semi'],[-139,-1575,.86,'semi'],[-91,-1580,2.77,'semi'],[-88,-1575,2.77,'semi'],[-131,-1526,-.46,'semi'],[-128,-1519,-.46,'semi'],[-124,-1512,-.46,'semi'],[-120,-1505,-.46,'semi'],[-88,-1499,-1.98,'bus'],[-100,-1557,1.18,'car'],[-95,-1559,1.18,'car'],[-85,-1531,1.18,'car'],[-80,-1518,1.18,'car']]
   const r=random(z.id)
   for(const [x,y,angle,kind] of slots){
    const dx=Math.cos(angle),dy=Math.sin(angle),L=kind==='semi'?8.1:kind==='bus'?5.2:2.4,W=kind==='car'?1.1:1.3
    const footprint=[-L,0,L].flatMap(u=>[-W,0,W].map(v=>[x+dx*u-dy*v,y+dy*u+dx*v]))
    if(!footprint.every(p=>inZone(p,z)))continue
    if(data.lines.some(l=>['primary','service'].includes(l.k)&&intersects(l.b,[x-L-5,y-L-5,x+L+5,y+L+5])&&footprint.some(p=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<(l.w||3)/2+.4))))continue
    if(all.some(v=>Math.hypot(v.x-x,v.y-y)<(kind==='car'?3:4)))continue
    all.push({x,y,angle,color:kind==='semi'?4:Math.floor(r()*600),occupancy:r(),lot:z.id,heavy:kind==='semi',depot:kind==='bus',truckYard:true,path:distancePath([[x-dx*10,y-dy*10],[x+dx*10,y+dy*10]]),at:10})
   }
   continue
  }
  const ring=z.rings[0],b=z.b
  if(b[2]-b[0]<2||b[3]-b[1]<2)continue
  const nearby=data.lines.filter(l=>intersects([b[0]-8,b[1]-8,b[2]+8,b[3]+8],l.b)&&['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','footway','path','pedestrian','cycleway','rail'].includes(l.k))
  const buildings=data.buildings.filter(l=>intersects([b[0]-4,b[1]-4,b[2]+4,b[3]+4],l.b))
  let best=0,axis=0
  for(let i=0;i<ring.length;i++){const a=ring[i],q=ring[(i+1)%ring.length],d=Math.hypot(q[0]-a[0],q[1]-a[1]);if(d>best){best=d;axis=Math.atan2(q[1]-a[1],q[0]-a[0])}}
  const co=Math.cos(axis),si=Math.sin(axis),uv=ring.map(([x,y])=>[x*co+y*si,-x*si+y*co])
  const lo=Math.min(...uv.map(p=>p[0])),hi=Math.max(...uv.map(p=>p[0])),bot=Math.min(...uv.map(p=>p[1])),top=Math.max(...uv.map(p=>p[1]))
  const r=random(z.id),slots=[]
  const addWorld=(x,y,a)=>{
   const footprint=parkingFootprint(x,y,a)
   if(z.id===37345683&&footprint.some(([u,v])=>u<-140&&v>-52))return
   if(!footprint.every(p=>inZone(p,z)))return
   if(footprint.some(p=>blocksMonasteryGate(p)||buildings.some(b=>wallClearance(p,b))))return
   if(buildings.some(b=>b.rings[0].some(p=>{const dx=p[0]-x,dy=p[1]-y;return Math.abs(dx*Math.cos(a)+dy*Math.sin(a))<3.1&&Math.abs(-dx*Math.sin(a)+dy*Math.cos(a))<1.85})))return
   if(nearby.some(l=>footprint.some(p=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<l.w/2+.25))))return
   if(all.some(v=>Math.hypot(v.x-x,v.y-y)<2.65))return
   const color=Math.floor(r()*600),occupancy=r(),angle=a+(r()<.5?Math.PI:0),dx=Math.cos(angle),dy=Math.sin(angle)
   const car={x,y,angle,color,occupancy,lot:z.id,residentialParking:z.residentialParking,stationParking:z.id===985142071||z.stationParking,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]])}
   slots.push(car);all.push(car)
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
 return all.concat(depotBuses(data))
}
export function parkingOccupancy(car,hour){
 const residential=car.residentialParking||[282549822,283442019,283442021,437497916,437497917,437497918,437502662,593857442,593857443,593857444,593857445,593857446,708044380,708044384,708044390,708046176,1287059497,1287059498,1287059500,1287059501,1287059502,1330868172].includes(car.lot)
 const pool=[47157571,69728059,69728098].includes(car.lot),day=hour>=7&&hour<19
 const evening=hour>=18||hour<7
 if(car.truckYard)return car.occupancy<(car.heavy||car.depot?(evening?.95:.82):.35)
 if(car.lot===283440873)return car.occupancy<(day?.36:.09)
 if(car.depot)return car.occupancy<(evening?.98:.56)
 if(car.stationParking||car.lot===985142071)return car.occupancy<(hour>=6&&hour<18?.96:.30)
 return car.occupancy<(pool?.16:residential?(evening?.98:.56):day?.67:.30)
}
export function emergencyTrips(day,hour,routeIds){
 if(!routeIds.length)return []
 const r=random((day*24+hour)*97813+7531),types=['police','ambulance','fire']
 return Array.from({length:3},(_,j)=>{
  const kind=types[Math.floor(r()*types.length)]
  return {id:routeIds[Math.floor(r()*routeIds.length)],minute:j*20+3+r()*13,kind,active:r()<.38,speed:kind==='fire'?11:13}
 })
}
export function vehicleLampEnds({train=false,engine=false,tail=false,parked=false}={}){
 return {front:!parked&&(!train||engine),rear:!parked&&(!train||tail)}
}

// The outward end normal must point towards the camera. The projected
// lateral edge changes sign when the map rotates; edge-on faces are hidden.
export function vehicleEndVisible(end,projectedEdge){return end*projectedEdge<-.05}
