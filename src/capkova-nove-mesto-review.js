import {mix} from './palette.js'
// Orthophoto ČÚZK, August 2026 street panoramas; measures in local metres.
// Keep street graph and fire station access unchanged. A parked car is not
// evidence of a legal parking place; only model observed arrangements.
const cap=36932433,court=484617581,south=282567271,nov=503949238,lot=708041743,ples=282550063
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
const surface=(id,ring,k='paved',joinRoads)=>({id,k,ring,...(joinRoads?{joinRoads}:{})})
const cx=y=>43.9+(46.8-43.9)*(y-26.1)/(114.7-26.1)
const strip=(a,b,u,v)=>[[cx(a)+u,a],[cx(b)+u,b],[cx(b)+v,b],[cx(a)+v,a]]
const walk=(pts,width)=>({pts,width,style:'paved'})
export const capRoadWidths=new Map([[cap,3.4],[lot,3.3]])
// Roadside asphalt follows the entire eastern curb; never draw coloured
// rectangles just around the currently occupied cars. Preserve the observed
// unmarked longitudinal arrangement, with vacancies and entrance gaps.
export const capAsphaltRing=[[45.4,26.35],[45.8,39],[46.0,46],[48.4,114.4],[52.05,114.4],[51.3,96],[50.7,70],[49.48,55.5],[49.2,46],[49.1,40.5],[49.6,38.85],[49.61,26.35]]
export const capRoadParkingIds=new Set([-1065111,-173381])
export const capParking=[
 {id:-173381,ring:strip(46.1,114.4,1.8,5.25),bays:[48.9,55.0,61.1,67.2,73.3,79.4,85.5,91.6,97.7,103.8,110.0].map(y=>[cx(y)+3.25,y,1.538])},
 // Measured north-side groups from the August 2026 panorama and ortho.
 {id:-173383,ring:[[75.6,129.0],[88.0,133.0],[86.2,139.1],[74.0,135.0]],bays:[[78.4,132.8,1.91],[80.9,133.7,1.91],[83.4,134.6,1.91],[85.8,135.5,1.91]]},
 {id:-173384,ring:[[91.2,135.4],[98.35,135.6],[98.2,141.65],[91.05,141.4]],bays:[[94.05,138.5,1.57],[96.7,138.6,1.57]]},
]
// Three physical banks, not two: two opposing rows in the central island
// and one row beside the state road. Interpolate the actual painted stalls.
const bank=(a,b,n)=>Array.from({length:n},(_,i)=>[a[0]+(b[0]-a[0])*i/(n-1),a[1]+(b[1]-a[1])*i/(n-1),Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2])
export const fireFrontStreetRing=[[70.9,136.0],[74.0,135.0],[86.2,139.1],[88.9,140.3],[91.05,141.4],[98.2,141.65],[101.1,141.1],[103.2,139.1],[106.7,136.2],[106.7,148.2],[96.1,147.8],[66.8,134.8]]
export const fireFrontPavingRing=[[74.4,127.8],[85.2,131.55],[90.4,132.5],[95.0,134.05],[100.0,134.65],[104.2,134.0],[103.0,135.7],[98.35,135.6],[91.2,135.4],[88.0,133.0],[75.6,129.0]]
export const fireFrontGrass=[[98.6,136.0],[102.8,135.9],[102.3,137.6],[100.7,138.4],[98.5,138.4]]
export const noveMestoBanks=[
 bank([116.1,152.6],[93.7,178.5],13),
 bank([122.475,152.03],[91.175,188.73],18),
 bank([138.0,150.5],[83.3,209.7],29),
]
export const noveMestoBays=noveMestoBanks.flat()
export const noveMestoLoop=[[107.1,148.2],[108.4,150.7],[107.5,153.3],[104.2,157.7],[99.7,162.8],[94.6,169.2],[90.3,175.6],[86.2,182.0],[83.3,189.5],[81.3,194.0],[80.75,197.0],[81.8,199.1],[84.0,200.3],[87.0,199.8],[92.3,195.5],[96.1,189.2],[104.8,179.6],[113.5,169.7],[122.2,160.1],[129.0,151.5],[128.7,147.3]]
// Continuous asphalt for the actual aisle; light paver bands and landscaped
// island tips are painted independently. Keep the verge along I/43 green.
export const noveMestoLotRing=[[83.5,196.4],[82.1,201.3],[80.8,207.5],[82.1,212.3],[86.0,211.5],[91.7,206.2],[115.2,187],[132.3,168.2],[141.6,147.5],[136.9,142.9],[101.5,153.1]]
// Actual continuous asphalt envelope at the southern mouth: the mapped
// residential lane and service loop meet a narrowing footway. Paint the
// physical surface once, independently of the three routing centre lines.
export const noveMestoUnifiedRoadIds=new Set([282567270,708041743])
export const noveMestoSouthFootwayId=282567267
export const noveMestoSouthFootwayEnd=[70.38,215.85]
export const noveMestoUnifiedPavement=[
 [92.8,146.5],[98.6,145.5],[107.1,145.6],[118.0,142.2],[132.8,139.2],[140.1,141.9],
 [141.6,147.5],[141.35,149.4],[140.9,151.27],[84.3,212.53],[82.7,212.7],[82.1,212.3],
 [79.7,209.6],[78.4,208.9],[77.2,208.5],[76.2,208.9],[75.3,209.7],[74.0,212.0],[71.4,216.0],[69.5,215.1],
 [72.2,211.3],[74.6,205.6],[77.4,198.8],[79.7,192.0],[81.7,186.5],[83.5,180.8],
 [85.2,173.5],[88.2,163.6],[91.9,152.1]
]
const mark=([x,y,a])=>[[-2.4,-1.23],[2.4,-1.23],[2.4,1.23],[-2.4,1.23]].map(([u,v])=>[x+Math.cos(a)*u-Math.sin(a)*v,y+Math.sin(a)*u+Math.cos(a)*v])
// Omit the terminal slots that would straddle a curb or the loop's turn.
const markedIndices=[...Array.from({length:12},(_,i)=>i),...Array.from({length:13},(_,i)=>13+i),30,...Array.from({length:19},(_,i)=>32+i),57,58]
export const noveMestoMarkings=markedIndices.map(i=>mark(noveMestoBays[i]))
export const capFrontMarkings=capParking.slice(1).flatMap(z=>z.bays.map(mark))
const hull=ps=>{
 const p=ps.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 const half=xs=>{const q=[];for(const x of xs){while(q.length>1&&cross(q.at(-2),q.at(-1),x)<=0)q.pop();q.push(x)}return q.slice(0,-1)}
 return [...half(p),...half(p.reverse())]
}
// One straight curb and uninterrupted paver strip along the highway-facing
// parking bank. The orthophoto shows grass immediately behind the stalls;
// there is no secondary asphalt strip between the parked cars and the I/43.
export const noveMestoOuterPavers=[[137.0,147.67],[140.9,151.27],[84.3,212.53],[80.4,208.93]]
export const noveMestoOuterCurb=[noveMestoOuterPavers[1],noveMestoOuterPavers[2]]
export const noveMestoVerge=[
 ...noveMestoOuterCurb,[89.8,216.0],[100.8,207.3],[113.9,195.1],
 [126.7,181.6],[139.8,164.2],[146.2,153.3],[146.5,148.7]
]
export const noveMestoVergeTrees=[[145.0,151.9,3.8,false],[138.1,163.9,5.0,false],[131.3,172.5,5.0,false],[123.9,181.4,4.7,false],[111.1,194.4,4.6,false],[94.8,208.1,4.1,false]]
export const noveMestoParkingPavers=[
 hull(noveMestoBanks[0].slice(0,12).concat(noveMestoBanks[1].slice(0,17)).flatMap(mark)),
 noveMestoOuterPavers,
]
const roundedRing=r=>r.flatMap((p,i)=>{
 const a=r[(i+r.length-1)%r.length],b=r[(i+1)%r.length],near=(q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),f=Math.min(.38,.85/d);return p.map((v,k)=>v+(q[k]-v)*f)}
 const u=near(a),v=near(b)
 return Array.from({length:6},(_,j)=>{const t=j/5,z=1-t;return p.map((x,k)=>z*z*u[k]+2*z*t*x+t*t*v[k])})
})
// Keep the curb off the actual driving corridor. Preserve its rounded
// outline, pulling only the dimensionally ambiguous edge inward, never the road.
const islandRoads=[
 [noveMestoLoop,1.65],
 [[[66.8,134.8],[96.1,147.8],[107.1,148.2],[135.8,140],[143.1,136.8]],2.6],
 [[[96.1,147.8],[85.4,185.3]],2.6],
]
const segmentGap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
export const islandClearance=p=>Math.min(...islandRoads.flatMap(([r,w])=>r.slice(1).map((q,i)=>segmentGap(p,r[i],q)-w)))
const clearIslandRing=r=>{
 const c=r.reduce(([x,y],p)=>[x+p[0]/r.length,y+p[1]/r.length],[0,0])
 return r.map(p=>{
  if(islandClearance(p)>.25)return p
  let lo=0,hi=1
  for(let i=0;i<14;i++){const t=(lo+hi)/2,q=p.map((v,k)=>v+(c[k]-v)*t);if(islandClearance(q)>.25)hi=t;else lo=t}
  return p.map((v,k)=>v+(c[k]-v)*hi)
 })
}
// Smooth actual curb outlines, no angular disconnected polygons. The
// triangular island has a continuous concrete perimeter and a crossing path.
const frontIsland=[[94.2,165.4],[94.4,159.1],[95.2,154.6],[97.5,152.1],[103.0,150.0],[105.2,151.8],[105.4,153.0],[103.8,155.8],[101.0,159.0],[97.4,163.4],[95.0,165.9]]
export const noveMestoIslandBeds=[
 roundedRing([[114.4,148.7],[115.7,146.8],[124.9,145.9],[127.9,146.8],[128.4,148.7],[127.5,150.9],[125.5,151.9],[123.9,151.4],[121.5,150.1],[118.5,151.0],[116.0,150.9]]).map(([x,y])=>[x,y-.85]),
 roundedRing(frontIsland),
 roundedRing([[91.9,180.7],[93.4,179.1],[92.4,182.4],[88.7,188.4],[85.6,195.2],[84.3,196.9],[83.9,194.4],[85.9,187.3]]).map(([x,y])=>[x-.8,y])
].map(clearIslandRing)
export const noveMestoIslands=[
 roundedRing([[115.3,148.45],[116.6,147.45],[124.9,146.6],[127.2,147.4],[127.6,148.7],[126.8,150.25],[125.5,151.0],[123.8,150.65],[121.5,149.5],[118.5,150.3],[116.2,150.1]]).map(([x,y])=>[x,y-.85]),
 roundedRing([[95.6,157.0],[96.4,154.7],[98.1,152.8],[102.6,150.8],[104.4,152.0],[104.5,153.0],[103.0,155.7],[100.6,158.0]]),
 roundedRing([[95.1,159.5],[99.6,160.8],[97.0,163.7],[95.3,165.0],[94.9,164.5]])
].map(clearIslandRing)
export const noveMestoShrubs=[[90.9,182,.44],[89.9,184,.40],[88.9,186,.36],[87.85,188,.30]]
export const capHouseProfile=new Map([
 [113988944,{kind:'residential',levels:1,H:3.3,color:'#dbc797',roofColor:'#48535e',flat:false}],
 [113988448,{kind:'residential',levels:2,H:7.25,color:'#e6e5df',roofColor:'#c1c4c0',flat:true}],
 [113988922,{kind:'residential',levels:2,H:6.7,color:'#d4b77a',roofColor:'#935d49',flat:false}],
 [113988796,{kind:'residential',levels:2,H:6.65,color:'#b9aa96',roofColor:'#83614e',flat:false}],
])
// Čapkova 517/6: the documented east-facing gable rises from the full
// second floor. Keep the existing footprint and the rear roof faces.
export function capYellowRoof(roof){
 if(roof.length!==2)return roof
 const xyz=roof[0].slice();if(xyz.length<51)return roof
 xyz[48]=386;xyz[49]=754;xyz[50]=40
 return [xyz,roof[1]]
}
export function capTanRoof(roof){
 if(roof.length!==2)return roof
 return [roof[0].map((v,i)=>i%3===2?Math.round(v*.65):v),roof[1]]
}
// White villa, 499/8: two full floors, flat parapet roof and a shallow
// roof-terrace canopy. The eastern windows are broad bands, not an attic.
export function paintCapVillaWall(a,b,f,{L,h,shade}){
 if(b.id!==113988448)return false
 const {s,c,box,P}=a
 a.path(f.outline);c.clip()
 const wall=mix('#e9e9e5',P.shadow,shade),frame=mix('#f4f3ef',P.shadow,.2*shade),glass=mix('#6f8ca2',P.shadow,.28*shade)
 box(0,-h,L,h,wall);box(0,-.17*h,L,.17*h,mix('#a59f94',P.shadow,shade))
 const band=(u,v,y,d,n)=>{
  const x=u*L,w=(v-u)*L;box(x,y,w,d,frame)
  for(let i=0;i<n;i++){const a=x+w*i/n+.055*s,b=x+w*(i+1)/n-.055*s;box(a,y+.05*s,b-a,d-.1*s,glass);if(d>.2*h)box(a,y+d*.49,b-a,.065*s,frame)}
 }
 if(f.j===0){band(.18,.73,-.435*h,.26*h,10);band(.085,.29,-.77*h,.132*h,3);band(.315,.71,-.77*h,.132*h,7);band(.755,.94,-.77*h,.132*h,3);box(.055*L,-.45*h,.057*L,.45*h,frame);box(.037*L,-.46*h,.145*L,.045*h,frame)}
 else if(f.j===1){band(.27,.65,-.76*h,.14*h,4);box(.04*L,-.47*h,.91*L,.045*h,frame)}
 else{band(.38,.72,-.75*h,.13*h,3)}
 return true
}
export function drawCapVillaTerrace(a,b){
 if(b.id!==113988448)return
 const {point,poly,line,s,P}=a,at=(p,z)=>point(p[0],p[1],b.H+z,b.base),r=b.rings[0]
 line([...r,r[0]].map(p=>at(p,.42)),mix('#e1e1dc',P.shade,.25),.26*s)
 const canopy=[[31.65,90.5],[35.4,90.4],[35.68,95.8],[31.9,96.0]]
 for(const p of canopy)line([at(p,.2),at(p,1.9)],mix('#c3c4c0',P.shade,.25),.10*s)
 poly(canopy.map(p=>at(p,1.94)),mix('#c5c6c0',P.snow,.65),mix('#a8aaa4',P.shade,.2),.16*s)
}
export const capPaves=new Set([-173385,-173386,-173387,-173388,-173389,-173391,-173392,-173393,-173394,-173395])
export const capReview=[
 section('Čapkova · chodníky od náměstí',[cap,503949245],{
   surfaces:[surface(-173385,strip(27,110,-5.7,-2.05),'paved',[cap,503949245,court])],
   walks:[walk([[49.15,45],[49.1,54.8],[50.3,58.8],[51.0,69],[51.45,88],[51.45,110]],.95)],
   hedges:[{pts:[[38.2,98.5],[39.0,109]],width:.65,height:1.0}],
   trees:[[32.4,109.0,3.8,false],[66.5,65.8,2.7,false]],
   roofTones:[[113988796,'#83614e'],[113989177,'#aa654d'],[113989149,'#505158']],
 }),
 section('Čapkova · příjezd k mateřské škole',[court,cap],{
   surfaces:[surface(-173386,[[-44,82],[-39,82],[-39,90],[-43.5,90]],'paved',[court]),surface(-173387,[[-10.8,89.5],[-5.7,91.0],[6.4,102.8],[3.3,106.1],[-9.5,95.0]],'paved',[court])],
   roofTones:[[113989971,'#65676b'],[113990241,'#74736d']],
 }),
 section('Čapkova · dolní spojení s Novým Městem',[south,cap,nov],{
   surfaces:[surface(-173388,[[11.5,194.5],[15.4,197.5],[20.7,191.6],[19.9,190.2]],'paved',[south]),surface(-173389,[[60.1,137.5],[65.1,140.4],[69.9,136.5],[67.8,132.6],[63.2,131.0]],'paved',[cap,south,nov])],
   trees:[[19.0,150.0,3.3,false],[52.1,181.6,3.8,false],[42.0,207.5,4.0,false]],
   roofTones:[[113989099,'#a7654e'],[113989311,'#aa6950'],[640382253,'#55555b'],[113988944,'#48535e']],
 }),
 section('Nové Město · hasičská zbrojnice a parkování',[nov,lot,282567270],{
   // Open apron from the garage thresholds to the road; no stall or obstacle
   // across the fire route. The eastern lawn remains separate.
   surfaces:[],
   walks:[walk([[90.0,154.6],[88.5,161.0],[86.4,168.2],[84.1,175.6],[81.8,182.4]],1.35)],
   trees:noveMestoVergeTrees,
   roofTones:[[113988969,'#4e5154'],[113988731,'#8e624e'],[113990233,'#a36a51']],
 }),
 section('Na Plese · domky pod svahem',[ples],{
   surfaces:[surface(-173393,[[96.2,254.5],[100.4,253.4],[101.5,256.7],[97.4,258.2]],'paved',[ples]),surface(-173394,[[130.0,245.3],[133.8,243.5],[136.0,246.5],[132.4,248.3]],'paved',[ples]),surface(-173395,[[184.5,215.9],[187.7,212.7],[190.5,215.3],[187.4,218.5]],'paved',[ples])],
   trees:[[109.5,232.3,2.8,false],[122.6,225.7,2.6,false],[135.2,221.3,3.0,false],[147.3,218.6,2.7,false],[159.0,210.7,3.0,false],[170.7,203.5,2.7,false]],
   roofTones:[[113989302,'#896651'],[113988679,'#ac654e'],[113989648,'#a36551'],[113989419,'#b07559'],[113988879,'#956a52'],[113989022,'#a56251']],
 })
]
