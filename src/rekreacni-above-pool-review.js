// Orthophoto-derived treatments for residential Rekreační. No new links or bays.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const rekreacniAbovePoolReview=[
 section('Rekreační · od koupaliště k prvním domům',[69728113],{
  roofTones:[[394959788,'#99574a'],[394959769,'#7c5e57'],[980199495,'#9b9990']],
  surfaces:[
   {id:-173088,k:'paved',ring:[[553.3,-856.4],[559.8,-856.7],[559.2,-843.2],[560.7,-836.1],[554.1,-835.3],[553.4,-844.5]],joinRoads:[69728113]},
   {id:-173089,k:'paved',ring:[[518,-846.1],[522.2,-846.8],[524.7,-840],[524.4,-831.8],[519.4,-831.6],[519.1,-839.5]],joinRoads:[69728113]},
  ],
  hedges:[{pts:[[497,-837.4],[505,-838.7],[513,-839.3]],width:1.28,height:1.34}],
  trees:[[495,-847.6,5,false],[534,-852,5,false],[543,-830,7,false]],
 }),
 section('Rekreační · jižní řada domů',[69728113],{
  roofTones:[[394959495,'#a17a5b'],[394959912,'#8e5146'],[394959459,'#a1644e'],[394959771,'#8e765d'],[394959792,'#ad845e']],
  surfaces:[
   {id:-173090,k:'paved',ring:[[570,-905.6],[583,-906.8],[597,-906.3],[596.7,-903.8],[582.5,-903.6],[570.7,-902.6]],joinRoads:[69728113]},
   {id:-173091,k:'paved',ring:[[558.1,-878.2],[573,-879],[573.2,-875],[559.1,-874.5]],joinRoads:[69728113]},
   {id:-173092,k:'paved',ring:[[574.2,-872],[581,-870.7],[580.8,-868.1],[574.2,-869.3]],joinRoads:[69728113]},
  ],
  trees:[[592,-889,5,false],[546,-914,5,false],[599,-877,6,false]],
 }),
 section('Rekreační · prostřední obytný úsek',[69728113],{
  roofTones:[[394959849,'#a6805c'],[394959454,'#a87655'],[394959831,'#a57859'],[394959753,'#a47b56'],[394959761,'#9f856e'],[394959572,'#a9a7a5']],
  surfaces:[
   {id:-173093,k:'paved',ring:[[569,-963.4],[577,-963.8],[579.2,-959.3],[591.0,-959.1],[591.2,-957.8],[579,-957.9],[569,-959.3]],joinRoads:[69728113]},
   {id:-173094,k:'paved',ring:[[570.2,-952.8],[580.9,-953.7],[582.8,-951.5],[581.1,-949.2],[570.4,-949.4]],joinRoads:[69728113]},
   {id:-173095,k:'paved',ring:[[571,-931.1],[582,-933.1],[583.3,-930.9],[572,-928]],joinRoads:[69728113]},
  ],
  trees:[[542,-960,7,false],[558,-932,4,false]],
 }),
 section('Rekreační · u horního rozcestí',[69728113,290084209,47215933],{
  surfaces:[
   {id:-173096,k:'paved',ring:[[603.4,-1030.3],[609,-1032.2],[612.9,-1019.1],[613.4,-1014.7],[607.6,-1014.3]],joinRoads:[47215933]},
   {id:-173097,k:'paved',ring:[[554,-987.5],[561.2,-987.4],[569.9,-989],[570,-986.2],[560,-984.9],[554.1,-985.1]],joinRoads:[69728113]},
  ],
  trees:[[549,-1003,5,false],[566,-1025,4,false]],
 }),
 section('Rekreační · zahrady pod Na Hliníkách',[260971294],{
  // Only the visible garden-side reach is grass/dirt. The established
  // junction and the adjacent built-up Na Hliníkách block are left intact.
  ruts:[{roadId:260971294,from:12,to:76}],
  hedges:[{pts:[[640,-970.4],[649,-968],[659,-965.5],[668,-963.4]],width:1.10,height:1.06}],
  trees:[[639,-986,7,false],[649,-948,4,false]],
 }),
]
