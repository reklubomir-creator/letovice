const main=27138363,north=1168442918,south=1168442914,estate=282549727,estateEast=1168442915,service=282549796,serviceSouth=282549774,pruchodni=282549735,kom=1195914948,komEnd=1561877789,east=1168442913
const paved=(id,roads,ring)=>({id,k:'paved',ring,joinRoads:[].concat(roads)})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
const cubic=(P,n=28)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])})
// Smooth, surveyed termination of Družstevní at Komenského; retain the
// existing three connected route axes and the green curb-side islands.
export const druzstevniKomWestArc=cubic([[852.8,268.7],[856.4,283.2],[848.0,292.8],[831.2,295.8]])
export const druzstevniKomEastArc=cubic([[859.5,269.8],[863.2,284.7],[873.5,288.8],[887.5,288.0]])
export const druzstevniKomWest=paved(-173200,[south,kom,komEnd,main,east],[[856.3,268.5],[865.4,289.9],[845,296.5],[831.1,299],[831.2,295.8],...druzstevniKomWestArc.slice(0,-1).reverse()])
export const druzstevniKomEast=paved(-173201,[south,east,komEnd,main],[[856.5,269.7],[864.7,290.4],[887.5,291.5],...druzstevniKomEastArc.slice().reverse()])
// Smooth the outer, southern kerb at the three-way junction as well.
export const druzstevniKomOuterArc=cubic([[837,301.2],[848,298.2],[871,295.8],[889,294.9]])
export const druzstevniKomOuter=paved(-173213,[kom,komEnd,east,south,1561877788],[[837,297.8],[864.7,290.4],[889,291.3],...druzstevniKomOuterArc.slice().reverse()])
// Small trees occupy the narrow grass separator between the two road lanes
// and perpendicular parking. Their trunks fit, although the real crowns
// overhang the parking strip. Coordinates traced from the 2026 ortho.
export const druzstevniParkingVergeTrees=[
 [830.7,187,3.8],[831.7,191,3.7],[832.65,195,3.8],[833.6,199,4.0],[834.55,203,3.9],[835.55,207,3.8],
 [839.7,221,3.8],[840.85,225,3.8],[841.95,229,3.9],[842.8,232,3.8]
]
export function druzstevniKomTreeClear(x,y,r=0){
 if(x<828-r||x>891+r||y<266-r||y>302+r)return true
 return [druzstevniKomWest.ring,druzstevniKomEast.ring,druzstevniKomOuter.ring].every(ring=>{
  let inside=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const a=ring[j],b=ring[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
   if(Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)<r+.4)return false
   if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
  }
  return !inside
 })
}
// South-facing entrances follow RÚIAN address points projected to the
// actual facade, not generic equally spaced doors on both sides.
export const druzstevniDoorRows=new Map([
 [282549742,[3,.824,.497,.147]],
 [282549744,[0,.854,.491,.134]],
 [282549746,[9,.88,.473,.139]]
])
// Each of the six three-entry blocks has a measured access to each door.
// Front points stop 0.22 m beyond the wall; the building renderer hides
// the small overlap of the rounded end. Endpoints connect to the common
// footway or roadside walk, not a fictional driveway.
export const druzstevniEstateWalkIds=new Set([708044385,708044387,282549776,282549779,708044383,708044386,708044388,708044397,708044398])
const access=(a,b)=>({pts:[a,b],width:1.75,style:'paved'})
export const druzstevniAccessWalks=[
 {id:282549742,walks:[access([766.3,170.9],[767.5,176.2]),access([780.4,168.9],[781.5,174.1]),access([795.45,166.7],[796.6,171.9])]},
 {id:282549744,walks:[access([774.5,206.65],[775.5,213.72]),access([790.2,204.43],[791.3,212.24]),access([805.61,202.24],[806.5,210.8])]},
 {id:282549746,walks:[access([782.68,240.7],[783.8,247.56]),access([800.26,238.22],[801.2,245.15]),access([814.7,236.18],[815.6,243.15])]},
 {id:282549743,walks:[access([791.77,275.67],[793.0,283.95]),access([810.22,273.07],[811.45,281.25]),access([824.43,271.07],[825.5,279.24])]},
 {id:55936016,walks:[access([735.36,278.86],[736.5,290.19]),access([748.35,277.16],[749.5,288.49]),access([761.12,275.45],[762.3,286.82])]},
 {id:55935883,walks:[access([689.86,288.43],[691,295.29]),access([705.02,286.38],[706.15,294.14]),access([718.0,284.65],[719.15,292.45])]},
]
// Covered rear exits and the walkway lying in the aerial shadow.
export const estateRearDoorRows=new Map([
 [282549742,[[9,.424],[1,.075],[1,.781]]],
 [282549744,[[8,.104],[8,.503],[8,.894]]],
 [282549746,[[3,.50],[5,.594],[7,.48]]],
 [282549743,[[5,.77],[9,.31],[11,.65]]],
])
export const estateFrontColors=new Map([[282549742,'#d7c6a9'],[282549744,'#c7c0b5'],[282549746,'#bfc4a3'],[282549743,'#d3d4d0'],[55936016,'#d5c29e'],[55935883,'#c6c9a6']])
export const estateSouthBlocks=new Set(druzstevniAccessWalks.map(o=>o.id))
const streetWalk=(pts,width=1.9)=>({pts,width,style:'paved'})
// East sidewalk along Průchodní is continuous, with trimmed hedges on
// its garden side and openings to the actual inter-block paths.
export const estateEastSidewalk=streetWalk([[759.8,189.5],[764.2,215.2],[768.4,234.3],[774.0,249.5],[778.6,263.4],[783.9,284.3]],1.8)
const hedge=(a,b)=>({pts:[a,b],width:1.05,height:1.02})
export const estateHedges=[
 hedge([761.4,186.6],[762.4,191.9]),hedge([763.3,195.8],[766.2,210.7]),
 hedge([767.4,217.2],[769.5,226.0]),hedge([770.7,230.3],[773.4,240.2]),
 hedge([775.0,244.3],[775.8,247.0]),hedge([777.4,252.5],[780.1,260.1]),
 hedge([781.8,265.8],[784.8,277.8])
]
const entranceHedges=(...ids)=>druzstevniAccessWalks.filter(r=>ids.includes(r.id)).flatMap(r=>r.walks.flatMap(w=>{
 const [a,b]=w.pts,L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L
 if(L<4.4)return []
 const p=(u,v)=>[a[0]+dx*u-dy*v,a[1]+dy*u+dx*v]
 return [-1.45,1.45].map(v=>({pts:[p(2.9,v),p(L-.85,v)],width:.80,height:.66}))
}))
const rearWalks742=[streetWalk([[756.6,158.6],[778.4,154.6],[801.0,151.6]],1.6)]
const rearWalks744=[streetWalk([[762.6,193.0],[770.5,192.1],[807.1,187.3]],1.65)]
// Access branches from the real rear sidewalk to the covered doors.
const rearAccess=[
 {id:282549742,walks:[access([766.3,158.6],[766.3,156.82]),access([780.4,157.0],[780.4,154.32]),access([795.4,154.72],[795.4,152.34])]},
 {id:282549744,walks:[access([774.50,194.15],[774.5,191.58]),access([790.2,192.12],[790.2,189.54]),access([805.6,190.24],[805.6,187.54])]},
 {id:282549746,walks:[access([781.5,228.30],[781.5,226.1]),access([800.26,226.00],[800.26,223.32]),access([815.3,224.25],[815.3,221.94])]},
 {id:282549743,walks:[access([790.6,263.55],[790.6,260.9]),access([809.9,261.19],[809.9,256.64]),access([824.23,259.0],[824.23,256.35])]},
]
// Rear walkway towards the east end of Komenského 27–31; the existing
// footpath connects to Průchodní and the perpendicular inter-block path.
const rearWalks743=[streetWalk([[779.9,262.7],[790.0,260.9],[824.4,256.3]],1.65)]
const rearWalks746=[streetWalk([[775.5,227.1],[818.5,221.4]],1.65)]
export const estateRearAccessWalks=rearAccess
const rearFor=(...ids)=>rearAccess.filter(r=>ids.includes(r.id)).flatMap(r=>r.walks)
const blockWalks=(...ids)=>druzstevniAccessWalks.filter(r=>ids.includes(r.id)).flatMap(r=>r.walks)
// The former single OSM rectangle covered two distinct parking facilities
// and the intervening grass. Draw only the actual separate rows. The
// southern grass strip encloses the parking from the main road, while
// the access aisle is west of it, from the estate.
export const druzstevniNorthGrass=[
 {kind:'estate-verge',ring:[[818.05,145.73],[818.5,145.1],[819.1,146.9],[823.0,160.8],[824.1,164.4],[824.0,166.3],[822.6,167.4],[820.9,166.9],[819.7,165.4],[817.05,162.12],[822.15,160.66]]},
 {kind:'estate-verge',ring:[[804.5,134.4],[809.7,134.3],[814.8,133.1],[815.5,141.8],[813.9,143.0],[807.8,142.8],[805.1,138.6]]},
]

