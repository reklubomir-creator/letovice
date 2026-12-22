const albina=36932445,bartova=366767628,near=171983112,middle=1168442916,far=1168442917,industry=366767629,
 druzstevni=1168442918,smetanova=36932450,bocni=36932453,coopAccess=708044389
const paved=(id,roads,ring)=>({id,k:'paved',ring,joinRoads:[].concat(roads)})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
// Rounded south-west curb at the Družstevní / Smetanova junction,
// traced on the orthophoto; the existing four routes keep their endpoints.
// Cubic tangents follow both existing kerb lines. Extend each end onto the
// existing road stroke so there is no triangular gap or tooth at the joins.
export const albinaDruzstevniArc=Array.from({length:31},(_,i)=>{
 const t=i/30,u=1-t,P=[[756,73.75],[780.3,62.43],[798.5,70.8],[804.05,91]]
 return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])
})
export const albinaDruzstevniFlare=paved(-173190,[near,middle,far,druzstevni,27138363,smetanova],[[756,69.9],[774,61.9],[794.7,49.5],[799,51.9],[807.5,91],...albinaDruzstevniArc.slice().reverse()])
// Opposite corner is also rounded in ČÚZK, not a square cut.
export const albinaDruzstevniEastArc=Array.from({length:25},(_,i)=>{
 const t=i/24,u=1-t,P=[[815,44.5],[803.8,50.8],[801.9,59.7],[805.0,71.5]]
 return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])
})
export const albinaDruzstevniEastFlare=paved(-173199,[middle,far,druzstevni,smetanova],[[815,40.8],[797.2,50.8],[800.4,71.5],[805,71.5],...albinaDruzstevniEastArc.slice(0,-1).reverse()])
// Trees must not cut or obscure the turning kerb. The generic tree clearance
// uses route centre lines, so include this surveyed asphalt polygon as well.
export function albinaDruzstevniTreeClear(x,y,r=0){
 // The forest raster incorrectly puts a pine at [771,72] on the
 // open grass inside the turning curb; the real trees are farther south.
 if(Math.hypot(x-771,y-72)<5.5)return false
 if(x<750-r||x>820+r||y<40-r||y>94+r)return true
 return [albinaDruzstevniFlare.ring,albinaDruzstevniEastFlare.ring].every(ring=>treeClearRing(x,y,r,ring))
}
function treeClearRing(x,y,r,ring){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const a=ring[j],b=ring[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)))
  if(Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)<r+.4)return false
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
 }
 return !inside
}
export const albinaReview=[
 section('Albína Krejčího · od kláštera podél sportoviště',[albina,282549787,282549730],{
  // Building volumes and the surveyed monastery gate are kept intact.
  surfaces:[
  ],
  trees:[[352,282,4.0,false],[374,260,3.8,false],[401,265,4.2,false]],
 }),
 section('Albína Krejčího · COOP a parkování u školy',[albina,708044426,coopAccess,708044430,708044429,708044422],{
  roofTones:[[113989380,'#c2c2bd'],[358469222,'#9b6b57'],[273805440,'#81736e']],
  surfaces:[
   paved(-173192,[coopAccess,708044426],[[496.5,220.3],[499.4,219.7],[503,238.4],[500.4,239.1]]),
   paved(-173193,[708044426,708044430,708044431],[[495.1,211.5],[497.7,210.7],[502.1,211.5],[501,214.5],[496.3,214.9]]),
  ],
  trees:[[486,262,3.7,false],[529,259,3.8,false],[536.1,178.5,4.1,false]],
 }),
 section('Albína Krejčího · garáže a řady podélného parkování',[albina,bartova,283440834],{
  flatRoofs:[55935882,55935889,55935892,273805436,273805417,55935918],
  roofTones:[[55935882,'#656970'],[55935889,'#bdbeb9'],[55935892,'#c4c6bf'],[273805436,'#bfc1bf'],[273805417,'#bfc0bd'],[55935918,'#c1c3be'],[55935888,'#8e5a4a']],
  surfaces:[
   paved(-173194,albina,[[625.5,143.0],[629.9,140.6],[627.5,135.2],[623.3,137.6]]),
   paved(-173195,albina,[[640.7,136],[644.4,134.1],[641.8,129.3],[638.1,131.2]]),
  ],
  trees:[[608,126,4.6,false],[656,146,4.2,false]],
 }),
 section('Albína Krejčího · Bártova, Boční a křižovatka Družstevní',[albina,near,middle,druzstevni,bocni,smetanova,bartova,27138363],{
  surfaces:[albinaDruzstevniFlare,albinaDruzstevniEastFlare],
  trees:[[720,94,4.3,false],[765.8,85.0,4.1,false]],
 }),
 section('Albína Krejčího · od Družstevní k východní obytné zástavbě',[middle,far,industry,smetanova],{
  roofTones:[[55936068,'#a56850'],[55936069,'#7c5e58'],[55936070,'#985d47'],[55936065,'#9a6954'],[55936067,'#94614d'],[55936035,'#806962'],[55936105,'#a26a54']],
  surfaces:[
   paved(-173196,[far,industry],[[830.4,37.3],[834,33.2],[829.4,24.5],[825.9,26.2]]),
   paved(-173197,industry,[[848.9,24.0],[852.2,22.2],[848.3,17.1],[844.6,18.9]]),
   paved(-173198,industry,[[873.8,10.2],[877.5,8.2],[872.6,4.4],[869.1,6.2]]),
  ],
  trees:[[854,33,4.7,false],[888,14,4.4,false],[921,-12,4.0,false]],
 }),
]
