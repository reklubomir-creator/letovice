// Confirmed parking layout facing the north row and across the road at
// the triangle. Coordinates are schematic, from ČÚZK, not stall counts.
const across=-1.392
export const westTriangle={
 id:1168440503,
 ring:[[-114.36,-26.91],[-117.88,-22.53],[-120.15,-13.50],[-118.55,-10.65],[-96.3,-7.12],[-91.96,-11.01],[-89.30,-24.60],[-94.58,-27.10],[-107.45,-28.05]],
 rows:[
  [[-106.15,-25.07],[-103.35,-24.79],[-100.55,-24.35],[-97.76,-23.96],[-95.01,-23.53],[-92.25,-23.00]],
  [[-113.40,-14.82],[-106.10,-13.90],[-103.32,-13.42],[-100.57,-12.89],[-97.80,-12.38],[-95.07,-11.89]]
 ].map(row=>row.map(([x,y])=>[x,y,across]))
}
westTriangle.bays=westTriangle.rows.flat()

export const westShopsParking={
 id:37345683,
 ring:[[-139.64,-54.4],[-93,-49.21],[-91.6,-49.06],[-91.02,-47.69],[-87.55,-47.38],[-86.88,-48.51],[-80.59,-47.81],[-81.84,-40.16],[-140.3,-46.70]],
 rows:[
  [[-133.70,-50.5],[-130.93,-50.38],[-128.08,-50.02],[-122.75,-49.47],[-119.96,-49.02],
   [-115.30,-48.47],[-112.43,-47.98],[-108.96,-47.58],[-100.03,-46.7],[-96.92,-46.18],[-92.95,-45.77],[-83.18,-44.62]].map(([x,y])=>[x,y,across])
 ]
}
westShopsParking.bays=westShopsParking.rows.flat()
// Along the old Karlov frontage. These are schematic parallel places, not
// a signed or surveyed parking count. Leave the doorway and sidewalk free.
export const karlovParking={
 id:-69728064,
 ring:[[-198.0,-57.7],[-176.1,-54.4],[-175.1,-51.1],[-198.7,-53.8]],
 bays:[[-194.4,-55.5,.137],[-188.3,-54.7,.137],[-182.3,-53.85,.137]],
}
// Along Nádražní the orthophoto shows a narrow paved strip, not a wall in the
// carriageway. The rear corner alone drifted across the road's east boundary.
export const karlovCornerId=69728064
export function karlovStreetEdge([x,y]){
 if(y < -110 || y > -75.5)return [x,y]
 const grade=29.3/137.7
 const road=-202.2-grade*(y+75.5)
 return [Math.max(x,road+4.70*Math.hypot(1,grade)),y]
}
export function karlovRoofClearance(roof){
 if(!roof.length)return roof
 const [vertices,polys]=roof
 return [vertices.map((v,i)=>i%3?v:Math.round(10*karlovStreetEdge([v/10,vertices[i+1]/10])[0])),polys]
}
export const karlovPlanters=[[-196.8,-51.7],[-192.8,-51.3],[-186.2,-50.6],[-182.5,-50.2],[-178.4,-49.7]]
export const westParking=new Map([westTriangle,westShopsParking].map(o=>[o.id,o]))

// Preserve the established anchor coordinates and garland mounting. Pole
// types here are an approximation of the observed west-bank 2026 streetscape.
export const westLampHead=([x,y],source)=>source==='decoration'&&y< -20&&x>=-180&&x<=-85
 ? (x>=-112&&x< -106?'double':'single') : null

// The 201/33 street block shares a roofline with its neighbours. ČÚZK
// shows an open yard, with only a narrow low roof along its eastern side.
export const iceHouseId=113990252
export const iceYardAnnexId=-20133
export function iceHousePlan(r){
 const rear=[-164.96,-12.89],join=[-170.65,-14.72]
 const ring=[r[9],r[10],r[12],rear,join,r[8]]
 const ridge=[[-167.7,-18.4,4.4],[-177.4,-21.8,4.7]]
 const xyz=[...ring.map(p=>[...p,0]),...ridge].flatMap(p=>p.map(v=>Math.round(v*10)))
 return {ring,roof:[xyz,[[0,1,6,7],[1,2,6],[2,3,6],[3,4,6],[4,5,7,6],[5,0,7]]],
  annex:[rear,[-166.23,-9.2],r[1],[-173.85,14.25],[-177.4,12.95],[-174.55,5.25],[-179.05,3.45],join]}
}