export const druzstevniReview=[
 section('Družstevní · od Albína Krejčího k zastávkám a severním garážím',[north,main,service],{
  flatRoofs:[55935886,273805399,282549742],
  roofTones:[[55935886,'#77777a'],[273805399,'#88898a'],[282549742,'#777a7b']],
  walks:[...blockWalks(282549742),...rearWalks742,...rearFor(282549742),access([760.0,177.3],[798.5,171.5]),access([777.8,129.7],[778.9,141.5]),access([778.9,141.5],[803.8,137.1])],
  planting:druzstevniNorthGrass,
  hedges:entranceHedges(282549742),
  surfaces:[
   // Adjacent existing apron, not a new parking row through the bus stops.
   {id:-173202,k:'paved',ring:[[798.9,136.9],[804.5,135.5],[805.2,138.3],[799.6,139.8]]},
   // Main-road bays open on their east side; the interior row opens west.
   paved(-173214,main,[[811.5,119.7],[814.7,118.8],[819,132.2],[814.7,133.0]]),
   paved(-173215,service,[[809.0,146.6],[812.8,147.2],[817.0,161.9],[813.6,164.0]]),
   {id:-173216,k:'paved',ring:[[768.2,172.0],[776.4,170.8],[777.2,174.8],[769.0,176.1]]},
  ],
  trees:[[795,95,3.8,false],[791,144,3.8,false],[806,139.7,3.6,false]],
 }),
 section('Družstevní · střední obytné bloky, garáže a kolmá stání',[main,service,estateEast,estate,serviceSouth],{
  walks:[...blockWalks(282549744,282549746),...rearWalks744,...rearWalks746,...rearFor(282549744,282549746),estateEastSidewalk],
  hedges:[...estateHedges,...entranceHedges(282549744,282549746)],
  flatRoofs:[282549744,282549746],
  roofTones:[[282549744,'#c7c7c1'],[282549746,'#62666a']],
  surfaces:[
   {id:-173217,k:'paved',ring:[[778.0,207.5],[786.0,206.4],[787.0,212.4],[779.0,213.1]]},
   {id:-173218,k:'paved',ring:[[786.0,241.0],[794.5,239.8],[795.6,245.5],[787.1,246.6]]},
  ],
  trees:[[812.7,181.5,3.6,false],[824.3,216.0,3.4,false],[834,246,3.3,false]],
 }),
 section('Družstevní · jih a plynulý oblouk do Komenského',[main,south,service,serviceSouth,kom,komEnd,east],{
  walks:[...blockWalks(282549743),...rearWalks743,...rearFor(282549743)],
  hedges:entranceHedges(282549743),
  flatRoofs:[282549743],
  roofTones:[[282549743,'#c4c6c3']],
  surfaces:[druzstevniKomWest,druzstevniKomEast,druzstevniKomOuter,{id:-173219,k:'paved',ring:[[795.4,276.8],[803.8,275.6],[804.9,281.6],[796.5,282.7]]}],
  trees:[[834.5,283,4.0,false],[874,272,3.5,false]],
 }),
 section('Družstevní · obytná spojka k Průchodní a dům 2',[estate,estateEast,pruchodni,service],{
  // Preserve the photographed Družstevní 2 garage / sign and Průchodní 2.
  flatRoofs:[55936007],
  roofTones:[[55936007,'#bfc1be']],
  surfaces:[
   paved(-173206,[estate,pruchodni],[[756.5,182.0],[760.3,181.4],[759.6,176.9],[755.8,177.4]]),
   paved(-173207,[pruchodni,estate],[[753.7,190.5],[756.5,189.6],[753.9,183.9],[751.3,184.8]]),
   {id:-173208,k:'paved',ring:[[727,240.6],[730.4,240.2],[730.8,242.0],[727.2,242.4]]},
  ],
  trees:[[710,160,4.4,false],[739,145,4.6,false],[723,242,3.7,false]],
 }),
 section('Průchodní · jižní paneláky a kolmý pás stání u Komenského',[pruchodni,kom,komEnd],{
  walks:blockWalks(55936016,55935883),
  hedges:entranceHedges(55936016,55935883),
  flatRoofs:[55936016,55935883],
  roofTones:[[55936016,'#73767a'],[55935883,'#747679']],
  trees:[[813,288.3,3.8,false]],
 }),
]

