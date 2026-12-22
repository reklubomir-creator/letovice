// Orthophoto-based display-only detail, preserving existing route graph and road widths.
const main=36932447,branch=36932452,link=283440783,north=36932455,south=36932454
const paved=(id,road,ring)=>({id,k:'paved',ring,joinRoads:[road]})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const vyhlidkaStredniReview=[
 section('Na Vyhlídce · od Alšovy k Nové a Bártově',[link,main,36932446,366767628,36932451],{
  roofTones:[[55935894,'#9b795a'],[55935914,'#555d66'],[55935916,'#a26553'],[55935896,'#a4644c'],[55935897,'#9b6653']],
  // The triangular garden beside the road fork is green, not a traffic island.
  planting:[{kind:'grass',ring:[[597,16],[600,17],[600,30],[596,27]]}],
  trees:[[558,-7,4.7,false]],
 }),
 section('Na Vyhlídce · od Nové ke Krátké',[main,36932446,283440781],{
  roofTones:[[55935942,'#93705b'],[55935945,'#a36b54'],[113990330,'#8e6253'],[113989003,'#c6c6bf']],
  surfaces:[
   paved(-173149,main,[[549.7,-52.3],[552,-48.9],[545.6,-44.2],[543.4,-47.6]]),
   paved(-173150,main,[[580.2,-9.6],[582.5,-6.2],[575.7,-1.7],[573.5,-4.9]]),
  ],
  trees:[],
 }),
 section('Na Vyhlídce · obslužná větev nad Alšovou',[branch,36932451,main],{
  roofTones:[[55935939,'#97614e'],[55935940,'#8d574b'],[55935941,'#975e49'],[55935943,'#9d634d'],[55935934,'#66646b'],[55935953,'#905d51']],
  surfaces:[
   paved(-173151,branch,[[533.4,-98.6],[536,-95.0],[541.5,-99.1],[539.1,-102.6]]),
   paved(-173152,branch,[[555.5,-66.9],[557.9,-63.6],[563.0,-67.3],[560.8,-70.8]]),
   paved(-173153,branch,[[579.4,-34.0],[582,-30.6],[587.9,-35.0],[585.6,-38.5]]),
  ],
  trees:[[553,-124,4.5,false],[568,-89,4.4,false],[590,-48,5,false]],
 }),
 section('Na Vyhlídce · od Krátké k B. Martinů',[main,36932448,branch],{
  roofTones:[[113988861,'#a05f4d'],[113989272,'#915d4e'],[113989147,'#9b644e'],[113988498,'#826256'],[113989585,'#92584e'],[55935959,'#a36d53'],[55935957,'#9b6b54'],[55935874,'#9a654b']],
  surfaces:[
   paved(-173154,main,[[468.6,-175.1],[470.8,-171.3],[477.1,-175.6],[474.9,-178.9]]),
   paved(-173155,main,[[480.1,-158.3],[482.7,-154.4],[476.5,-150.7],[474.1,-154.1]]),
   paved(-173156,main,[[508.1,-113.7],[510.4,-110.1],[503.8,-105.9],[501.6,-109.6]]),
  ],
  trees:[[448,-157,4.5,false],[486,-177,5,false]],
 }),
 section('Střední · obě obytné spojky mezi Boční a Smetanovou',[north,south,36932450,36932453],{
  flatRoofs:[113989281,113989667,113989534,113990199,113989998,113989309,113988942,113988853,113989606,113989804,113990268,113989462,113989547,113990204,113989537,113989399,113989915],
  roofTones:[[113989281,'#bcbdb9'],[113989667,'#8b8b85'],[113989534,'#9b9b95'],[113990199,'#a4a19a'],[113989998,'#b6b1a6'],[113989309,'#717679'],[113988942,'#a6a6a1'],[113988853,'#a2a19b'],[113989606,'#7c7f7d'],[113989804,'#858983'],[113990268,'#b3b0a7'],[113989462,'#a9aaa5'],[113989547,'#72757a'],[113990204,'#91908b'],[113989537,'#c4c6bf'],[113989399,'#aca8a1'],[113989915,'#a7a5a0']],
  // Two short, individually visible driveway aprons on the west sides.
  surfaces:[
   paved(-173157,north,[[615.1,-179.9],[618.6,-182.3],[614.9,-187.7],[611.6,-185.7]]),
   paved(-173158,south,[[636.4,-172.2],[639.9,-174.6],[635.8,-180.6],[632.7,-178.2]]),
  ],
  trees:[[606,-211,5,false]],
 }),
]
