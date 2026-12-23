import {mix} from "./palette.js"
// Reviewed against ČÚZK orthophoto and Google Street View (August 2026).
// Geometry is in the existing local metre grid; no vehicle-route changes.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-176401
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
const hedge=(pts,width=.9,height=1.2)=>({pts,width,height})
export const pennyReviewedParkingId=299638889
// Orthophoto: north facade row, paired central perpendicular rows,
// eastern row and southern row adjacent to the existing planted median.
// Positions describe parking spaces, not the actual occupancy in the photo.
export const pennyReviewedBays=[
 ...[46,50,54,58,62,66,70,74].map(x=>[x,-496.3,Math.PI/2]),
 ...[-484,-480,-476,-472,-468,-464].flatMap(y=>[[46.7,y,0],[53.4,y,0]]),
 ...[-481,-477,-473,-469,-465].map(y=>[64.3,y,0]),
 ...[25,29,33,37,41,45,49,53].map(x=>[x,-450.9,Math.PI/2]),
 ...[41,45.5,50,54].map(x=>[x,-433.8,Math.PI/2]),
]
export const prazskaStredReview=[
 section('Pražská · severní zástavba u U Koupaliště',[643357992,985142075,985142076,1049224247],{
  // Yard access and hardstanding, keeping buildings and the through route intact.
  surfaces:[
   gravel([[25,-786],[38,-787],[44,-782],[46,-774],[44,-764],[33,-760],[28,-766]],1049224247),
   gravel([[45.225,-741.87],[42.03,-741.323],[41.94,-741.33],[41.864,-741.382],[41.824,-741.463],[40.224,-749.162],[36.844,-748.484],[36.17,-748.481],[35.544,-748.734],[32.852,-750.49],[25.0,-747.0],[25.0,-734.0],[26.0,-725.0],[42.0,-733.0]],1049224247),
   paved([[141.917,-751.36],[142.008,-751.38],[142.097,-751.352],[144.204,-750.0],[147.0,-750.0],[152.0,-756.0],[147.0,-761.0],[137.0,-764.0],[131.604,-763.432],[134.987,-763.68],[135.079,-763.662],[135.149,-763.601],[135.18,-763.513],[135.639,-757.0],[137.0,-757.0],[138.0,-750.0],[141.015,-750.0],[141.849,-751.297]],985142075),
   paved([[134.593,-722.797],[137.329,-727.076],[139.0,-730.0],[136.0,-732.0],[133.0,-728.0],[128.478,-727.589],[128.58,-726.213],[128.562,-726.121],[128.5,-726.05],[128.411,-726.02],[126.998,-725.932],[127.079,-725.118],[127.063,-725.023],[127.0,-724.95],[126.909,-724.92],[124.809,-724.82],[124.72,-724.839],[124.652,-724.897],[124.621,-724.982],[124.538,-725.806],[121.269,-725.538],[119.0,-721.0],[129.0,-720.0]],643357992),
  ],
  roofTones:[[113989509,'#a46950'],[113990146,'#908178'],[113989527,'#a3a29b'],[113990266,'#b67a50'],[113989242,'#b77549']],
 }),
 section('Pražská · u V Zahradách a příjezd k areálu',[299638893,47157565,359874147,432462368],{
  // Actual short paved drive from across the verge; existing pedestrian routes retained.
  surfaces:[
   paved([[145.0,-532.0],[153.0,-529.0],[154.0,-533.0],[147.0,-537.0],[134.0,-541.0],[127.351,-544.8],[127.0,-541.615],[127.0,-536.0],[132.0,-536.0]],359874147),
   gravel([[66.0,-540.0],[73.0,-540.0],[74.0,-546.0],[68.0,-548.0],[66.425,-547.714],[66.765,-545.707],[67.6,-545.15],[67.654,-545.093],[67.679,-545.018],[67.67,-544.939],[67.17,-543.539],[67.118,-543.464],[67.035,-543.423],[66.943,-543.429],[65.484,-543.915],[55.828,-542.422],[55.736,-542.432],[55.661,-542.485],[55.623,-542.569],[55.596,-542.723],[54.0,-539.0],[61.0,-537.0]]),
  ],
  roofTones:[[113989132,'#916957'],[113988827,'#a47556'],[113989382,'#9b7955'],[113990271,'#8e846d']],
  trees:[[93,-564,8,false],[92,-552,7,false],[93,-542,7,false],[145,-563,8,false]],
 }),
 section('Pražská · Penny a obchodní parkoviště',[299638891,1150661188,1150661189,1150661190,299638921,1561878702],{
  // Exact bay orientation is carried by pennyReviewedBays on the mapped parking zone.
  // Existing access road, planting islands and the connected outside footways remain.
  trees:[[74,-478,6,false]],
  roofTones:[[113988883,'#a26e48'],[113989875,'#947b5d'],[113988647,'#986d54'],[113989174,'#a47b52'],[113988548,'#a47a55']],
 }),
 section('Pražská · u Stolmatu, svodidla a pěší trasa',[1282828208,1561878704,432462368],{
  // Orthophoto and the roadside panorama show a hedge at the industrial yard
  // fence and commercial hardstanding; roadside verges are not parking spaces.
  surfaces:[
   paved([[41.247,-308.004],[41.279,-307.917],[41.264,-307.825],[41.204,-307.753],[34.881,-303.278],[40.848,-294.602],[40.879,-294.514],[40.862,-294.422],[40.801,-294.351],[32.496,-288.752],[38.0,-286.0],[56.0,-302.0],[52.0,-320.0],[49.0,-333.0],[20.0,-327.0],[34.0,-319.0],[38.0,-313.0],[37.863,-312.784]],),
  ],
  hedges:[hedge([[21,-326],[48,-333],[51,-318],[54,-305],[58,-292]],1.15,1.45)],
  roofTones:[[113989065,'#aaaba6'],[113990229,'#737b79'],[113989464,'#b0b0aa']],
 }),
 section('Pod Kostelem · vstup ke hřbitovu a park',[283440823,283440827,283440836,513092450],{
  // Old paved courtyard at the cemetery entrance; keep the two gates open.
  // The mapped cemetery parking, perimeter wall and grass park already exist.
  surfaces:[
   // One connected concrete apron in front of the garage and by the skip.
   // The area north of the garage is planted rather than asphalt.
   paved([[243.7,-252.0],[251.8,-256.0],[255.8,-258.0],[260.4,-248.2],[260.0,-243.2],[238.0,-232.0],[239.0,-225.5],[232.4,-221.8],[224.0,-223.3],[218.4,-228.5],[216.4,-237.7],[220.7,-239.5],[224.95,-231.8],[247.75,-243.85]],283440823,283440827,36932447),
  ],
  trees:[[272,-207,9,false],[293,-191,8,false],[247,-184,7,false],[226.0,-248.5,6,false],[231.6,-250.1,7,false],[237.5,-254.0,7,false]],
  roofTones:[[113988583,'#8e8174'],[481031998,'#876e59']],
  flatRoofs:[113988583], // verified one-storey cemetery garage (August 2026)
 }),
]
// West steel guardrail visible between the state road and lower footpath.
// Approximate endpoints follow the surveyed verge; decorative only.
export const stolmatGuard=[[61.9,-387],[61.5,-365],[62.5,-347],[64.2,-330],[67.4,-311]]
export function drawStolmatGuard(a){
 const {point,line,add,visible,s,P,t}=a
 for(let i=1;i<stolmatGuard.length;i++){
  const A=stolmatGuard[i-1],B=stolmatGuard[i],m=A.map((v,k)=>(v+B[k])/2)
  const L=Math.hypot(B[0]-A[0],B[1]-A[1])
  if(!visible(...point(...m),L*s)||s<.65)continue
  const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
  add(point(...m)[1],()=>{
   line([p(0,.78),p(1,.78)],mix('#c3c6c7',P.shadow,.16+t*.24),.20*s)
   for(let j=0,n=Math.ceil(L/2.5);j<=n;j++)line([p(j/n,0),p(j/n,.78)],mix('#8a8e8d',P.shadow,.16),.09*s)
  })
 }
}