// Georeferenced ČÚZK orthophoto: the paving is mostly in the upper
// courtyard and narrows south before the yard transitions to green space.
export const iceYardSurfaces=[
 {id:-20134,k:'garden',ring:[[-189.8,-2.1],[-185.45,-1.7],[-181.5,4.0],[-177.65,7.85],[-176.95,13.4],[-179,19.65],[-180.35,24.3],[-180.4,29.3],[-181.45,34.8],[-187.05,33.85],[-192.2,31.25],[-196.3,28.25],[-199.7,26.6],[-197.2,21.5],[-194.35,13.15]]},
 {id:-20135,k:'paved',ring:[[-183.65,-19.05],[-171.2,-15.15],[-175.05,4.9],[-177.35,9.3],[-179.75,8.75],[-183.35,6.35],[-184.4,3.4],[-185.05,.75],[-188.75,-1.65],[-187.2,-6.45],[-185.6,-12.1]]}
]
// The terracotta roof is low, not a second storey. Main and narrow
// southern return are separate shallow pitches over the existing footprint.
export function iceYardRoof(r){
 const mid=(i,j,z)=>[(r[i][0]+r[j][0])/2,(r[i][1]+r[j][1])/2,z]
 return [[...r.map(p=>[...p,0]),mid(0,7,1.14),mid(2,5,1.07),mid(2,5,.53),mid(3,4,.53)]
   .flatMap(p=>p.map(v=>Math.round(v*10))),
  [[7,0,8],[0,1,2,9,8],[2,5,9],[5,6,7,8,9],[2,3,11,10],[3,4,11],[4,5,10,11],[5,2,10]]]
}
export const iceYardTrees=[
 [-187.05,2.25,2.7,false],
 [-189.65,10.55,5.9,false],
 [-192.5,16.3,3.4,false],
 [-184.55,31.75,4.0,false],
 [-188.7,6.65,4.1,false],[-193.55,21.5,4.0,false],[-182.55,17.4,5.4,false],
 [-191.1,28.5,6.35,false],[-187.2,24.5,5.25,false]
]

export const westSquareHouses=new Map([
 [113988735,{address:'158/30',front:4,side:3,sideDoors:[.81],H:8.45,levels:2,wall:'#e5d9d4',roof:'#a25c4c',scale:.78,doors:[.24,.865],style:'food'}],
 [113989470,{address:'159/32',front:1,H:6.42,levels:2,wall:'#d9c7c5',roof:'#9c604e',scale:.70,doors:[.15,.52],style:'small-market'}],
 [113990046,{address:'160/34',front:2,H:6.74,levels:2,wall:'#dfbd8d',roof:'#6b6761',scale:.71,doors:[.30],style:'produce'}],
 [113989438,{address:'161/36',front:5,H:7.89,levels:2,wall:'#dbc5a3',roof:'#52665e',scale:.71,doors:[.24],style:'ornate'}],
 [113989542,{address:'162/38',front:3,H:6.91,levels:2,wall:'#bacabf',roof:'#a86551',scale:.70,doors:[.26,.78],style:'clinic-west'}],
 [113990326,{address:'163/40',front:5,H:6.35,levels:2,wall:'#d9c18c',roof:'#895746',scale:.66,doors:[.48],style:'delikas'}],
 [113988456,{address:'164/42',front:5,second:6,H:7.49,levels:2,wall:'#c0cec2',roof:'#73584f',scale:.70,doors:[.115],secondDoors:[.39],style:'bednar'}],
 [69728064,{address:'165/44',front:0,side:1,H:10.85,levels:3,wall:'#dfbcae',roof:'#746c66',scale:.62,doors:[.48],style:'karlov'}],
 // South frontage, from the railway towards the school. Existing ZUŠ, PO/MP
 // and library profiles further east are intentionally not overridden.
 [113989593,{address:'199/37',front:0,H:6.25,levels:2,wall:'#ddd9cb',roof:'#674d45',scale:.73,doors:[.76],style:'viaduct-white'}],
 [113990114,{address:'200/35',front:4,H:6.55,levels:2,wall:'#ceb68a',roof:'#785a49',scale:.71,doors:[.68,.18],style:'viaduct-arch'}],
 [iceHouseId,{address:'201/33',front:0,H:7.22,levels:2,wall:'#d7b4a1',roof:'#706d60',scale:.73,doors:[.10,.245,.55,.85],style:'viaduct-ice'}],
 [113989092,{river:true,front:3,side:4,sideDoors:[.53],H:7.20,levels:2,wall:'#e9e3da',roof:'#875b4e',scale:.84,doors:[],style:'river-pub'}],
 [217203657,{address:'704/39',front:6,side:5,H:3.88,levels:1,flat:true,wall:'#b88575',roof:'#776358',doors:[.18,.80],style:'viaduct-flowers'}],
])

