import {mix} from './palette.js'
// Aug 2026 Street View and ČÚZK orthophoto. The Bártova lower hill
// has one southern paved sidewalk, gardens north, and private driveways.
const bart=366767628,pod=171983989,upper=283440847,cycle=1274399589,west=1370663844,bo=36932447,kr=171983112
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-173801
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
const walk=(pts,width=1.6)=>({pts,width,style:'paved'})
const hedge=(pts,width=.85,height=1.10)=>({pts,width,height})
export const bartovaPavedWalk=new Set([cycle])
export const bartKostelReview=[
 section('Bártova · od Podkostelního náměstí',[bart,west,1370663847,784328456,pod,cycle],{
  surfaces:[
   {id:-173890,k:"paved",ring:[[236,-57],[240,-62],[245,-66],[251,-68],[251.2,-68.0],[252.65,-58.1],[251,-50.5],[247.6,-50.4],[247.3,-60.6],[243,-62],[238,-56]],joinRoads:[bart,west]},
   // Private forecourt below the two-storey corner house and north side
   // of the junction. Existing roundabout crossing remains untouched.
   paved([[225.0,-57.0],[226.703,-58.703],[226.692,-58.714],[226.299,-59.613],[219.0,-66.0],[214.0,-69.0],[210.0,-65.0],[216.0,-59.0]],west,pod),
   paved([[247.684,-78.789],[243.726,-76.151],[244.261,-75.08],[244.28,-74.989],[244.25,-74.901],[244.18,-74.839],[242.5,-73.999],[244.0,-71.0],[249.0,-73.0],[258.0,-78.0],[258.0,-82.0],[248.93,-79.279],[248.863,-79.231]],bart),
   paved([[273.0,-82.0],[272.207,-85.171],[268.55,-84.275],[266.0,-83.0],[258.0,-80.0],[261.0,-77.0],[267.0,-80.0]],bart),
   paved([[267.512,-57.259],[267.426,-57.222],[267.177,-57.186],[267.0,-54.0],[282.0,-57.0],[280.0,-62.0],[278.0,-72.0],[272.0,-73.0],[268.0,-72.0],[267.295,-59.316],[267.578,-57.427],[267.567,-57.334]],bart),
   paved([[307.626,-72.589],[302.0,-75.0],[295.0,-75.0],[295.0,-73.93]],bart),
  ],
  roofTones:[[113989158,'#9b644e'],[113990213,'#86796e'],[283440809,'#9c6d59'],[283440812,'#947862'],[113989563,'#947858'],[113988600,'#a64836']],
 }),
 section('Pod Kostelem · příjezd a horní cesta',[pod,upper,bart],{
  // Retain narrow service road and path on hillside; not a modern street.
  surfaces:[
   gravel([[246.126,-96.356],[246.126,-96.446],[246.171,-96.525],[246.248,-96.572],[248.0,-97.102],[248.0,-98.0],[239.0,-94.0],[234.0,-90.0],[236.0,-87.0],[241.0,-90.0],[246.706,-94.076]],pod),
   paved([[262,-101],[267,-105],[269,-101],[268,-97],[262,-97]],pod),
   paved([[291.124,-109.837],[291.56,-112.366],[289.0,-112.0],[284.0,-109.0],[285.0,-105.0],[289.832,-104.517]],upper),
   gravel([[319,-130],[322,-134],[325,-132],[325,-126],[321,-123]],upper),
  ],
  trees:[[249,-114,7,false],[263,-116,6,false],[306,-135,6,false],[289,-164,8,false],[225,-165,8,false],[316,-151,8,false]],
  roofTones:[[283440814,'#986b55'],[113988705,'#9d7054'],[283440807,'#b17f5a'],[283440811,'#9e7b5c']],
 }),
 section('Bártova · střední stoupání',[bart,cycle,283440781],{
  surfaces:[
   paved([[322,-81],[330,-80],[338,-78],[338,-76],[329,-77],[320,-79]],bart),
   paved([[340,-81],[350,-83],[356,-81],[356,-78],[347,-79],[340,-78]],bart),
   paved([[325,-71],[331,-70],[329,-61],[326,-52],[321,-52],[323,-61]],bart),
   paved([[375.877,-54.169],[374.977,-48.969],[374.938,-48.884],[374.86,-48.83],[374.766,-48.823],[371.157,-49.516],[369.0,-47.0],[359.0,-44.0],[356.0,-40.0],[368.0,-40.0],[377.0,-45.0],[381.0,-51.0],[385.0,-62.0],[379.0,-63.0],[375.216,-54.486],[375.737,-54.376],[375.819,-54.335],[375.87,-54.26]],bart),
   paved([[426,-100],[432,-105],[436,-101],[435,-95],[429,-94]],283440781),
  ],
  trees:[[381,-90,6,false],[392,-82,7,false],[407,-78,7,false],[416,-73,6,false],[426,-70,6,false],[438,-66,7,false],[447,-63,6,false],[460,-57,7,false],[474,-53,7,false],[483,-47,6,false]],
  roofTones:[[113989364,'#967456'],[113989798,'#a07e67'],[113989379,'#9e785f'],[113989644,'#9b755a'],[113989136,'#757975'],[113988761,'#94745b']],
  hedges:[hedge([[339.106,-66.224],[344.0,-65.0]]),hedge([[361.0,-60.0],[363.448,-59.388]])],
 }),
 section('Bártova · zatáčka k Boční',[bart,cycle,bo,283440781],{
  surfaces:[
   paved([[494,-23],[500,-22],[499,-17],[494,-16],[491,-19]],bart),
   paved([[510,-15],[515,-14],[516,-5],[512,-2],[509,-7]],bart),
   paved([[535,1],[540,4],[535,11],[531,20],[528,20],[530,10]],bart),
   paved([[546.112,-35.18],[546.2,-35.15],[549.671,-32.836],[554.0,-35.0],[550.0,-39.0],[545.0,-36.0],[541.0,-31.0],[542.584,-30.05],[545.95,-35.1],[546.02,-35.161]],283440781),
  ],
  trees:[[488,-56,6,false],[496,-51,7,false],[506,-45,6,false],[514,-40,6,false],[522,-38,5,false],[531,-35,7,false],[558,-13,6,false],[564,-8,6,false],[571,1,7,false],[584,15,6,false]],
  roofTones:[[412609096,'#796b5e']],
 }),
 section('Bártova · u Boční, Střední a Krejčího',[bart,bo,kr,283440834],{
  // The actual southern path continues along the curve towards the
  // existing chestnut/stairway and apartment access. No extra crossing.
  walks:[walk([[582.461,36.024],[590.5,42.4],[597.7,48.2],[603.583,53.747]],1.65),walk([[607.999,57.245],[627.9,72.0],[654.3,86.3],[665.0,91.0],[674.2,94.3],[677.894,94.792]],1.65)],
  surfaces:[
   // No separate paved rectangle at 615,56: the actual curb is continuous.
   // Preserve the IDs of the two unrelated surveyed surfaces.
   {id:-173820,k:'paved',ring:[[633.957,92.739],[635.0,93.0],[639.0,87.0],[635.0,85.0],[631.218,91.618]],joinRoads:[bart]},
   {id:-173821,k:'cleared',ring:[[680,67],[684,66],[695,69],[698,75],[695,79],[688,74]],joinRoads:[bart]},
  ],
  hedges:[hedge([[630.207,62.975],[646.0,72.0],[657.0,77.0]],.95,1.25)],
  trees:[[620,45,7,false],[638,53,7,false],[650,60,6,false],[661,67,7,false],[671,74,6,false],[681,79,6,false]],
  roofTones:[[55935920,'#95765b'],[55935921,'#a36b53']],
 }),
]
export const bartKostelPaves=new Set(bartKostelReview.flatMap(s=>s.surfaces.filter(z=>z.k==='paved').map(z=>z.id)))
// North-side facade as seen from Bártova 2: two visible storeys above
// the retaining wall; panel array on the one-storey yellow Bártova 3 row.
export const bartKostelStyles=[
 [113988424,['#d9c68e','#876c56',2,6.1,'house']],
 [113988600,['#e2ca90','#a64a38',1,3.35,'house']],
]
export const bartKostelSolarId=113988600
export const bartKostelWall={a:[229.3,-66.05],b:[239.5,-73.05],height:1.75,word:'ZÁMEK'}
export function drawBartKostelWall(a){
 const {point,c,s,t,P,line,poly,add,visible}=a,{a:A,b:B,height,word}=bartKostelWall
 const m=A.map((v,i)=>(v+B[i])/2),L=Math.hypot(B[0]-A[0],B[1]-A[1])
 if(!visible(...point(...m),L*s)||s<.65)return
 const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
 add(point(...m)[1],()=>{
  poly([p(0,0),p(1,0),p(1,height),p(0,height)],mix('#c7b695',P.shadow,.16+t*.25),mix('#8c8473',P.shadow,.2),.12*s)
  line([p(0,height),p(1,height)],mix('#686b63',P.snow,.33),.24*s)
  const lo=p(0,.15),hi=p(0,height),right=p(1,.15)
  if(right[0]>lo[0]&&s>1.3){
   // Text is on the wall face, not a floating label. The actual photo
   // shows a right-pointing arrow before the word.
   c.save();c.transform((right[0]-lo[0])/L,(right[1]-lo[1])/L,(lo[0]-hi[0])/(height-.15),(lo[1]-hi[1])/(height-.15),lo[0],lo[1])
   c.fillStyle=mix('#23272b',P.shadow,t*.18);c.textAlign='left';c.textBaseline='alphabetic';c.font='bold 1.14px Arial,sans-serif';c.fillText('➜ '+word,.8,-.25,L-1.6);c.restore()
  }
 })
}
export function paintBartKostelSolar(a,b){
 if(b.id!==bartKostelSolarId||!b.order||a.s<1.1)return
 const face=b.order.find(f=>f.indices.length===4&&[0,1,4,5].every(i=>f.indices.includes(i)))
 if(!face)return
 const [xyz]=b.roofData,vertex=i=>[xyz[i*3]/10,xyz[i*3+1]/10,xyz[i*3+2]/10]
 const [A,B,C,D]=[0,1,5,4].map(vertex),blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const at=(u,v)=>{const [x,y,z]=blend(blend(A,B,u),blend(D,C,u),v);return a.point(x,y,b.H+.735*z+.06,b.base)}
 a.paint(face.key3d,()=>{
  for(let i=0;i<10;i++)for(let j=0;j<2;j++){
   const u=.13+.072*i,v=.12+j*.37
   a.poly([at(u,v),at(u+.066,v),at(u+.066,v+.34),at(u,v+.34)],mix('#364d67',a.P.shadow,a.t*.25),'#a2b3c0',.045*a.s)
  }
 })
}
// North wing under the tiled hip; south wing is a lower flat-roofed extension.
export const freitagMain=[[251.6,-68.2],[265.5,-70.1],[267.4,-57.4],[253.3,-55.47]]
export const freitagLow=[[253.3,-55.47],[259.1,-56.2],[260.4,-47],[263.5,-47.3],[263.7,-43.8],[255.2,-43.2]]
export const freitagAnnexSpec=['#e9e9e2','#79716a',1,3.55,'bartova-annex']
export function drawFreitagCanopy(a){
 const {point,cam,visible,s,poly,line,add,P}=a
 if(!visible(...point(251,-52),25*s))return
 const base=cam.height(253.3,-56)
 const ring=[[251.8,-65.8],[248.0,-65.3],[249.8,-47.9],[253.7,-48.3]]
 const p=(i,z)=>point(...ring[i],z,base)
 add(point(249,-48)[1],()=>{
  poly(ring.map((_,i)=>p(i,0.22)),mix('#b4a899',P.snow,.32),'#985742',.10*s)
  for(const [u,v] of [[1,2],[2,3]]){const A=ring[u],B=ring[v],q=(t,z)=>point(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,z,base)
   line([q(0,1.0),q(1,1.0)],'#79503c',.10*s);for(let i=0;i<=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/.55);i++){let t=i/Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/.55);line([q(t,.22),q(t,1.0)],'#79503c',.07*s)}}
  for(const i of [1,2])line([p(i,.22),p(i,2.4)],'#8b5140',.18*s)
  poly([p(0,2.85),p(1,2.4),p(2,2.4),p(3,2.85)],mix('#795b4e',P.snow,.30),'#62463a',.14*s)
 })
}
