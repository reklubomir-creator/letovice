import {addHaskaDormers} from './haska-doublehouse.js'
// Orthophoto and street-level evidence (August 2026), local metres.
// Keep street axes and parcel boundaries. Paved aprons are visual surfaces,
// not new roads or authorizations for visitors to park on private parcels.
const has=36932436,jir=36932437,bez=36932439,ner=36932435,man=36932438,upper=437502661,lower=437502660,middle=437502659,spur=593856956
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
const apron=(id,ring,k='paved',joinRoads)=>({id,k,ring,...(joinRoads?{joinRoads}: {})})
const cubic=(P,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])})
const row=(a,b,spacing=2.85,perpendicular=true)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L
 return Array.from({length:Math.floor(L/spacing)+1},(_,i)=>[a[0]+i*dx*spacing,a[1]+i*dy*spacing,Math.atan2(dy,dx)+(perpendicular?Math.PI/2:0)])
}
// Actual marked double rows face the central aisles; do not generate slots in
// the central aisle. Other parking photographed along private houses is only
// drawn as the corresponding driveway, not as public marked parking.
export const hasJirExistingBays=new Map([
 [437502662,[...row([601.2,377.6],[605.1,410.6]),...row([611.3,376.5],[615.2,409.4])]],
 [1287059502,[...row([625.0,368.9],[629.2,402.5]),...row([636.0,368.0],[640.0,402.0])]],
 [1287059498,row([646.8,414.47],[669.5,411.63])],
 [1287059497,row([689.15,409.25],[698.6,408.16])],
 [708046176,[...row([623.4,538.3],[626.9,565.9]),...row([633.7,537.2],[637.1,565.0])]],
 [1330868172,[...row([639.2,526.7],[644.0,565.2]),...row([650.1,525.8],[654.8,564.0])]],
 [593857442,row([593.82,592.2],[599.80,628.6])],
 [593857446,row([661.1,582.7],[663.2,598.0])],
 [593857445,row([665.65,617.6],[667.4,630.9])],
 // Narrow slivers behind the apartment entrances are not suitable for a
 // full row of automatic cars.
 [593857443,[]],[593857444,[]]
])
const parking=(id,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],v=[-u[1],u[0]]
 const p=(d,n)=>[a[0]+d*u[0]+n*v[0],a[1]+d*u[1]+n*v[1]]
 return {id,bays:row(a,b),ring:[p(-1.35,-2.62),p(L+1.35,-2.62),p(L+1.35,2.62),p(-1.35,2.62)]}
}
export const hasJirParking=[
 // Perpendicular parked row visible along the north facade, split at access.
 parking(-173251,[587.5,433.4],[598.7,432.1]),
 parking(-173252,[605.0,431.3],[637.6,427.4])
]
export const hasJirPavers=new Set([708041164,708041166,708041167,708041168,708041169,708041170,708041172,708041173,708046162,708046163,708046164,708046168,708046169,708046170,708046171,708046172,708046173,708046174,708046175,708046149,708046150,708046151,593913099,593913100,593913101,593913105,593856960,1287059503,1287059504,1287059505,1287059506,1287059508])
export const hasJirPavedAprons=new Set([-173259,-173260,-173262,-173267,-173269,-173270,-173272,-173275,-173276])
export const hasJirPavedRoads=new Set([36932437])
export const hasJirArcs=[
 apron(-173253,[[553.6,423.3],[558.1,422.7],[560.0,429.8],[549.0,431.7],...cubic([[549.0,431.7],[554.0,430.9],[555.4,428.6],[553.6,423.3]]).slice(1)],'paved',[has,bez,upper]),
 apron(-173254,[[565.9,427.0],[576.3,425.7],[576.6,428.3],...cubic([[576.6,428.3],[570.6,429.1],[566.8,430.9],[568.5,438.4]]).slice(1),[565.9,438.8],[564.0,429.6]],'paved',[has,bez,upper]),
 apron(-173255,[[580.1,515.2],[587.0,514.4],[587.4,519.1],...cubic([[587.4,519.1],[581.0,519.9],[578.2,522.1],[579.3,529.1]]).slice(1),[576.4,529.3],[575.0,521.1]],'paved',[has,ner,middle]),
 apron(-173256,[[590.8,656.9],[593.4,656.5],[596.2,664.3],[580.9,667.4],...cubic([[580.9,667.4],[587.6,666.1],[591.9,664.1],[590.8,656.9]]).slice(1)],'paved',[has,jir]),
 apron(-173257,[[600.0,661.0],[609.1,659.0],[609.5,662.1],...cubic([[609.5,662.1],[603,663.5],[599.1,661.8],[598.3,655.5]]).slice(1),[595.8,656.0],[597.3,665.0]],'paved',[has,jir])
]
export const hasJirReview=[
 section('J. Haška · Komenského až Bezručova',[has,bez,upper,708041160,708041161],{
  surfaces:[hasJirArcs[0],hasJirArcs[1],
   // Entire garage forecourt follows the existing service lane.
   apron(-173258,[[529.5,380.4],[533.9,379.9],[537.7,410.9],[533.5,411.4]],'cleared',[708041160]),
   apron(-173259,[[525.2,425.7],[551.8,422.7],[552.6,427.8],[525.9,430.9]],'paved',[708041160]),
   // Connect the existing pedestrian approach to each observed west-facing door.
   apron(-1910961,[[573.2,388.35],[574.70,388.25],[574.90,389.75],[573.35,389.85]]),
   apron(-1910951,[[576.6,409.25],[578.10,409.13],[578.31,410.75],[576.8,410.88]])
  ],
  trees:[[570.1,370.3,4.2,true],[573.0,420.0,3.4,true],[569.1,394.3,8.5,true],[571.3,395.7,7.2,true],[568.8,407.0,6.8,true]],
  roofTones:[[113989190,'#795a50'],[113989049,'#795a50']]
 }),
 section('J. Haška · východní sídliště a dvůr',[upper,671312929,708041171,849119755,1287059509],{
  surfaces:[
   // A narrow paved / raised strip across the road in the newer estate.
   // Street View shows pavers, not an additional painted zebra.
   apron(-173260,[[679.0,413.9],[682.8,413.5],[683.6,419.0],[679.7,419.4]],'paved',[upper]),
   apron(-173261,[[652.4,488.7],[649.8,477.3],[655.5,476.5],[657.1,489.6]],'paved',[lower]),
   apron(-173262,[[625.0,488.0],[639.8,486.2],[641.1,489.3],[625.6,491.2]],'paved',[lower]),
   // Actual path network in the enclosed courtyard, with a central lawn.
   apron(-173277,[[607.8,454.7],[626.3,452.5],[628.7,454.3],[609.0,456.3]]),
   apron(-173278,[[628.9,454.9],[630.8,454.6],[634.1,475.0],[632.1,475.4]]),
   apron(-173279,[[615.1,464.9],[630.6,461.9],[631.1,463.6],[615.8,466.7]]),
   apron(-173280,[[610.5,478.0],[631.2,474.6],[632.4,476.5],[611.0,480.0]])
  ],
  trees:[[618.3,417.2,3.2,false],[630.2,415.7,2.8,false],[613.9,461.4,4.6,false],[617.7,475.2,3.8,false],[628.6,455.8,2.9,false]],
  roofTones:[[113989203,'#76584c']]
 }),
 section('J. Haška · Nerudova, bytové domy a parkování',[has,ner,middle,lower,849162817,849162818],{
  surfaces:[hasJirArcs[2],
   apron(-173263,[[579.6,534.0],[582.0,533.7],[584.0,548.2],[581.7,548.5]]),
   apron(-173264,[[581.6,552.4],[584.8,552.0],[588.4,577.3],[585.3,577.7]]),
   apron(-173265,[[667.1,541.4],[677.0,540.0],[677.7,545.1],[668.4,546.2]])
  ],
  flatRoofs:[113990030],
  roofTones:[[113989100,'#93634e'],[849162815,'#515861'],[849162816,'#515861']],
  trees:[[589.6,525.7,3.3,false],[593.0,575.0,4.0,true]]
 }),
 section('J. Haška · Mánesova, hřiště a Jiráskova východ',[has,man,jir,spur,593913104,593857447],{
  surfaces:[hasJirArcs[3],hasJirArcs[4],
   apron(-173266,[[602.5,640.0],[613.5,638.4],[614.0,641.7],[603.0,643.4]],'paved',[593913104]),
   apron(-173267,[[670.1,651.1],[685.4,647.8],[685.9,650.2],[670.6,653.8]],'paved',[jir]),
   // Gravel/grass-paver apron along garage fronts, not a row of cars in
   // front of functioning garage doors.
   apron(-173268,[[665.5,653.7],[689.7,648.6],[690.8,654.5],[665.8,659.6]],'cleared',[jir,spur]),
   apron(-173281,[[628.2,669.0],[656.5,663.2],[656.8,664.2],[628.5,670.0]])
  ],
  trees:[[647.6,650.2,3.1,false],[677.2,643.7,3.1,false]],
  roofTones:[[412609056,'#434956'],[412609057,'#454b58'],[113989508,'#a85b42']]
 }),
 section('Jiráskova · západ k Zámecké, dlažba a jednotlivé vjezdy',[jir,has],{
  surfaces:[
   apron(-173269,[[439.8,690.1],[446.5,688.6],[447.4,693.4],[440.5,695.1]],'paved',[jir]),
   apron(-173270,[[474.6,683.6],[479.9,682.5],[480.7,686.5],[475.4,687.7]],'paved',[jir]),
   apron(-173271,[[485.1,680.8],[493.5,679.0],[494.3,683.3],[485.9,685.0]]),
   apron(-173272,[[512.5,680.9],[518.7,679.5],[519.4,684.2],[513.2,685.5]],'paved',[jir]),
   apron(-173273,[[531.7,672.0],[536.9,670.9],[537.7,674.2],[532.5,675.2]]),
   apron(-173274,[[540.5,669.5],[546.2,668.4],[547.0,672.7],[541.3,673.8]]),
   apron(-173275,[[568.6,665.0],[572.5,664.2],[573.3,668.5],[569.4,669.3]],'paved',[jir]),
   apron(-173276,[[506.1,686.5],[510.0,685.7],[510.8,689.9],[506.9,690.7]],'paved',[jir])
  ],
  roofTones:[[113989063,'#93523e'],[113989073,'#ae624c'],[113989125,'#777972'],[113989054,'#c7c4c0'],[113988686,'#a15844']]
 })
]
// Street-level view shows three window/balcony levels plus a roof storey,
// not eight full floors as formerly used from the noisy numeric record.
export const hasJirProfiles=new Map([
 [113989100,{kind:'apartments',subtype:'slab',levels:3,H:9.1,color:'#d4ae92',roofColor:'#93634e',flat:false}],
 [113989190,{kind:'apartments',subtype:'slab',levels:4,H:11.85,color:'#efd5ae',roofColor:'#795a50',flat:false}],
 [113989049,{kind:'apartments',subtype:'slab',levels:4,H:11.85,color:'#efd5ae',roofColor:'#795a50',flat:false}],
 [113989203,{kind:'apartments',subtype:'slab',levels:5,H:14.9,color:'#d9b6aa',roofColor:'#76584c',flat:false,multiWing:true}],
 [113989508,{kind:'apartments',subtype:'slab',levels:4,H:12.0,color:'#c68c68',roofColor:'#a85b42',flat:false,modern:true}],
 [412609056,{kind:'apartments',subtype:'tower',levels:4,H:12.0,color:'#d7d0c4',roofColor:'#434956',flat:false}],
 [412609057,{kind:'apartments',subtype:'tower',levels:4,H:12.0,color:'#d7d0c4',roofColor:'#454b58',flat:false}]
])
const ridgeEnds=new Map([
 [113989100,[[603.8,535.8],[607.5,561.4]]],
 [113989190,[[581.4,382.6],[582.9,393.8]]],
 [113989049,[[584.6,404.6],[586.3,414.6]]],
 [113989508,[[635.0,679.1],[652.9,675.5]]],
 [412609056,[[640.7,601.6],[644.9,601.1]]],
 [412609057,[[645.0,631.2],[649.0,630.5]]]
])
// The ortho shows continuous tiled hip roofs on these compact footprints.
// Project each eave vertex to a ridge along the long axis, keeping the
// actual (slightly recessed) boundary and avoiding a rectangular overhang.
const UOrigin=[590,442],C=.992,S=-.126
const uv=([x,y])=>[(x-UOrigin[0])*C+(y-UOrigin[1])*S,-(x-UOrigin[0])*S+(y-UOrigin[1])*C]
const xy=([u,v])=>[UOrigin[0]+u*C-v*S,UOrigin[1]+u*S+v*C]
function clip(ring,axis,cut,keep){
 const inside=p=>keep*(p[axis]-cut)>=-1e-8,out=[]
 for(let i=0;i<ring.length;i++){
  const p=ring[i],q=ring[(i+1)%ring.length],a=inside(p),b=inside(q)
  if(a)out.push(p)
  if(a!==b){const t=(cut-p[axis])/(q[axis]-p[axis]);out.push(p.map((v,k)=>v+(q[k]-v)*t))}
 }
 return out
}
function roofWing(r,ends,raise=3.3){
 const [a,z]=ends,dx=z[0]-a[0],dy=z[1]-a[1],L=dx*dx+dy*dy,n=r.length,points=r.map(p=>[...p,0])
 for(const p of r){const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));points.push([a[0]+t*dx,a[1]+t*dy,raise])}
 return [points.flat().map(n=>n*10),r.map((_,i)=>[i,(i+1)%n,(i+1)%n+n,i+n])]
}
export function courtyardHipRoof(b){
 const r=b.rings[0].map(uv),west=clip(clip(r,0,24,-1),1,16,1),east=clip(clip(r,0,24,1),1,16,1),north=clip(r,1,16,-1)
 const xyz=[],faces=[]
 for(const [ring,ridge] of [[north,[[0,6.0],[48,6.0]]],[west,[[-.2,21], [1.1,46]]],[east,[[48.3,21],[48.3,35]]]]){
  const [v,f]=roofWing(ring.map(xy),ridge.map(xy),3.7)
  const offset=xyz.length/3;xyz.push(...v);faces.push(...f.map(a=>a.map(i=>i+offset)))
 }
 return [xyz,faces]
}
export const hasJirGarageIds=new Set([113988464,113988578,113988626,113988642,113988660,113988752,113989051,113989171,113989215,113989410,113989554,113990108,113990194,113990260])
export function hasJirRoof(b){
 if(hasJirGarageIds.has(b.id)){
  const r=b.rings[0],A=[665.9,666.4],B=[690.2,661.4],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
  const xyz=r.flatMap(([x,y])=>[x*10,y*10,Math.abs((x-A[0])*dy-(y-A[1])*dx)/L<.38?18:0])
  return [xyz,[r.map((_,i)=>i)]]
 }
 if(b.id===113989203)return courtyardHipRoof(b)
 const ends=ridgeEnds.get(b.id)
 if(!ends)return null
 return addHaskaDormers(b,roofWing(b.rings[0],ends))
}

