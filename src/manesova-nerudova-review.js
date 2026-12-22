// Orthophoto ČÚZK and Google Street View, August 2026. Local metres.
// Only visible surfaces and residential access: do not add road graph
// shortcuts between houses or turn unmarked verges into marked parking.
const ner=36932435,man=36932438,has=36932436,zam=27138362
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const nerRoadY=x=>545+(520.2-545)*(x-368.3)/(574.1-368.3)
export const manRoadY=x=>640.3+(602.5-640.3)*(x-398.1)/(586.1-398.1)
const strip=(Y,x0,x1,n0,n1)=>[[x0,Y(x0)+n0],[x1,Y(x1)+n0],[x1,Y(x1)+n1],[x0,Y(x0)+n1]]
const surface=(id,ring,k='paved',joinRoads)=>({id,k,ring,...(joinRoads?{joinRoads}: {})})
const hedge=(Y,x0,x1,n,width=.75,height=1.1)=>({pts:[[x0,Y(x0)+n],[x1,Y(x1)+n]],width,height})
const walk=(Y,x0,x1,n,width)=>({pts:[[x0,Y(x0)+n],[x1,Y(x1)+n]],width,style:'paved'})
const pavedDrive=(id,Y,x,w,near,far,road)=>surface(id,strip(Y,x-w/2,x+w/2,near,far),'paved',road?[road]:undefined)
const cubic=(P,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])})
function parkingRow(id,Y,x0,x1,offset,color='brick'){
 const a=[x0,Y(x0)+offset],b=[x1,Y(x1)+offset],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],v=[-u[1],u[0]]
 const at=(d,n)=>[a[0]+u[0]*d+v[0]*n,a[1]+u[1]*d+v[1]*n]
 const half=color==='road'?1.48:1.27
 const bays=Array.from({length:Math.floor(L/5.65)+1},(_,i)=>[...at(i*5.65,0),Math.atan2(dy,dx)])
 return {id,bays,color,ring:[at(-2.6,-half),at(L+2.6,-half),at(L+2.6,half),at(-2.6,half)]}
}
// Red/grey longitudinal lane on the north of Nerudova, with actual driveway
// gaps and no marked bays at entrances or immediately in the junction.
export const manNerParking=[
 parkingRow(-173282,nerRoadY,381.5,387.2,-4.25,'brick'),
 parkingRow(-173283,nerRoadY,399.4,405.6,-4.25,'brick'),
 parkingRow(-173284,nerRoadY,414.7,420.3,-4.25,'grey'),
 parkingRow(-173285,nerRoadY,431.8,437.4,-4.25,'brick'),
 parkingRow(-173286,nerRoadY,447.4,453.0,-4.25,'grey'),
 parkingRow(-173287,nerRoadY,473.2,478.8,-4.25,'brick'),
 parkingRow(-173288,nerRoadY,484.0,489.6,-4.25,'grey'),
 parkingRow(-173289,nerRoadY,509.0,520.3,-4.25,'grey'),
 parkingRow(-173290,nerRoadY,535.0,546.3,-4.25,'brick'),
 parkingRow(-173291,nerRoadY,556.8,556.8+.01,-4.25,'grey'),
 // Mánesova has no dedicated parking lane. The cars use its continuous
 // asphalt edge beside the gardens. A narrower clear travel strip and
 // matching asphalt shoulders model that observed arrangement, without
 // placing stationary cars on the simulated route.
 parkingRow(-173323,manRoadY,475.0,475.01,3.55,'road'),
 parkingRow(-173324,manRoadY,510.7,527.8,3.55,'road'),
 parkingRow(-173325,manRoadY,564.3,570.4,3.55,'road'),
]
// Actual roadside parking observed on the tree side of Zámecká in Street
// View. The paved shoulder is not a new official parking lot. Samples are
// placed beyond the driving edge and omitted if collision checks reject them.
const zX=y=>368.3+(398.1-368.3)*(y-545)/(640.3-545)
const atZ=y=>[zX(y)-5.55,y+1.73]
const zA=atZ(607.0),zB=atZ(633.0),zD=[zB[0]-zA[0],zB[1]-zA[1]],zL=Math.hypot(...zD),zU=zD.map(n=>n/zL),zV=[-zU[1],zU[0]]
const zP=(d,n)=>zA.map((v,k)=>v+zU[k]*d+zV[k]*n)
manNerParking.push({id:-173292,color:'grey',ring:[zP(-2.55,-1.45),zP(zL+2.55,-1.45),zP(zL+2.55,1.45),zP(-2.55,1.45)],bays:Array.from({length:5},(_,i)=>[...zP(i*5.8,0),Math.atan2(zU[1],zU[0])])})
export const manNerRoadWidths=new Map([[man,4.1]])
export const manNerParkingColors=new Map(manNerParking.map(o=>[o.id,o.color]))
export const manNerPavers=new Set([708046152,708046153])
export const manNerPavedAprons=new Set([-173296,-173297,-173298,-173299,-173300,-173301,-173302,-173303,-173304,-173305,-173306,-173307,-173308,-173309,-173310,-173311,-173312,-173313,-173314,-173315,-173316,-173317,-173318,-173319,-173320])
export const manNerArcs=[
 // North-east and south-east fillets of Nerudova where it meets Zámecká.
 surface(-173293,[[370.6,533.9],[373.7,541.0],[383.6,539.8],[383.9,542.3],...cubic([[383.9,542.3],[377.0,543.2],[373.1,541.0],[370.6,533.9]]).slice(1)],'paved',[zam,ner]),
 surface(-173294,[[371.2,546.8],[382.3,545.9],[382.7,548.4],...cubic([[382.7,548.4],[376.1,549.1],[374.4,552.4],[376.2,558.0]]).slice(1),[373.8,558.8],[370.6,548.8]],'paved',[zam,ner]),
 surface(-173295,[[400.4,635.8],[410.0,634.2],[410.3,636.8],...cubic([[410.3,636.8],[404.7,637.9],[402.8,640.2],[404.0,646.2]]).slice(1),[401.3,646.7],[399.1,639.4]],'paved',[zam,man])
]
export const manNerReview=[
 section('Nerudova · od Zámecké, podélná stání',[ner,zam],{
  surfaces:[manNerArcs[0],manNerArcs[1],
   // Grey driveway connections interrupt the coloured parking strip.
   pavedDrive(-173296,nerRoadY,394,5,-2.75,-7.3,ner),
   pavedDrive(-173297,nerRoadY,410.4,3.8,-2.75,-6.8,ner),
   pavedDrive(-173298,nerRoadY,424.9,4.0,-2.75,-7.0,ner),
   pavedDrive(-173299,nerRoadY,443.3,3.8,-2.75,-7.2,ner)
  ],
  walks:[walk(nerRoadY,375.6,462.0,3.85,1.75),walk(nerRoadY,378.5,423.3,-6.15,1.25)],
  hedges:[hedge(nerRoadY,398.5,407.4,-7.2,.7,.85),hedge(nerRoadY,437.4,441.4,-7.1,.7,.85)],
  roofTones:[[113989243,'#9b6b50'],[113990267,'#bb8059'],[113989115,'#d0cdca'],[113989760,'#a25d47']],
  flatRoofs:[113989115],
 }),
 section('Nerudova · k J. Haška, chodníky a předzahrádky',[ner,has],{
  surfaces:[
   pavedDrive(-173300,nerRoadY,464.0,3.9,-2.75,-7.0,ner),
   pavedDrive(-173301,nerRoadY,494.0,5.3,-2.75,-7.3,ner),
   pavedDrive(-173302,nerRoadY,529.0,3.5,-2.75,-6.7,ner),
   pavedDrive(-173303,nerRoadY,552.0,3.5,-2.75,-6.8,ner),
   pavedDrive(-173304,nerRoadY,460.7,3.8,2.65,7.2,ner),
   pavedDrive(-173305,nerRoadY,494.7,3.1,2.65,7.0,ner),
   pavedDrive(-173306,nerRoadY,550.8,3.6,2.65,5.3,ner),
  ],
  walks:[walk(nerRoadY,462.0,568.9,3.85,1.75),walk(nerRoadY,470.0,554.2,-6.15,1.25)],
  hedges:[hedge(nerRoadY,495.5,499.3,5.9,.8,1.2),hedge(nerRoadY,525.5,532.0,5.7,.85,1.3),hedge(nerRoadY,550.6,557.2,5.8,.85,1.35),hedge(nerRoadY,555.8,565.0,-7.0,.8,.9)],
  roofTones:[[113989695,'#895c46'],[113990219,'#8e775e'],[113988550,'#91513d'],[113989300,'#b37551'],[113988773,'#a85742'],[113989044,'#a25943']],
  trees:[[529.2,516.9,2.5,false],[566.3,509.8,3.1,false]]
 }),
 section('Mánesova · západní zahrady a jednotlivé nájezdy',[man,zam],{
  surfaces:[
   // No continuous sidewalk: grass verges and individual paver driveways
   // confirmed by street-level imagery at Mánesova 2.
   pavedDrive(-173307,manRoadY,410.5,3.8,-2.7,-6.7,man),
   pavedDrive(-173308,manRoadY,432.8,3.8,-2.7,-6.2,man),
   pavedDrive(-173309,manRoadY,441.1,3.5,-2.7,-7.0,man),
   pavedDrive(-173310,manRoadY,459.1,4.0,-2.7,-6.8,man),
   pavedDrive(-173311,manRoadY,477.8,4.0,-2.7,-7.0,man),
   pavedDrive(-173312,manRoadY,439.0,3.2,2.7,7.2,man),
   pavedDrive(-173313,manRoadY,459.4,3.0,2.7,6.6,man),
   pavedDrive(-173314,manRoadY,482.6,4.6,2.7,4.45,man)
  ],
  hedges:[hedge(manRoadY,417.3,427.4,-5.7,.75,1.1),hedge(manRoadY,445.8,453.8,-5.8,.75,.9),hedge(manRoadY,470.7,479.2,6.3,.8,1.15)],
  flatRoofs:[113989515],
  roofTones:[[113988899,'#a67d5f'],[113989502,'#aa6549'],[113989151,'#af7954'],[113989515,'#cccdce']],
  trees:[[423.2,629.0,3.0,false],[449.1,624.5,2.8,false]]
 }),
 section('Mánesova · u Haškovy, zahrady a přístupy',[man,has],{
  surfaces:[
   pavedDrive(-173315,manRoadY,501.5,4.0,-2.7,-6.5,man),
   pavedDrive(-173316,manRoadY,510.7,5.0,-2.7,-7.3,man),
   pavedDrive(-173317,manRoadY,542.0,3.5,-2.7,-7.1,man),
   pavedDrive(-173318,manRoadY,560.9,4.2,-2.7,-7.2,man),
   pavedDrive(-173319,manRoadY,539.0,3.4,2.7,8.0,man),
   pavedDrive(-173320,manRoadY,545.5,3.0,2.7,6.2,man)
  ],
  hedges:[hedge(manRoadY,501.4,507.4,6.0,.85,1.3),hedge(manRoadY,530.6,537.3,6.0,.8,1.2),hedge(manRoadY,558.0,574.5,6.2,.85,1.2),hedge(manRoadY,554.4,562.0,-5.8,.75,.9)],
  roofTones:[[113989476,'#49515c'],[113989576,'#b26845'],[113990035,'#ad6a4d'],[113989465,'#4a5056'],[113988915,'#87574b'],[113988667,'#987456'],[113988802,'#92543e'],[113989186,'#a56149']],
  trees:[[510.2,626.8,3.2,false],[565.0,618.8,3.4,false]]
 }),
 section('Zámecká · mezi Nerudovou a Mánesovou',[zam,ner,man],{
  surfaces:[manNerArcs[2],
   // Existing frontage driveways on the east side of Zámecká.
   surface(-173321,[[380.2,568.4],[386.0,566.6],[387.0,569.4],[381.3,571.2]]),
   surface(-173322,[[389.1,595.6],[392.5,594.5],[393.2,596.9],[389.8,598.0]]),
  ],
  roofTones:[[113990223,'#a8644d'],[113989458,'#a86547']],
  trees:[]
 })
]
// Two storeys observed on the corner house from actual Zámecká panorama.
export const manNerHouseProfile=new Map([[113989243,{kind:'residential',levels:2,H:6.7,color:'#b3a78a',roofColor:'#9b6b50',flat:false}]])