// Raised landings and five concrete steps are visible at the three south
// doors; the rear doors are at ground level under simple low canopies.
export function drawEstateEntranceDetails(a){
 const {point,cam,s,P,t,poly,line,add,visible}=a
 if(s<.9)return
 const draw=(walk,rear)=>{
  const [A,B]=walk.pts,len=Math.hypot(B[0]-A[0],B[1]-A[1])
  if(len<.2||!visible(...point(...A),6*s))return
  const dx=(B[0]-A[0])/len,dy=(B[1]-A[1])/len
  const x=A[0]-dx*.14,y=A[1]-dy*.14,base=cam.height(x,y)
  const p=(u,v,z=0)=>point(x+dx*v-dy*u,y+dy*v+dx*u,z,base)
  const rect=(u,v,U,V,z)=>[p(u,v,z),p(U,v,z),p(U,V,z),p(u,V,z)]
  const slab=rear?1.25:1.04,edge='#8d8580',metal='#5e6462'
  add(point(x+dx*(rear?1:2.5),y+dy*(rear?1:2.5))[1],()=>{
   if(rear){
    poly(rect(-1.25,.04,1.25,1.23,2.25),P.snow,edge,.10*s)
    poly([p(-1.25,1.23,2.13),p(1.25,1.23,2.13),p(1.25,1.23,2.25),p(-1.25,1.23,2.25)],'#886453')
    for(const u of [-1.12,1.12])line([p(u,1.12,.03),p(u,1.12,2.14)],metal,.085*s)
    return
   }
   // The photographed stair landing is elevated over the basement and
   // leads directly to the paved entrance branch, never into its hedge.
   const W=.96,h=.73
   poly([p(-W,.04,0),p(-W,slab,0),p(-W,slab,h),p(-W,.04,h)],'#8b8078')
   poly([p(W,.04,0),p(W,slab,0),p(W,slab,h),p(W,.04,h)],'#827970')
   poly(rect(-W,.02,W,slab,h),P.pave,edge,.08*s)
   for(let i=0;i<5;i++){
    const v=slab+i*.32,z=h-(i+1)*h/5
    poly([p(-W,v,z),p(W,v,z),p(W,v,z+h/5),p(-W,v,z+h/5)],edge)
    poly(rect(-W,v,W,v+.32,z),P.pave,edge,.07*s)
   }
   for(const u of [-W,W]){
    const q=[p(u,.12,h+.82),p(u,slab,h+.82),p(u,slab+1.60,.82)]
    line(q,metal,.09*s)
    for(const [v,z] of [[.14,h],[slab,h],[slab+.8,h*.5],[slab+1.60,0]])line([p(u,v,z),p(u,v,z+.82)],metal,.075*s)
   }
  })
 }
 for(const row of druzstevniAccessWalks)for(const w of row.walks)draw(w,false)
 for(const row of estateRearAccessWalks)for(const w of row.walks)draw(w,true)
}
