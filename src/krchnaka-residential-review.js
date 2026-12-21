// Orthophoto-measured ground finishes. These surfaces do not create traversable links or parking bays.
const east=260971311,west=260971344
const paved=(id,road,ring)=>({id,k:'paved',ring,joinRoads:[road]})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const krchnakaResidentialReview=[
 section('P. Františka Krchňáka · od Purkyňovy k vidlici',[west,26438564],{
  roofTones:[[394959451,'#864b46'],[868696201,'#98594c'],[394959499,'#55595e']],
  surfaces:[
   paved(-173098,west,[[412.7,-1232.4],[411,-1236.6],[403.7,-1234.5],[403.4,-1230.9]]),
  ],
  trees:[[396,-1247,5,false],[436,-1232,5,false]],
 }),
 section('P. Františka Krchňáka · východní větev, dolní domy',[east],{
  roofTones:[[394959911,'#8e564a'],[868696203,'#5b6269'],[394959905,'#64676a'],[394959786,'#655f60']],
  surfaces:[
   paved(-173099,east,[[418.6,-1260.7],[432.7,-1268.2],[434.2,-1265.6],[421.3,-1258]]),
   paved(-173100,east,[[434,-1287.4],[443.6,-1289.6],[444.1,-1292.2],[434.4,-1291.7]]),
   paved(-173101,east,[[437.5,-1313.8],[445.2,-1313.9],[445.6,-1317.2],[437.7,-1317.8]]),
  ],
  trees:[[413,-1282,4.4,false],[467,-1321,5,false]],
 }),
 section('P. Františka Krchňáka · východní větev, horní domy',[east],{
  roofTones:[[686827973,'#373f50'],[1243669432,'#424755'],[503949230,'#54585e'],[394959500,'#434856'],[394959536,'#5a5a62'],[640382228,'#58585c']],
  surfaces:[
   paved(-173102,east,[[429.1,-1346.6],[438.2,-1341.4],[440.5,-1344.8],[431.1,-1350.1]]),
   paved(-173103,east,[[441.4,-1388.7],[451.4,-1389.6],[451.9,-1393.2],[441.6,-1392.4]]),
   paved(-173104,east,[[443.2,-1409.8],[450.9,-1410],[450.8,-1414.3],[443.6,-1414.7]]),
  ],
  trees:[[459,-1399,4.5,false],[475,-1374,5,false]],
 }),
 section('P. Františka Krchňáka · západní větev, zpevněný pás u domů',[west],{
  roofTones:[[394959518,'#a9664a'],[394959855,'#875145'],[394959863,'#805e54'],[394959496,'#9b6343'],[394959868,'#996255'],[394959497,'#8f8277']],
  surfaces:[
   // Continuous apron following the west outer road edge; it is not a driving shortcut.
   paved(-173105,west,[[365.3,-1312.3],[369.9,-1306.1],[375.7,-1296.3],[381.3,-1287.2],[379.9,-1285.1],[377.7,-1284.9],[374.8,-1287.4],[366.5,-1296.1],[359.8,-1305.4],[360.2,-1308.2],[362.0,-1310.5]]),
   paved(-173106,west,[[360.9,-1345],[372,-1346.3],[373.7,-1349.7],[361.5,-1348.3]]),
  ],
  trees:[[349,-1329,4.4,false],[352,-1287,4.3,false],[394,-1292,4.5,false]],
 }),
 section('P. Františka Krchňáka · západní větev, horní zahrady',[west],{
  roofTones:[[394959751,'#47505c'],[394959770,'#965c4f'],[394959692,'#86645a'],[394959480,'#8a6e5d'],[394959914,'#ad7451'],[394959554,'#736964'],[394959828,'#655d5a']],
  surfaces:[
   paved(-173107,west,[[367.7,-1381.8],[376.2,-1382.7],[376.7,-1378.8],[367.3,-1378.2]]),
   paved(-173108,west,[[373.2,-1415.5],[383.6,-1418],[385.0,-1414.5],[372.7,-1411.5]]),
   paved(-173109,west,[[376.7,-1439.2],[369.1,-1439.4],[369.1,-1442.8],[377.3,-1443.3]]),
  ],
  trees:[[348,-1429,5,false],[401,-1439,5,false]],
 }),
]
