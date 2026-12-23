// Orthophoto ČÚZK, 23.12.2026. Street axes, existing church model,
// roundabout, parking, gates and pedestrian graph are preserved.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-181501
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
export const centerInfillReview=[
 section('Pod Kostelem · farní dvůr a západní park',[283440836,283440842,299638901],{
  // Keep the open gravel/light concrete courtyard distinct from its lawn,
  // and do not invent parking stalls in the parish grounds.
  surfaces:[
   paved([[219.0,-136.0],[218.0,-141.0],[213.076,-141.0],[213.376,-139.639],[213.372,-139.546],[213.322,-139.467],[213.239,-139.424],[207.0,-138.029],[207.0,-127.0],[213.0,-124.0],[220.0,-126.0]])],
  trees:[[178,-196,6,false],[184,-183,6,false],[195,-202,7,false],[194,-166,7,false],[187,-152,6,false],[202,-151,7,false]],
  roofTones:[[113988640,'#8e7967'],[113989427,'#8c7c75'],[113988658,'#a47958'],[113988925,'#977c64'],[113988775,'#767a7b'],[113990325,'#9b795a'],[113989510,'#a48d77']],
 }),
 section('Kostel sv. Prokopa · chrám a východní pěší přístup',[283440839,283440847,36932447],{
  // Visible crowns on grass (not their dark cast shadows), leaving the paved
  // historic approach and church/chapel structural model unchanged.
  trees:[[269,-206,6,false],[280,-197,7,false],[317,-196,7,false],[333,-186,7,false],[258,-182,6,false],[305,-148,7,false]],
  roofTones:[[283440803,'#94795c']],
 }),
 section('Podkostelní náměstí · schody a pěší okolí kruhového objezdu',[283440831,299638908,259130850,259130857],{
  // Existing island geometry and all crossings are retained.
  // Low planted ring on the central island visible in orthophoto.
  hedges:[{pts:Array.from({length:29},(_,i)=>[184.3+4.4*Math.cos(i*Math.PI/14),-34.4+4.4*Math.sin(i*Math.PI/14)]),width:.55,height:.48}],
  trees:[[232,-30,6,false],[159,-58,3,false]],
  roofTones:[[113989839,'#8c827b'],[273805430,'#a5947a']],
 }),
 section('Nové Město · východní strana a spojení',[299638918,437497581,437497580,784325666],{
  surfaces:[
   paved([[211.418,135.691],[211.177,137.032],[211.138,137.116],[211.062,137.169],[210.969,137.177],[207.901,136.648],[205.844,139.734],[217.092,140.277],[216.0,137.0]],784325666)],
  trees:[[205,53,4,false],[205,66,5,false],[208,94,5,false],[236,99,5,false],[222,106,5,false],[239,115,6,false]],
  roofTones:[[113989069,'#8d7b69'],[113989692,'#a27559'],[113989121,'#99725b'],[113989479,'#8b8582'],[113988576,'#97765e']],
 }),
 section('Na Plese · horní příjezd a zahrady',[282567254,282550063,282567263],{
  // Private access on the hillside; not new public parking.
  surfaces:[
   paved([[83,252],[86,248],[91,248],[96,251],[94,254],[88,255]],282567254,282550063)],
  trees:[[88,220,4,false],[105,225,4,false],[112,241,6,false],[25,236,4,false]],
  roofTones:[[113989326,'#76777b'],[113988538,'#a86444']],
 }),
 section('Centrum · západní břeh pod železniční tratí',[503949243,503949244,-170418],{
  surfaces:[
   gravel([[-139,-143],[-123,-143],[-116,-138],[-116,-132],[-122,-132],[-126,-138],[-139,-138]])],
  trees:[[-197,-231,7,false],[-204,-215,6,false],[-150,-144,5,false],[-129,-150,6,false]],
  roofTones:[[113988815,'#9b8c80'],[113989422,'#7c7976'],[113989434,'#866854'],[113990222,'#9f826b'],[113988987,'#8b7059']],
 }),
 section('Centrum · severní zástavba u řeky',[1047863486,1047863487],{
  // Gravel work apron to the east of the upper factory block.
  surfaces:[
   gravel([[-79,-192],[-67,-192],[-67,-169],[-70,-166],[-82,-166],[-84,-171]])],
  trees:[[-91,-135,4,false],[-99,-129,4,false],[-99,-123,3,false],[-22,-130,7,false],[-7,-134,6,false],[-39,-132,5,false]],
  roofTones:[[113988704,'#ad7356'],[113989087,'#a97559'],[113989314,'#97664b'],[113989948,'#807f79']],
 }),
 section('Tyršova · západní dvory podél kolejí',[1454405228,1454405229,1454405230,437501973],{
  // Connect the already mapped service aisle to the observed hard apron
  // at the west side of the school; existing gym and library walls stay.
  surfaces:[
   paved([[-206.0,115.0],[-205.0,105.0],[-205.121,104.393],[-208.308,103.823],[-208.365,103.811],[-215.865,102.211],[-216.571,101.884],[-216.922,101.457],[-218.0,109.0],[-215.0,115.0]],1454405228,1454405229)],
  trees:[[-207,78,6,false],[-219,60,6,false],[-204,60,5,false],[-225,153,6,false]],
  roofTones:[[1330868146,'#a7a9a9'],[113988507,'#a54e3f'],[113989001,'#a5a39a'],[481032006,'#8b8581'],[868696212,'#9d887a'],[481032007,'#b56548']],
 }),
 section('Tyršova · jižní dvory a vstupy',[1454405232,1454405231,437501978],{
  // The actual concrete court between the residential and service wings.
  surfaces:[
   paved([[-184.0,239.0],[-184.0,243.0],[-177.0,246.0],[-172.704,246.0],[-171.249,238.0],[-179.0,238.0]])],
  trees:[[-233,228,5,false],[-239,246,6,false],[-226,275,4,false],[-186,218,5,false]],
  roofTones:[[113989188,'#b1b2ad'],[113990212,'#b2b5b2'],[113989678,'#b38b62'],[113989649,'#8c7967'],[481032008,'#cccac3'],[113989199,'#9ea29d'],[113988676,'#b8b8b2'],[113989075,'#9a735c'],[113989296,'#99725b'],[113988688,'#967862'],[113990061,'#9c7d61'],[113989102,'#a17a5b']],
 }),
 section('Pod zámkem · západní břeh a přístup od Na Plese',[1454405242,1454405243,282567257],{
  // The visible paved/gravel turning apron is not a new parking lot.
  surfaces:[
   gravel([[-159.96,406.917],[-157.997,424.0],[-142.0,424.0],[-137.0,418.0],[-137.0,408.0],[-140.0,401.0],[-149.0,397.0],[-160.0,396.0],[-160.794,398.184]],1454405242)],
  trees:[[-132,346,5,false],[-171,373,7,false],[-170,400,7,false]],
  roofTones:[[113989749,'#886a53'],[113988856,'#9e7b5d']],
 }),
]
