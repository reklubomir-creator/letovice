// Orthophoto trace and Street View 2026: Komenského and Bezručova.
// Local metres; existing route axes retained. New paving east of Na
// Výsluní is display-only until its exact public-network status is mapped.
const kom=282549728,komEast=1195914948,komLink=1195914956,has=36932436,bez=36932439,bend=27138362,access=849119754,accessE=1287059509,accessS=849119753,parkingNorth=282549793
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
const paved=(id,roads,ring,k='paved')=>({id,k,ring,joinRoads:[].concat(roads)})
const walk=(pts,width=1.5,style='paved')=>({pts,width,style})
const cubic=(P,n=28)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])})
const row=(a,b,step,offset=0)=>{
 const d=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/d,dy=(b[1]-a[1])/d
 return Array.from({length:Math.floor(d/step)+1},(_,i)=>[a[0]+dx*i*step,a[1]+dy*i*step,Math.atan2(dy,dx)+offset])
}
function observed(id,a,b,perpendicular=false,estimated=false){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],v=[-u[1],u[0]],w=perpendicular?2.65:1.35,cap=perpendicular?1.38:2.55
 const point=(d,n)=>[a[0]+u[0]*d+v[0]*n,a[1]+u[1]*d+v[1]*n]
 return {id,ring:[point(-cap,-w),point(L+cap,-w),point(L+cap,w),point(-cap,w)],bays:row(a,b,perpendicular?2.85:5.7,perpendicular?Math.PI/2:0),estimated}
}
// Actual longitudinal paved bays, separated at entrances and at the
// zebra; only the existing estate aprons are perpendicular.
export const komBezParking=[
 observed(-173223,[374.2,351.0],[420.4,346.2]),
 observed(-173224,[458.0,341.1],[496.5,336.4]),
 observed(-173225,[376.6,361.0],[411.3,356.6]),
 observed(-173226,[425.2,355.4],[488.0,347.5]),
 observed(-173227,[505.2,345.2],[532.0,341.9]),
 // The newer orthophoto predates completion; street-level view from Aug
 // 2026 confirms the northern row extending along the new estate lane.
 observed(-173228,[715.0,333.4],[768.6,326.3],true,true),
 observed(-173244,[664.0,311.5],[676.7,309.9],true),
 observed(-173245,[691.7,299.8],[707.8,297.9],true),
 observed(-173246,[572.8,352.1],[647.6,342.3],true),
 observed(-173247,[575.6,363.2],[618.7,357.7],true),
 observed(-173248,[639.5,355.0],[663.0,351.9],true),
 observed(-173249,[681.5,337.9],[698.5,335.7],true),
 observed(-173250,[683.2,349.7],[692.8,348.5],true),

]
// All of these bays were seen from the road and do not cut across the
// actual central aisle, the cycleway, or the turning islands.
export const komBezReplacedLots=new Set([708044380,708044384,1287059501,1287059500])
export const komBezExistingBays=new Map([
 [1498236879,[...row([329.7,374.8],[331.3,388.2],2.85,Math.PI/2),...row([339.5,381.3],[352.1,379.7],2.85,Math.PI/2)]],
])
export const komBezPavers=new Set([437501989,437501988,437501987,437501986,708041207,708041194,708041189,708041187,708041184,708041182,708041178,708041177,708046165,708046167,708046156,708046158,708046159,708041162,708041163])
// North walk behind the west parking bays. The orthophoto and street
// view show two distinct surfaces, not parking across the footway.
export const komNorthWalk=[[437.2,342],[434.3,343.0],[430,341.5],[421.5,342.5],[401,345.0],[382,347.3],[373,348.7],[369,349.5],[363,352.0],[354,353.0],[334.2,355.1],[318.2,355.9],[315.2,303.6],[314.7,298.0]]
// preserve common ends, move the intermediate walking line behind actual
// pavers and curb rather than through the observed parked vehicles.
export const komSouthWalk=[[541.8,342.6],[532.0,344.6],[527.6,345.1],[516.4,346.2],[483.6,350.9],[467.3,352.9],[448.0,355.2],[431.8,357.2],[405.7,360.5],[388.3,362.7],[367.6,364.4],[364.9,365.4],[364.0,367.0]]
export const komWestNorthWalk=[[540.3,329.1],[525.0,330.5],[512.0,332.2],[492.6,333.7],[472.5,336.2],[456.2,338.1],[437.2,342.0],[436.1,336.6],[429.5,332.1],[426.5,303.4]]
export const komBezArcs=[
 paved(-173229,[kom,komLink,accessS,parkingNorth],[[641.8,326.0],[655.5,322.5],[660,335.0],[657.6,338.3],...cubic([[656.4,337.4],[655.8,329.5],[651.9,325.7],[641.8,326.0]]).slice(1)]),
 paved(-173230,[kom,komLink,accessS,parkingNorth],[[659.7,320.8],[673.2,320.3],[674.2,322.8],...cubic([[674.2,322.8],[666.8,323.5],[662.0,328.2],[662.1,337.0]]).slice(1),[659.6,337.5],[658.2,325.6]]),
 paved(-173231,[kom,has],[[552.7,335.8],[567.3,335.1],[567.7,337.0],...cubic([[567.7,337.0],[558.4,337.6],[554.6,342.0],[555.0,350.0]]).slice(1),[552.7,350.4],[551.2,339.0]]),
 paved(-173232,[bez,708046166],[[367.9,438.5],[371.5,438.0],...cubic([[371.5,438.0],[372.8,446.0],[375.7,449.0],[384.0,449.5]]).slice(1),[384.0,455.2],[374.7,454.9],[368.8,447.4]]),
]
// Physical objects at Haška: three low concrete barriers in the green
// separation strip near the junction, as shown on the August pano.
export const komConcreteBlocks=[[560.4,338.7,-.12],[564.0,338.2,-.12],[567.6,337.7,-.12]]
export const komBezReview=[
 section('Komenského · východní sídliště a dokončené Na Výsluní',[komEast,komLink,parkingNorth,282549777,access,accessE],{
  flatRoofs:[1484771677,1484771678,1484771882,1484771883],
  roofTones:[[1484771677,'#c7c7c5'],[1484771678,'#c7c7c5'],[1484771882,'#d0d0ce'],[1484771883,'#d0d0ce']],
  surfaces:[
   // Connected paved reach from the existing endpoint to the area
   // directly visible in Street View. No invented east public link.
   paved(-173233,[access,accessE],[[706.7,337.9],[805.2,325.4],[806.1,330.6],[707.6,343.1]]),
   {id:-173234,k:'paved',ring:[[714.2,345.1],[729.8,343.0],[730.4,346.4],[714.7,348.5]]},
   {id:-173235,k:'paved',ring:[[749.5,340.8],[763.9,338.9],[764.5,342.2],[749.9,344.2]]},
  ],
  trees:[[724.3,320.0,3.8,false],[755.8,316.5,3.7,false]],
 }),
 section('Komenského · škola a napojení J. Haška',[kom,has,access,accessS,849119755,komLink],{
  surfaces:[...komBezArcs.slice(0,3),
   {id:-173236,k:'paved',ring:[[543.1,323.1],[556.0,321.3],[555.4,317.9],[542.6,319.7]]},
  ],
  planting:[{kind:'estate-verge',ring:[[564.5,340.4],[644.0,330.5],[644.4,333.5],[564.9,343.2]]}],
  trees:[[607.9,319,4.2,false],[635.8,312.1,4.1,false]],
 }),
 section('Komenského · západ ke Zámecké, podélná stání',[kom,bend,bez,708041193,708041210,708041211,708041192],{
  roofTones:[[113989164,'#9b5039'],[113989062,'#9a4935'],[113988781,'#9a543b']],
  ruts:[{roadId:708041192,from:.15,to:87.45}],
  surfaces:[
   {id:-173237,k:'paved',ring:[[417.7,361.1],[421.8,360.5],[422.2,363.7],[418.1,364.3]]},
  ],
  trees:[[422,340,3.8,false],[446,337,4.0,false]],
 }),
 section('Bezručova · severní nájezd, garáže a západní oblouk',[bez,kom,708041186,708041190,708041191,708046166],{
  roofTones:[[113988633,'#a9573c']],
  surfaces:[
   komBezArcs[3],
   paved(-173238,bez,[[341.2,403.9],[359.0,401.4],[363.5,410.2],[342.9,412.0]],'cleared'),
   paved(-173239,bez,[[343.6,428.6],[363.9,427.0],[368.1,435.2],[345.6,437.4]],'cleared'),
  ],
  trees:[],
 }),
 section('Bezručova · domy, vjezdy a garáže k J. Haška',[bez,has,708041180,708041179,708041181],{
  roofTones:[[113990135,'#a85b46'],[113988491,'#b05f46'],[113990270,'#a34c3b']],
  surfaces:[
   {id:-173240,k:'paved',ring:[[525.8,425.7],[549.7,423.3],[550.3,426.5],[526.4,429.4]]},
   {id:-173241,k:'paved',ring:[[416.7,439.6],[419.0,439.3],[419.5,443.4],[417.2,443.7]]},
   {id:-173242,k:'paved',ring:[[449.0,436.5],[451.4,436.3],[451.9,439.3],[449.6,439.6]]},
  ],
  hedges:[{pts:[[447.0,447.9],[469.0,444.9]],width:.9,height:1.1},{pts:[[530.6,440.2],[551.4,437.4]],width:1,height:1.2}],
  trees:[[467.4,434.8,3.3,false],[483.5,411.0,3.7,false]],
 }),
]
// Frontage appearance confirmed from road, including two-storey walls
// with an occupied tile mansard. Do not model the roof as a third flat
// storey, nor add windows to the end of a garage.
export const komNewBlockIds=new Set([849119749,849119750,849119751,849119752,1484771677,1484771678,1484771882,1484771883])
export const komBezMansards=new Map([
 [113989164,{color:'#d8bd79',roof:'#9b5039',wall:6.8,doors:[[2,.25,.70]]}],
 [113989062,{color:'#e4dfcf',roof:'#9a4935',wall:6.8,doors:[[0,.153,.47,.84],[2,.47]]}],
 [113988633,{color:'#e7e5df',roof:'#a9573c',wall:6.8,doors:[[3,.098,.503,.832]]}],
])
export function drawKomConcreteBlocks(a){
 const {point,s,P,poly,add,visible}=a
 if(s<.6)return
 for(const [x,y,angle] of komConcreteBlocks){
  if(!visible(...point(x,y),5*s))continue
  const C=Math.cos(angle),S=Math.sin(angle)
  const p=(u,v,z)=>point(x+u*C-v*S,y+u*S+v*C,z)
  const foot=[p(-1.25,-.25,0),p(1.25,-.25,0),p(1.25,.25,0),p(-1.25,.25,0)]
  const cap=[p(-1.15,-.13,.53),p(1.15,-.13,.53),p(1.15,.13,.53),p(-1.15,.13,.53)]
  add(point(x,y)[1],()=>{
   for(let i=0;i<4;i++)poly([foot[i],foot[(i+1)%4],cap[(i+1)%4],cap[i]],i%2?'#a4a39e':'#888b8c')
   poly(cap,P.snow)
  })
 }
}
