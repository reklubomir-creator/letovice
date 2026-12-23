import {mix} from './palette.js'
// ČÚZK orthophoto and available August 2026 panoramas. Two remote residential
// spurs have no street-level imagery: only visible aerial geometry is changed.
const main=258577235,west=258577249,side=258577247,layby=147025598,highway=258618219
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-173651
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,...(joinRoads.length?{joinRoads}:{})})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,...(joinRoads.length?{joinRoads}:{})})
const asphalt=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads,asphalt:true})
const hedge=(pts,width=.8,height=1.1)=>({pts,width,height})
export const klevetovReview=[
 section('Zboněk · jižní areál u I/43',[highway,layby,39007494,258574707],{
  surfaces:[
   // Preserve the long separated grass median; only widen the true mouth
   // of the truck rest area, not the primary carriageway.
   asphalt([[907.9,2791.5],[905.0,2804.0],[902.6,2816.1],[898.9,2816.3],[900.2,2805.6],[904.0,2793.1]],highway,layby),
   gravel([[841.954,2766.094],[841.887,2766.158],[841.815,2766.197],[841.0,2770.0],[850.0,2780.0],[862.0,2799.0],[872.0,2811.0],[873.7,2806.0],[864.0,2780.0],[863.0,2760.0],[855.0,2753.0],[854.979,2753.006],[854.955,2753.091],[854.888,2753.157],[849.188,2756.357],[849.098,2756.38],[849.009,2756.355],[848.944,2756.289],[848.134,2754.873],[845.794,2755.511],[845.339,2755.771],[847.16,2759.318],[847.18,2759.406],[847.154,2759.493],[847.089,2759.557],[842.705,2762.043],[841.899,2765.804],[841.959,2765.915],[841.98,2766.005]],258574707),
  ],
  trees:[[888,2820,6,false],[864,2870,8,false],[857,2902,7,false],[856,2929,7,false]],
  roofTones:[],
 }),
 section('Zboněk–Klevetov · přejezd a navazující domy',[main,147030591,1132476980,277226883,277226888],{
  surfaces:[
   gravel([[706.0,2813.0],[700.0,2820.0],[697.0,2824.0],[699.627,2826.627],[702.095,2824.854],[702.182,2824.821],[702.274,2824.836],[702.346,2824.894],[703.788,2826.885],[706.0,2826.0],[710.0,2817.0]],main,1132476980),
   paved([[686,2848],[682,2857],[674,2857],[670,2847],[664,2837],[669,2835],[676,2845]],main),
   paved([[656.0,2827.0],[664.0,2837.0],[669.0,2835.0],[666.566,2833.053],[664.812,2834.441],[664.733,2834.477],[664.646,2834.472],[664.572,2834.426],[659.041,2828.825]],main),
   paved([[683,2854],[681,2863],[676,2865],[675,2859]],main,side),
  ],
  trees:[[683,2805,9,false],[699,2820,7,false],[638,2808,6,false],[652,2842,5,false]],
  roofTones:[[258574678,'#a76d4b'],[484432629,'#89705b'],[258574693,'#8e624f']],
 }),
 section('Klevetov · východní část',[main,side],{
  surfaces:[
   gravel([[642.648,2859.972],[636.181,2862.484],[639.0,2870.0],[648.0,2868.0]],main),
   paved([[631,2873],[627,2864],[624,2864],[625,2874]],main),
   gravel([[601.11,2870.248],[601.012,2870.259],[601.377,2872.268],[601.368,2872.364],[601.312,2872.441],[601.223,2872.479],[598.123,2872.879],[598.031,2872.866],[597.957,2872.809],[597.922,2872.723],[597.644,2870.594],[596.238,2870.715],[599.0,2879.0],[608.0,2878.0]],main),
   paved([[668,2858],[665,2847],[668,2845],[673,2856]],main),
  ],
  hedges:[hedge([[654,2871],[644,2874],[635,2875]],.85,1.15)],
  roofTones:[[1330868177,'#6a6157'],[484432638,'#9b795a'],[484432639,'#8a9495']],
  trees:[[622,2832,6,false],[610,2850,5,false],[649,2840,5,false],[642,2894,5,false]],
 }),
 section('Klevetov · západní obytná část',[main,west,258577250,258577232],{
  surfaces:[
   paved([[482.0,2844.0],[483.199,2841.601],[480.895,2839.946],[480.838,2839.879],[480.82,2839.793],[480.845,2839.708],[483.723,2834.861],[482.0,2834.0],[477.0,2839.0]],west),
   gravel([[487,2855],[491,2850],[495,2853],[492,2859]],west),
   gravel([[494,2870],[503,2868],[509,2871],[506,2877],[499,2877]],west),
   paved([[527.0,2872.202],[524.882,2871.979],[518.782,2871.379],[518.696,2871.347],[518.636,2871.275],[518.621,2871.184],[518.991,2867.11],[518.0,2867.0],[517.0,2873.0],[527.0,2875.0]],west),
   paved([[548.0,2877.0],[548.561,2874.476],[543.514,2873.944],[543.0,2876.0]],main),
   gravel([[574.0,2879.0],[574.0,2869.0],[570.156,2869.0],[570.18,2871.198],[570.158,2871.286],[570.096,2871.352],[570.009,2871.38],[567.158,2871.527],[565.0,2878.0]],main),
   paved([[523.0,2876.0],[522.542,2881.038],[527.135,2881.163],[526.0,2877.0]],west,main,258577232),
  ],
  roofTones:[[484432631,'#936b52'],[484432632,'#997258'],[484432633,'#7c7774'],[484432634,'#a67955'],[523432907,'#a27355'],[484432630,'#996e54'],[484432635,'#68716f'],[484432636,'#97664e'],[484432637,'#aa744f']],
  trees:[[468,2855,5,false],[494,2831,6,false],[527,2844,6,false],[570,2846,5,false],[481,2885,7,false],[541,2907,5,false]],
 }),
 section('Klevetov · jižní obytná odbočka',[main,side],{
  surfaces:[
   gravel([[675,2860],[678,2861],[680,2867],[677,2870],[674,2867]],main,side),
   paved([[691.0,2897.0],[692.275,2896.044],[681.884,2879.526],[681.0,2881.0],[686.0,2889.0]],side),
   gravel([[690.0,2905.0],[694.0,2912.0],[694.531,2911.116],[693.96,2910.414],[693.922,2910.329],[693.932,2910.237],[693.986,2910.161],[695.686,2908.761],[695.77,2908.722],[695.863,2908.731],[695.932,2908.78],[697.0,2907.0],[693.0,2901.0]],side),
   paved([[705.0,2928.0],[708.0,2925.0],[704.0,2919.0],[701.502,2923.996],[703.71,2927.032]],side),
   gravel([[716,2932],[722,2939],[720,2944],[714,2940]],side),
  ],
  roofTones:[[260571730,'#806752'],[484432642,'#a36b54'],[484432641,'#9b7557'],[484432643,'#776b60'],[484432644,'#8f7060'],[484432645,'#a27656'],[484432640,'#a19a82']],
  trees:[[665,2880,6,false],[670,2905,7,false],[690,2936,6,false],[717,2951,5,false]],
 }),
]
export const klevetovPaves=new Set(klevetovReview.flatMap(s=>s.surfaces.filter(z=>z.k==='paved'&&z.joinRoads&&!z.asphalt).map(z=>z.id)))
export const klevetovGravelRoads=new Set([west,side])
// Long vehicle parking is a separate rest lane parallel to I/43. Do not
// fill it with perpendicular passenger cars or simulate parking on I/43.
export const zbonekTruckRest={id:626756330,slots:[2830,2851,2872,2893,2914,2935,2956,2977].map(y=>{
 const x=y<2948?896.7+(875.7-896.7)*(y-2813.3)/(2948.4-2813.3)+2.05:875.7+(874.5-875.7)*(y-2948.4)/(2997.3-2948.4)+2.05
 return [x,y,1.72,'semi']
})}
export const klevetovStyles=[
 [484432639,['#d5a28d','#929d9e',1,3.55,'house']],
 [484432638,['#e7d0ac','#a27457',1,3.65,'house']],
 [258574678,['#e9e7dc','#a56e53',1,3.3,'house']],
]
// Metal railings on the platform edges closest to the crossing, corroborated
// by panorama, with entrances left open.
export const klevetovPlatformRails=[
 [[697.9,2836.0],[691.8,2827.6]],
 [[687.5,2852.1],[693.7,2862.6]]
]
export function drawKlevetovDetails(a){
 const {point,poly,line,s,P,visible,add,t}=a
 if(s<.75)return
 const steel=mix('#cccfd0',P.shadow,.16+t*.24)
 for(const [A,B] of klevetovPlatformRails){
  const center=A.map((x,i)=>(x+B[i])/2)
  if(!visible(...point(...center),12*s))continue
  const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
  add(point(...center)[1],()=>{line([p(0,1.10),p(1,1.10)],steel,.15*s);line([p(0,.15),p(1,.15)],steel,.09*s);for(let i=0;i<=16;i++)line([p(i/16,0),p(i/16,1.10)],steel,.075*s)})
 }
 // Small hand pump on the circular masonry foot in front of the pink house.
 const wp=[652.9,2862.3],W=point(...wp)
 if(visible(...W,4*s)){
  add(W[1],()=>{
   a.ellipse(W[0],W[1],.76*s,.40*s,mix('#8f8170',P.shadow,.2))
   a.ellipse(W[0],W[1]-.12*s,.71*s,.36*s,mix('#b9b2a1',P.snow,.28))
   const top=point(...wp,1.30)
   line([W,top],'#4a4b43',.13*s)
   line([top,[top[0]+.43*s,top[1]+.17*s],[top[0]+.61*s,top[1]+.49*s]],'#494b43',.09*s)
   line([[top[0],top[1]-.05*s],[top[0]-.48*s,top[1]-.12*s]],'#4a4b43',.10*s)
  })
 }
 // Steel guardrail on the wooded side of the truck rest area, following the
 // surveyed edge instead of the active travel lane.
 const guard=[[895.9,2816],[890.9,2847],[883.0,2899],[875.3,2949]]
 for(let i=1;i<guard.length;i++){
  const A=guard[i-1],B=guard[i],m=A.map((v,k)=>(v+B[k])/2)
  if(!visible(...point(...m),Math.hypot(B[0]-A[0],B[1]-A[1])*s))continue
  const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
  add(point(...m)[1],()=>{
   line([p(0,.75),p(1,.75)],steel,.17*s)
   for(let j=0,n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/3);j<=n;j++)line([p(j/n,0),p(j/n,.75)],mix('#8a8b86',P.shadow,.16),.09*s)
  })
 }
 // Pair of portable toilets at the photographed grassy verge.
 const booths=[{x:902.7,y:2834.0,col:'#448477'},{x:902.45,y:2835.45,col:'#a4be4d'}]
 for(const {x,y,col} of booths){
  if(!visible(...point(x,y),4*s))continue
  const ring=[[x-.48,y-.54],[x+.48,y-.54],[x+.48,y+.54],[x-.48,y+.54]]
  const low=ring.map(p=>point(...p)),top=ring.map(p=>point(...p,2.2))
  add(point(x,y)[1],()=>{for(let i=0;i<4;i++){const j=(i+1)%4;poly([low[i],low[j],top[j],top[i]],mix(col,P.shadow,i%2?.28:.12),P.edge,.07*s)}poly(top,mix('#e6e5d9',P.snow,.5))})
 }
}
