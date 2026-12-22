import {klasterBendId,klasterBendRoads,klasterBendRing} from './pod-klasterem-junction.js'
// Orthophoto 22 Dec review: exact existing street graph, display-only access surfaces.
const sadova=282549736,nova=36932446,upper=37200904,mid=282549731,short=282549772,lower=282549733,bottom=282549732,
 sideNorth=282549790,side=282549730,sideInner=282549791,sideEast=282549785,albina=36932445,court=282549787,courtNorth=282549789,
 link=282549782,castle=282549770,komenskeho=282549728
const paved=(id,roads,ring)=>({id,k:'paved',ring,joinRoads:[].concat(roads)})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const sadovaKlasterReview=[
 section('Sadová · obytná smyčka a řadové domy',[sadova,nova],{
  flatRoofs:[113988991,113989507,113990324,113988772,113989297,113990166,113988811,113989200,113988560],
  roofTones:[[113988991,'#c7c7bf'],[113989507,'#c6c7c5'],[113990324,'#c8c8c0'],[113988772,'#b9b9b0'],[113989297,'#a4a4a3'],[113990166,'#babdbb'],[113988811,'#b9b9b3'],[113989200,'#c9cac4'],[113988560,'#bdc1bf'],[113989331,'#95634e']],
  surfaces:[
   // Continuous edge between the existing asphalt and the clearly visible parking aprons.
   paved(-173172,sadova,[[307,100.1],[327,92.4],[346,85.2],[361,79.4],[362.0,81.4],[346.7,88.4],[327.7,96.2],[308.7,103.6]]),
   paved(-173173,sadova,[[353,78.8],[358,76.8],[356.4,72.1],[351.2,74.2]]),
   paved(-173174,sadova,[[378.9,69.2],[382.1,69.7],[384.2,64.7],[381.2,63.9]]),
  ],
  trees:[[372,48,3.8,false],[289,97,3.6,false]],
 }),
 section('Pod Klášterem · od Nové k horní obytné ulici',[upper,mid,nova,sideNorth],{
  roofTones:[[113988454,'#8a6e5c'],[113989735,'#7b665b'],[481031996,'#a0a3a2'],[113990022,'#a3654e'],[868696158,'#9b795f']],
  surfaces:[
   paved(-173175,upper,[[229.5,35],[233.5,35.8],[237.5,33.6],[239.8,36.7],[235.4,40.5],[228.3,39.7]]),
   paved(-173176,[upper,nova,mid],[[234.1,63.9],[237.3,63.8],[241.4,61.1],[244,63.3],[240,67.1],[235.6,67.5]]),
   paved(-173177,[sideNorth,mid],[[243.3,81.7],[246,80.1],[248.5,82.8],[246.1,84.6]]),
  ],
  trees:[[239,53,4.4,false],[265.5,60.1,3.8,false],[279,92,4.5,false]],
 }),
 section('Pod Klášterem · souběžná obslužná větev nad hlavní ulicí',[mid,short,lower,sideNorth,side,sideInner,sideEast],{
  lightRoadSpans:[{roadId:side,from:0,to:151}],
  roofTones:[[113989112,'#8d5847'],[113988949,'#6a6466'],[113990175,'#64666c'],[113989303,'#5e6067'],[113989280,'#80605a']],
  surfaces:[
   paved(-173178,side,[[280,135.2],[282.1,137.9],[278.1,143.0],[275.6,141.4]]),
   paved(-173179,[side,sideEast],[[303.6,158.1],[306.5,156.1],[309,160.8],[306.2,162.6]]),
   paved(-173180,sideInner,[[308.7,191.7],[311.8,191.4],[312.4,197.0],[309.4,197.2]]),
  ],
  trees:[[277,155,4.1,false],[316,135,4.5,false],[323,176,4.5,false]],
 }),
 section('Pod Klášterem · domy a nástupní prostor kláštera',[lower,side,sideInner,albina,court,courtNorth],{
  flatRoofs:[113990327,113989880],
  roofTones:[[113990327,'#c7c8c2'],[113989880,'#c7c8c5'],[113990096,'#a16b52'],[113989368,'#71676b'],[113988976,'#9c5e49']],
  surfaces:[
   paved(-173181,lower,[[293.6,215],[297,214],[298.7,217.2],[295.2,218.4]]),
   paved(-173182,lower,[[301.8,243.3],[305,242.2],[307.8,246.3],[304.1,247.1]]),
   // Continuous existing paved courtyard mouth; no additional traffic or parking graph.
   paved(-173183,[court,courtNorth,side,albina],[[338.4,226.4],[344.3,224.7],[351.6,243.8],[357,248.3],[350.5,251],[339,257.6],[333.6,264.5],[332.9,262.4],[337.9,248.1],[344.6,243.3]]),
  ],
  trees:[[331.5,212,3.8,false],[321,270.5,3.2,false]],
 }),
 section('Pod Klášterem · k Zámecké a Komenského',[bottom,lower,albina,link,castle,komenskeho],{
  roofTones:[[282549764,'#8b6a51']],
  surfaces:[
   paved(klasterBendId,klasterBendRoads,klasterBendRing),
   // Visible pale gravel access from the road to the existing small utility plot.
   {id:-173184,k:'cleared',joinRoads:[lower,bottom,albina],ring:[[307.2,273.3],[303.8,273],[296,270.4],[290.8,266.4],[286.0,262.2],[279.7,261.7],[273.0,263.6],[269.1,266.5],[270.1,270.1],[277.8,271.4],[287.1,270.4],[295.5,274.4],[303.2,276.6],[309.1,277.2]]},
  ],
  trees:[[322.8,308.7,4.7,false],[323.4,340,4.5,false]],
 }),
]