// August 2026 panorama: continuous white pickets along the street,
// with returns at both ends and access on the frontage side.
export const delikasFenceFront=[[-150.55,-50.86],[-138.32,-49.83]]
export const westDelikasRail=[
 [[-151.02,-52.48],delikasFenceFront[0]], delikasFenceFront,
 [delikasFenceFront[1],[-138.00,-51.74]],
]
export const delikasPlanter=[-136.6,-44.19]
export const delikasPlanters=[
 [-152.1,-48.5],[-149,-47.37],[-145.9,-46.10],[-142.8,-45.47],[-139.7,-44.80],delikasPlanter
]

// At the sheltered abutment, parallel to the stone retaining wall.
export const viaductBench={p:[-208.9,-45.4],dx:.13,dy:-.992}
export const viaductBenchPoint=(u,v)=>[viaductBench.p[0]+u*viaductBench.dx-v*viaductBench.dy,viaductBench.p[1]+u*viaductBench.dy+v*viaductBench.dx]
export const viaductOneWay=[-202.3,-42.25]
// Continuous south-side walkway through the viaduct. The last two
// points widen into the established sidewalk beside the flowers/bench.
export const viaductWalkCurb=[
 [-237,-66.75],[-231.7,-62.55],[-229.6,-60.65],[-222.9,-56.05],
 [-212.35,-50.75],[-208.85,-48.3],[-205,-43.8],
]
export const viaductPedestrianApron=[
 ...viaductWalkCurb,
 [-212,-44.5],[-215,-47.4],[-223.9,-54.4],[-230.6,-58.95],[-232.9,-60.95],[-238.4,-65.15],
]


// ČÚZK's RÚIAN boundary follows the long wall; the orthophoto and street
// images show the slightly projecting roof and wall of the north wing.
export const pivniceId=113989092
export function pivnicePlan(original){
 const [a,b,c,d]=original
 const ring=[a,b,c,[-72.02,-95.81],[-72.65,-75.8],d]
 const [north,south]=[[(b[0]+ring[3][0])/2,(b[1]+ring[3][1])/2,1.66],[(a[0]+ring[4][0])/2,(a[1]+ring[4][1])/2,1.66]]
 const xyz=[...ring.map(p=>[...p,0]),north,south].flatMap(p=>p.map(v=>v*10))
 return {ring,roof:[xyz,[[0,1,6,7],[1,2,3,6],[3,4,5,7,6],[5,0,7]]]}
}
// Stair footprint and terrace furniture clear of the vehicle aisle.
export const bednarStep={door:[-162.105,-57.0735],dx:.9964,dy:.0843}
export const bednarPoint=(u,v)=>[bednarStep.door[0]+u*bednarStep.dx-v*bednarStep.dy,bednarStep.door[1]+u*bednarStep.dy+v*bednarStep.dx]
export const delikasSeating=[
 {p:[-148.80,-52.97],umbrella:true,canvas:'#bd5543'},
 {p:[-144.52,-52.72],umbrella:true,canvas:'#d49848'},
 {p:[-141.25,-52.85],umbrella:true,canvas:'#bd5543'}
]

