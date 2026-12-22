import {geo,pointIn,bounds,intersects,clamp} from './geo.js'
import {pedestrianClearance,roomFor} from './pedestrian-space.js'
import {furnitureClearance} from './topology.js'
// Existing local corrections take precedence over OSM geometry and orientation.
const manualLots=new Set([985142057,985142071,283440873,37345683,282549820,708044390])
export const protectedParking=z=>z.id<0||manualLots.has(z.id)||z.noAutoParking||!!z.reviewedBays||z.rowParking||z.stationParking
const orient=t=>t?.['parking:orientation']||t?.orientation||t?.parking
export function parkingOrientation(tags){
 const o=orient(tags)
 return ['parallel','perpendicular','diagonal'].includes(o)?o:null
}
export function parkingAxis(ring){
 let best=0,axis=0
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],d=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(d>best){best=d;axis=Math.atan2(b[1]-a[1],b[0]-a[0])}
 }
 return axis
}
export function spaceGeometry(space,zone){
 const t=space.tags||{}
 if(space.ring?.length>=4){
  const ring=space.ring.map(geo),angle=parkingAxis(ring),co=Math.cos(angle),si=Math.sin(angle)
  const uv=ring.map(([x,y])=>[x*co+y*si,-x*si+y*co]),b=bounds(uv),len=b[2]-b[0],wid=b[3]-b[1]
  // Only actual single-car spaces large enough for the rendered car.
  if(len<4.8||len>7.5||wid<2.3||wid>4)return null
  const u=(b[0]+b[2])/2,v=(b[1]+b[3])/2
  const p=[u*co-v*si,u*si+v*co]
  const car=[-2.4,0,2.4].flatMap(a=>[-1.15,0,1.15].map(b=>[p[0]+a*co-b*si,p[1]+a*si+b*co]))
  if(!car.every(q=>pointIn(q,ring)))return null
  return {id:space.id,p,angle,ring}
 }
 if(!space.coord)return null
 const p=geo(space.coord),direction=t.direction
 if(typeof direction==='string'&&/^\d+(?:\.\d+)?$/.test(direction)&&Number(direction)<=360)return {id:space.id,p,angle:Number(direction)*Math.PI/180-Math.PI/2}
 const o=parkingOrientation(t)||zone.osmOrientation
 if(!o)return null
 const angle=parkingAxis(zone.rings[0])+(o==='parallel'?0:o==='diagonal'?Math.PI/4:Math.PI/2)
 return {id:space.id,p,angle}
}
const inside=(p,z)=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(r=>pointIn(p,r))
export function applyStreetObjects(data,source){
 const counts={parking:0,spaces:0,furniture:0,skippedFurniture:0}
 if(!source)return counts
 const lots=data.zones.filter(z=>z.k==='parking'&&!protectedParking(z))
 for(const z of lots){
  const tags=source.parking?.[z.id]
  if(!tags)continue
  z.osmParkingTags=tags;z.osmOrientation=parkingOrientation(tags)
  counts.parking++
 }
 for(const space of source.spaces||[]){
  const p=space.coord?geo(space.coord):space.ring?.length?space.ring.map(geo).reduce((a,b)=>[a[0]+b[0]/space.ring.length,a[1]+b[1]/space.ring.length],[0,0]):null
  if(!p)continue
  const z=lots.find(z=>inside(p,z))
  if(!z)continue
  const shape=spaceGeometry(space,z)
  if(shape){(z.osmSpaces??=[]).push(shape);counts.spaces++}
 }
 // Preserve exact mapped position: reject conflicts rather than move objects.
 const clear=pedestrianClearance(data)
 const staticClear=furnitureClearance(data.lines,data.transport?.crossings||[],data.buildings,data.zones,data.transport?.lamps||[])
 const added=[]
 for(const f of source.furniture||[]){
  const p=geo(f.coord),r=f.k==='bicycle_parking'?.95:f.k==='fire_hydrant'?.35:.40
  if(!['bicycle_parking','fire_hydrant','waste_basket'].includes(f.k))continue
  // Do not turn buried or wall-mounted hydrants into street pillars.
  if(f.k==='fire_hydrant'&&f.tags?.['fire_hydrant:type']!=='pillar'){counts.skippedFurniture++;continue}
  if(!clear.safe(p,r+.2)||clear.inRoad(p)||!staticClear.prop(p,r)||!roomFor(p,r,added)){counts.skippedFurniture++;continue}
  // Keep the existing corrected square props and avoid duplicate nearby models.
  if(data.props.some(([k,x,y])=>k===f.k&&Math.hypot(p[0]-x,p[1]-y)<1.5)){counts.skippedFurniture++;continue}
  const angle=Number(f.tags?.direction)
  data.props.push([f.k,...p,Number.isFinite(angle)?angle*Math.PI/180-Math.PI/2:0,null,f.id])
  added.push({p,r});counts.furniture++
 }
 return counts
}
