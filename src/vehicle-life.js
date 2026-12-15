import {pointIn,random,distancePath,clamp,intersects} from './geo.js'
const inZone=(p,z)=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(r=>pointIn(p,r))
const gap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
export function parkingFootprint(x,y,angle){
 const co=Math.cos(angle),si=Math.sin(angle)
 return [[-2.4,-1.15],[-2.4,1.15],[2.4,1.15],[2.4,-1.15],[0,0],[0,1.15],[0,-1.15],[-2.4,0],[2.4,0]].map(([u,v])=>[x+co*u-si*v,y+si*u+co*v])
}
export function parkedVehicles(data){
 const all=[]
 for(const z of data.zones.filter(z=>z.k==='parking'&&!z.noAutoParking)){
  const ring=z.rings[0],b=z.b
  if(b[2]-b[0]<2||b[3]-b[1]<2)continue
  const nearby=data.lines.filter(l=>intersects([b[0]-8,b[1]-8,b[2]+8,b[3]+8],l.b)&&['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','footway','path','pedestrian','cycleway','rail'].includes(l.k))
  const buildings=data.buildings.filter(l=>intersects(b,l.b))
  let best=0,axis=0
  for(let i=0;i<ring.length;i++){const a=ring[i],q=ring[(i+1)%ring.length],d=Math.hypot(q[0]-a[0],q[1]-a[1]);if(d>best){best=d;axis=Math.atan2(q[1]-a[1],q[0]-a[0])}}
  const co=Math.cos(axis),si=Math.sin(axis),uv=ring.map(([x,y])=>[x*co+y*si,-x*si+y*co])
  const lo=Math.min(...uv.map(p=>p[0])),hi=Math.max(...uv.map(p=>p[0])),bot=Math.min(...uv.map(p=>p[1])),top=Math.max(...uv.map(p=>p[1]))
  const r=random(z.id),slots=[]
  const add=(u,v,a)=>{
   const x=u*co-v*si,y=u*si+v*co,footprint=parkingFootprint(x,y,a)
   if(!footprint.every(p=>inZone(p,z)))return
   if(footprint.some(p=>buildings.some(b=>inZone(p,b))))return
   if(nearby.some(l=>footprint.some(p=>l.pts.slice(1).some((q,i)=>gap(p,l.pts[i],q)<l.w/2+.25))))return
   if(all.some(v=>Math.hypot(v.x-x,v.y-y)<2.65))return
   const color=Math.floor(r()*600),occupancy=r(),angle=a+(r()<.5?Math.PI:0),dx=Math.cos(angle),dy=Math.sin(angle)
   const car={x,y,angle,color,occupancy,lot:z.id,residentialParking:z.residentialParking,path:distancePath([[x-dx*5,y-dy*5],[x+dx*5,y+dy*5]])}
   slots.push(car);all.push(car)
  }
  const width=top-bot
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
 return all
}
export function parkingOccupancy(car,hour){
 const residential=car.residentialParking||[282549822,283442019,283442021,437497916,437497917,437497918,437502662,593857442,593857443,593857444,593857445,593857446,708044380,708044384,708044390,708046176,1287059497,1287059498,1287059500,1287059501,1287059502,1330868172].includes(car.lot)
 const pool=[47157571,69728059,69728098].includes(car.lot),day=hour>=7&&hour<19
 return car.occupancy<(pool?.16:residential?(day?.53:.84):day?.67:.30)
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
