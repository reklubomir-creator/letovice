// ČÚZK 4326 orthophoto, normalized to local metric axes. Display-only private access.
const kratka=283440781,nova=36932446,vyhlidka=36932447,loop=282549736
const paved=(id,road,ring)=>({id,k:'paved',ring,joinRoads:[road]})
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const kratkaNovaReview=[
 section('Krátká · od Na Vyhlídce k zahradám',[kratka,vyhlidka],{
  surfaces:[
   paved(-173159,kratka,[[508.5,-60.0],[512,-57.7],[517,-64.7],[513.2,-67.1]]),
   paved(-173160,kratka,[[523.3,-52.7],[526.4,-50.8],[530,-56.6],[527,-59]]),
  ],
  trees:[[536,-55,3.8,false]],
 }),
 section('Krátká · prostřední zahrady a domovní přístupy',[kratka],{
  flatRoofs:[113989003],
  roofTones:[[283440801,'#a97b59']],
  surfaces:[
   paved(-173161,kratka,[[430,-109],[433.2,-107.4],[429.4,-99.1],[425.7,-101]]),
   paved(-173162,kratka,[[473.8,-84.4],[477,-82.8],[481.5,-91],[478,-93]]),
  ],
  trees:[[443,-116,4.6,false],[461,-79,4.2,false]],
 }),
 section('Krátká · západ ke křižovatce Na Vyhlídce',[kratka,vyhlidka],{
  flatRoofs:[113988873],
  roofTones:[[113989712,'#776158'],[113988432,'#9d634d'],[113988945,'#75696a'],[113988873,'#bfc1c0'],[283440799,'#a0a09b']],
  surfaces:[
   paved(-173163,kratka,[[370.6,-135.3],[373.7,-133.7],[381,-140.6],[378.4,-144]]),
   paved(-173164,kratka,[[390,-124.9],[394,-122.7],[403.9,-128.5],[401.2,-132.3]]),
  ],
  trees:[[364,-114,4.2,false],[399,-109,4.8,false]],
 }),
 section('Nová · východní řadová zástavba',[nova,vyhlidka],{
  flatRoofs:[55935903,55935895,55935908],
  roofTones:[[55935908,'#b8b8b4'],[113988841,'#756b63'],[113989383,'#a16550'],[55935904,'#965e47'],[55935900,'#816c62'],[55935901,'#95634f'],[55935903,'#a5a4a0'],[55935895,'#b3b0ac'],[55935913,'#98634e']],
  surfaces:[
   paved(-173165,nova,[[419,38.3],[424,38.2],[424,33.7],[419,33.8]]),
   paved(-173166,nova,[[449,38],[453,37.9],[453,33.0],[449,33.1]]),
   paved(-173167,nova,[[478,37.1],[483,37],[483,32.5],[478,32.6]]),
   paved(-173168,nova,[[529,36.4],[545.5,35.8],[545.6,39],[529.1,39.6]]),
  ],
  trees:[[484,20,4.1,false],[529,20,4.5,false],[566,53,4.3,false]],
 }),
 section('Nová · západ a obytná smyčka',[nova,loop],{
  roofTones:[[113988513,'#a56a4c'],[113988960,'#7e6560'],[113990090,'#846a5d'],[113988488,'#a57059'],[113990294,'#955f4d']],
  surfaces:[
   paved(-173169,nova,[[290,68.1],[318,58.4],[316.5,55.3],[289,64.7]]),
   paved(-173170,nova,[[337,51.9],[343,49.8],[341.2,45.7],[335.5,47.7]]),
   paved(-173171,nova,[[367,39.8],[372,39.7],[372,42.4],[367,42.5]]),
  ],
  trees:[[328,32,4.5,false],[392,48,3.9,false],[249,49,4.2,false]],
 }),
]