// The orthophoto shows a wide array of photovoltaic modules on the inner
// (south-facing) plane of the north wing. Model the array, not its capacity.
export function paintHasJirSolar(a,b){
 if(b.id!==113989203||!b.order||a.s<1.6)return
 const xyz=b.roofData[0],vertex=i=>[xyz[i*3]/10,xyz[i*3+1]/10,xyz[i*3+2]/10]
 const height=(p,vs)=>{
  for(let i=1;i<vs.length-1;i++){
   const [A,B,C]=[vs[0],vs[i],vs[i+1]],dx=B[0]-A[0],dy=B[1]-A[1],ex=C[0]-A[0],ey=C[1]-A[1],D=dx*ey-dy*ex
   if(Math.abs(D)<1e-8)continue
   const x=p[0]-A[0],y=p[1]-A[1],u=(x*ey-y*ex)/D,v=(dx*y-dy*x)/D
   if(u>=-.01&&v>=-.01&&u+v<=1.01)return A[2]+u*(B[2]-A[2])+v*(C[2]-A[2])
  }
 }
 for(let i=0;i<14;i++)for(let j=0;j<3;j++){
  const u=11.8+1.68*i,v=7.6+1.15*j,ring=[[u,v],[u+1.58,v],[u+1.58,v+1.04],[u,v+1.04]].map(xy)
  for(const f of b.order){
   const vs=f.indices.map(vertex),heights=ring.map(p=>height(p,vs))
   if(heights.some(z=>z==null))continue
   const pp=ring.map(([x,y],k)=>a.point(x,y,b.H+heights[k]*.735+.06,b.base))
   a.paint(f.key3d,()=>a.poly(pp,'#526780','#b6c0c6',.055*a.s));break
  }
 }
}

// The small brown pavilion roof is clearly visible in the orthophoto;
// posts and height are stylized. Preserve the lawn around the structure.
export function drawHasJirPavilion(a){
 const {point,s,P,poly,line,cam,add,visible}=a,x=615.0,y=470.1
 if(s<.7||!visible(...point(x,y),10*s))return
 const ring=[[610.7,468.7],[614.9,466.2],[619.3,469.5],[620.2,472.6],[615.5,474],[611.2,471.9]],base=cam.height(x,y)
 const p=([x,y],z)=>point(x,y,z,base),roof=ring.map(q=>p(q,2.4)),peak=p([615.5,470.0],3.7)
 add(point(x,y)[1],()=>{
  poly(ring.map(q=>p(q,0)),P.pave)
  for(const q of ring)line([p(q,0),p(q,2.4)],'#6a5142',.13*s)
  for(let i=0;i<roof.length;i++)poly([roof[i],roof[(i+1)%roof.length],peak],i%2?'#a38470':'#b59d89')
  for(let i=0;i<roof.length;i++)poly([roof[i],roof[(i+1)%roof.length],peak],P.snow+'99')
 })
}
