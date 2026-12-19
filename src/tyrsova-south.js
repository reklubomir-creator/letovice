import {along,distancePath,intersects,terrainRing} from './geo.js'
import {mix} from './palette.js'

// The July 2026 panoramas show an uninterrupted sidewalk surface over
// most lowered driveways. Two continuous strips meet the school sections;
// at the junction each stays on its own curb, not across the branch.
export const tyrsovaSouthPaving=[
 {w:1.38,side:-1,pts:[
  [-159.55,164.85],[-161.00,170.25],[-163.10,182.39],[-166.0,199.29],[-169.65,211.96],
  [-173.35,231.77],[-176.79,251.83],[-179.71,266.62],[-182.09,280.61],[-183.41,288.0],
  [-185.80,300.0],[-187.3,307.1],[-190.95,315.0],[-199.4,321.05],[-207.14,327.4],
  [-213.45,333.5],[-219.97,342.47],[-228.44,351.71],[-235.59,359.63],[-239.29,363.85],
  [-243.58,367.80],[-249.67,375.46],[-254.96,383.12],[-264.49,394.21],[-271.64,403.71],[-276.93,411.90],[-279.84,417.44]
 ]},
 {w:1.47,side:1,pts:[
  [-150.37,164.85],[-148.73,169.72],[-150.85,180.02],[-152.18,186.09],[-153.76,193.22],
  [-155.88,206.16],[-160.12,232.03],[-162.65,248.0],[-165.35,265.0],[-168.15,281.0],
  [-171.55,298.0],[-174.25,310.5],[-174.45,317.0],[-172.4,324.8],[-169.6,332.7]
 ]}
]
const bounds=[-281,164,-147,420]

// Only the roof colours are overridden: no new shapes, windows or entrances
// are inferred from the aerial view. AFK pavilion is the blue-grey roof on
// the south-east side of the road, not the school or the pitch stand.
export const tyrsovaSouthRoofs=new Map([
 [113989285,'#545359'], // 698/12
 [113989467,'#694d49'], // 1036/34, near the fork
 [113989867,'#625759'] // 250/22; AFK now has a complete surveyed profile
])

export function tyrsovaSouthEdges({w,side,pts}){
 const path=distancePath(pts),n=Math.ceil(path.len/2.5),inner=[],outer=[]
 for(let i=0;i<=n;i++){
  const [x,y,dx,dy]=along(path,path.len*i/n)
  // The paths run south. Left in world coords is the west/northwest verge.
  const NX=-dy*side*w*.5,NY=dx*side*w*.5
  inner.push([x+NX,y+NY]);outer.push([x-NX,y-NY])
 }
 return {inner,outer}
}
const paving=tyrsovaSouthPaving.map(tyrsovaSouthEdges)
export function drawTyrsovaSouth(a){
 const {s,P,point,poly,line}=a
 if(s<.58||!intersects(a.bounds,bounds))return
 const p=([x,y])=>point(x,y)
 for(const {inner,outer} of paving){
  const ring=[...inner,...outer.slice().reverse()]
  poly(terrainRing(ring).map(p),mix(P.pave,P.snow,.48))
  line(terrainRing(inner,false).map(p),mix(P.edge,P.snow,.35),Math.max(.35,.10*s))
  if(s>2.1)line(terrainRing(outer,false).map(p),mix(P.shade,P.snow,.58),.068*s)
 }
}
