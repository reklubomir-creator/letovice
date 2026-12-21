// Display-only finishes traced against ČÚZK orthophoto; no changes to the routing graph.
const purkynova=26438564,pricni=47198369,trebetinska=503949234
const paved=(id,ring,road)=>({id,k:'paved',ring,...(road?{joinRoads:[road]}:{})})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const purkynovaEastReview=[
 section('Purkyňova · jižní domy u zahradní spojky',[purkynova,608715827],{
  roofTones:[[394959840,'#905949'],[1296443762,'#65534b']],
  surfaces:[
   // Retain the mapped footpath; only close its visible gap at the edge of the road.
   paved(-173110,[[519.9,-1246.3],[521.1,-1246.0],[522.5,-1250.6],[522.9,-1252.7],[521.6,-1253.1],[521.0,-1250.3]],purkynova),
   // End of the north-side narrow drive, bridging the short existing gap to the street.
   paved(-173111,[[478.2,-1240.8],[480.2,-1240.8],[479.9,-1237.6],[478.0,-1236.7]],purkynova),
  ],
 }),
 section('Purkyňova · západní polovina severní řady',[purkynova],{
  surfaces:[
   paved(-173112,[[523.3,-1264.8],[528.9,-1265.7],[533.6,-1266.0],[534.1,-1260.4],[524.7,-1256.4],[523.5,-1261.1]],purkynova),
   paved(-173113,[[548.9,-1271.6],[552.8,-1272.7],[554.4,-1268.1],[550.3,-1266.2]],purkynova),
   paved(-173114,[[548.6,-1260.2],[552.0,-1261.7],[552.8,-1257.3],[549.3,-1256.7]],purkynova),
  ],
  trees:[[505,-1300,5,false],[568,-1307,4.6,false]],
 }),
 section('Purkyňova · východní polovina severní řady',[purkynova],{
  roofTones:[[394959535,'#796259'],[394959735,'#a07059']],
  surfaces:[
   paved(-173115,[[578.3,-1280.8],[581.0,-1281.7],[583.2,-1275.9],[580.4,-1274.7]],purkynova),
   paved(-173116,[[610.0,-1291.1],[612.0,-1292.1],[614.4,-1286.7],[612.5,-1285.8]],purkynova),
   paved(-173117,[[625.1,-1296.3],[627.2,-1297.3],[628.7,-1292.7],[626.5,-1292.0]],purkynova),
  ],
  hedges:[{pts:[[639.8,-1305.1],[644.2,-1307.5],[649.0,-1309.5]],width:.95,height:.85}],
 }),
 section('Purkyňova · přístupy k jižním zahradám',[purkynova],{
  roofTones:[[394959841,'#ad7958'],[394959825,'#9b9282']],
  surfaces:[
   paved(-173118,[[614.9,-1283.5],[618.1,-1284.5],[617.7,-1287.3],[614.5,-1286.1]],purkynova),
  ],
  planting:[
   {kind:'soil',ring:[[588,-1266],[594,-1268],[595,-1260],[595.5,-1250],[590,-1250]]},
   {kind:'soil',ring:[[620.7,-1269],[626.5,-1270],[627.5,-1259],[621.9,-1257.8]]},
  ],
  trees:[[579,-1254,4,false],[642,-1257,4.8,false]],
 }),
 section('Purkyňova · u napojení Příční a Třebětínské',[purkynova,pricni,trebetinska],{
  roofTones:[[394959838,'#966754'],[503949233,'#424b55']],
  surfaces:[
   paved(-173119,[[668.2,-1297.3],[671.0,-1296.6],[672.4,-1304.0],[669.6,-1304.0]],purkynova),
   paved(-173120,[[684.6,-1300.7],[688.8,-1300.8],[689.6,-1308.0],[685.4,-1307.4]],trebetinska),
  ],
  trees:[[657,-1311,4.2,false]],
 }),
]