// August 2026 Street View: paired steel posts supporting three separate
// rectangular signs. Position follows the sign base/shadow on ČÚZK imagery.
// The dimensions are visually estimated; this does not change traffic or parking.
export const pennyTotem={
 position:[56,-428.5],angle:.10,width:2.5,height:7.35,depth:.18,
 panels:[
  {low:2.15,high:4.15,color:'#d5d3d0',label:'KiK',ink:'#d33b42',size:1.04},
  {low:4.31,high:5.19,color:'#d9503e',label:'MASO',ink:'#fffdf4',size:.42,sub:'UZENINY'},
  {low:5.36,high:7.31,color:'#d72634',label:'PENNY.',ink:'#fffdf4',size:.53},
 ],
}
export function drawPennyTotem(a){
 const {point,poly,s,add,visible,c,cam,P,t,zbuf}=a
 const {position:[x,y],angle,width,height,depth,panels}=pennyTotem
 const [tx,ty]=point(x,y);if(!visible(tx,ty,12*s)||s<.65)return
 const C=Math.cos(angle),S=Math.sin(angle),base=cam.height(x,y)
 const p=(u,v,h)=>point(x+C*u-S*v,y+S*u+C*v,h,base)
 const faces=[], tone=col=>mix(col,P.shadow,t*.27)
 const face=(coords,color,detail)=>{
  const vs=coords.map(q=>p(...q)),depth=vs.reduce((n,q,i)=>n+q[1]+coords[i][2]*.89*s,0)/vs.length
  const depthVertices=vs.map((q,i)=>[...q,((base-329)*.68+coords[i][2]*.89)*s])
  faces.push({vs,color,detail,depth,key:zbuf?.face(0,depthVertices)})
 }
 const block=(u0,u1,v0,v1,z0,z1,col)=>{
  const ring=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]
  for(let i=0;i<4;i++){const j=(i+1)%4;face([[...ring[i],z0],[...ring[j],z0],[...ring[j],z1],[...ring[i],z1]],tone(col))}
  face(ring.map(q=>[...q,z1]),tone(col))
 }
 for(const u of [-width/2-.08,width/2+.08])block(u-.08,u+.08,-.09,.09,0,height,'#9b9e9d')
 for(const panel of panels){
  const w=width/2-.07,d=depth/2,{low,high,color,label,ink,size,sub}=panel
  block(-w,w,-d,d,low,high,color)
  for(const v of [-d-.005,d+.005]){
   const A=p(-w,v,low),B=p(w,v,low),T=p(-w,v,low+1)
   const forward=B[0]>A[0],origin=forward?A:B
   const dx=(B[0]-A[0])/(w*2),dy=(B[1]-A[1])/(w*2)
   const zx=A[0]-T[0],zy=A[1]-T[1]
   if(Math.abs(B[0]-A[0])<s*.25)continue
   face([[-w,v,low],[w,v,low],[w,v,high],[-w,v,high]],tone(color),()=>{
    c.save()
    c.transform(dx*(forward?1:-1),dy*(forward?1:-1),zx,zy,...origin)
    c.fillStyle=tone(ink);c.textAlign='center';c.textBaseline='middle'
    c.font='900 '+size+'px sans-serif'
    c.fillText(label,w,-(high-low)*(sub?.64:.52),2*w-.15)
    if(sub){c.font='bold .28px sans-serif';c.fillText(sub,w,-(high-low)*.25,2*w-.15)}
    c.restore()
   })
  }
 }
 faces.sort((f,g)=>f.depth-g.depth)
 add(ty,()=>{for(const f of faces)a.paint(f.key,()=>{poly(f.vs,f.color);f.detail?.()})})
}
