// The northern road bridge and its northern sidewalk are one structure.
// OSM keeps their centre lines separate; south sidewalk is locally reviewed.
export const squareRoadBridge={id:69728057,northWalk:708040686,p:[-77.2,-28.4],q:[-60.6,-26.2],half:6.25,road:3.80,kind:'road'}
export const squareFootBridge={id:636800032,p:[-80.9,2.7],q:[-64.7,4.9],half:1.37,kind:'cycle'}
export const squareBridges=[squareRoadBridge,squareFootBridge]
export function squareBridgePoint(bridge,u,side=0){
 const {p,q}=bridge,dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)
 return [p[0]+u*dx-side*dy/l,p[1]+u*dy+side*dx/l]
}
export const squareSouthBridgeWalk={id:-69728057,w:1.75,pts:[
 [-80.05,-23.48],squareBridgePoint(squareRoadBridge,0,5.1),
 squareBridgePoint(squareRoadBridge,1,5.1),[-58.35,-20.71]
]}

// Only the visual surfaces change. The walk network retains its original
// OSM nodes; open ends are squared and tapered flush to the bank pavement.
export const squareApproaches=[
 {bridge:squareRoadBridge.id,side:-1,end:0,line:1561877781},
 {bridge:squareRoadBridge.id,side:-1,end:1,line:719252744},
 {bridge:squareRoadBridge.id,side:1,end:0,line:squareSouthBridgeWalk.id},
 {bridge:squareRoadBridge.id,side:1,end:1,line:squareSouthBridgeWalk.id},
 {bridge:squareFootBridge.id,side:0,end:0,line:784325668},
 {bridge:squareFootBridge.id,side:0,end:1,line:708040691},
]
export const squareUnifiedWalkSurfaces=new Set([
 squareRoadBridge.northWalk,squareFootBridge.id,...squareApproaches.map(f=>f.line)
])
export function bridgeWalkSeam(g,side,end){
 const v=side?(g.road+g.half)/2*side:0
 const w=side?(g.half-g.road)/2:g.half
 return [-1,1].map(s=>squareBridgePoint(g,end,v+s*w))
}

// Light mesh guard on the west bank between the spans. Open the two
// returns into the pedestrian approaches; never cross the entries.
export const squareWestBankRail=[[-78.30,-21.38],[-79.29,-12.1],[-80.25,-3.18],[-80.70,.86]]
export function squareBankRailFootprint(){
 return squareWestBankRail.slice(1).map(([x,y],i)=>{
  const [u,v]=squareWestBankRail[i],dx=x-u,dy=y-v,d=Math.hypot(dx,dy),nx=-dy*.08/d,ny=dx*.08/d
  return [[u+nx,v+ny],[x+nx,y+ny],[x-nx,y-ny],[u-nx,v-ny]]
 })
}

// July 2026 panorama: paired flat-head fixtures by both end blocks.
// At the outer edge, beyond the modelled pedestrian clear width.
export const squareRoadBridgeLamps=[.032,.968].flatMap(u=>[-1,1].map(side=>({u,side,v:side*6.16})))

// Two draped strings of short icicles, one parallel to each pavement.
export function squareBridgeCurtain(side){
 const lamps=squareRoadBridgeLamps.filter(l=>l.side===side)
 const [start,end]=lamps,n=34
 return Array.from({length:n+1},(_,i)=>{
  const t=i/n
  return {u:start.u+(end.u-start.u)*t,v:start.v,h:4.88-2.44*t*(1-t),
   drop:i>0&&i<n?[.25,.48,.34,.68,.44,.30,.55][i%7]:0}
 })
}