// 2026 panorama and ČÚZK: both rows separate the frontage aisle from
// the through lane. Leave the mouth opposite Tyršova and the zebra open.
export const delikasExitJunction=[-120.9,-37.2]
export const delikasExitTurn=[-125.8,-44.85]
export const delikasExitId=-1168439646
export const delikasWestAisleId=-11684396460
export const delikasInteriorRoads=new Set([delikasExitId,delikasWestAisleId])
export const delikasWestAisle=[delikasExitTurn,[-135.4,-46.11],[-143.0,-47.75],[-146.55,-48.35]]
// A single paved apron has no interior road-stroke borders between the
// parking bays, the continuation towards Delikas, and the exit spur.
export const delikasApron=[
 [-148.05,-49.10],[-144.8,-49.96],[-140.10,-50.52],
 ...westShopsParking.ring.slice(0,7),
 [-83.21,-33.95],[-89.32,-34.9],[-106.42,-38.23],[-119.2,-40.61],
 [-119.70,-38.6],delikasExitJunction,[-126.30,-39.90],[-127.35,-43.05],
 [-137,-45.14],[-147.90,-47.10]
]
// Continuous raised sidewalk on the north edge of II/365, alongside the
// dead end by Delikas. End it at the west flank of the one real exit.
const delikasMainY=x=>-43.8+(x+160.2)*6.6/39.3
export const delikasClosedCurb=[-157.5,-128.25].map(x=>[x,delikasMainY(x)-4.00])
export const delikasClosedWalk=[
 ...delikasClosedCurb,
 ...delikasClosedCurb.slice().reverse().map(([x,y])=>[x,y-1.15]),
]
export const delikasBusBay=[
 [-185.7,-43.5],[-181.5,-45.75],[-177,-48.62],[-172.1,-50.2],
 [-165,-49.92],[-157.1,-48.4],[-151.4,-46.45],[-145.4,-44.3],[-140.3,-41.8],[-135.1,-39.81],
 [-143,-40.91],[-153.2,-42.62],[-160.2,-43.8],[-168.8,-44],[-177,-43.75]
]
export const delikasBusBayDash=[
 [-184.2,-45.6],[-177.8,-46.1],[-171.3,-46.15],[-164.5,-46.0],[-157.1,-45.32],
 [-149.7,-44.0],[-143.7,-42.56],[-137.9,-40.92]
]
export const westBalisetRows=[
 [[-118.2,-41.15],[-113.5,-40.27]],
 [[-108.65,-39.38],[-90.55,-35.83]],
]
// East of Tyršova, the same type follows the road-facing edge and
// the rounded west shoulder of the triangular car park near the post office.
const postOfficeBalisetRows=[
 [[-118.12,-17.35],[-117.44,-20.98],[-115.55,-23.86]],
 [[-110.70,-27.10],[-106.67,-28.02],[-101.2,-27.60],[-94.5,-26.60],[-89.75,-25.03],[-88.8,-23.9]],
]
function sampleBalisets(path){
 return path.slice(1).flatMap(([X,Y],i)=>{
  const [x,y]=path[i],n=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/1.14))
  return Array.from({length:n+(i===path.length-2?1:0)},(_,j)=>[x+(X-x)*j/n,y+(Y-y)*j/n])
 })
}
export const postOfficeBalisets=postOfficeBalisetRows.flatMap(sampleBalisets)
export const westBalisets=[...westBalisetRows.flatMap(sampleBalisets),...postOfficeBalisets]

// Narrow signed access from the bridge along the recessed southern wing.
export const pivniceBankRail=[[-75.70,-49.05],[-74.35,-61.00],[-72.57,-75.62]]
export const pivniceWalk=[[-77.14,-48.18],[-75.47,-65.1],[-74.8,-75.8],[-72.57,-75.8],[-74.35,-61],[-75.70,-49.05],[-75.72,-47.50]]
