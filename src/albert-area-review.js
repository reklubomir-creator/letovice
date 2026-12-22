import {mix} from './palette.js'
// The current street panorama is authoritative for the recently cleared Bytex
// site. The older ČÚZK ortho is used only for surviving surfaces and footprints.
const street=36932431,turn=36932432,yard=1047863487,square=69728072
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
const p=(id,ring,joinRoads)=>({id,k:'paved',ring,...(joinRoads?{joinRoads}:{})})
export const albertAreaPaves=new Set([-173410,-173411,-173412,-173413,-173414,-173415,-173416,-173417,-173418,-173419,-173420,-173442])
// Actual west-side longitudinal positions in three separated red/grey paver
// groups. Do not model a car across the gate at y=-108.
export const albertWestParking=[
 {id:-173421,ring:[[56.6,-105],[59.55,-105],[59.52,-85.7],[56.55,-85.7]],bays:[[58.0,-101.7,Math.PI/2],[58.0,-95.4,Math.PI/2],[58.0,-89.1,Math.PI/2]]},
 {id:-173422,ring:[[56.6,-83.9],[59.45,-83.9],[59.4,-75.5],[56.55,-75.5]],bays:[[58.0,-79.6,Math.PI/2]]},
 {id:-173423,ring:[[56.7,-124.9],[59.8,-124.9],[59.8,-114.4],[56.7,-114.4]],bays:[[58.1,-119.5,Math.PI/2]]}
]
export const albertParkingPavers=[[65.38,-98.1],[71.12,-98.1],[71.05,-71],[65.32,-71]]
export const albertPaverDividers=Array.from({length:10},(_,i)=>[[65.38,-98.06+2.99*i],[71.09,-98.06+2.99*i]])
// Mapped rows of established trees along the divided state road, visually
// corroborated by ČÚZK. These positions are on the two roadside grass strips.
export const albertBoulevardTrees=[
 [100.1,-219,6.1],[105.2,-208,6.0],[110.3,-197,6.0],[115.7,-185.5,6.3],[121.0,-174,6.4],[124.9,-163,6.1],[128.5,-152,5.8],
 [123.2,-212,5.7],[128.4,-200,5.8],[133.6,-188,6.2],[138.9,-176,6.0],[144.1,-164,5.7],[148.4,-154,5.5]
]
// The old aerial still shows the factory hall after which the mapping
// network retained a service loop. Omit its visual border on cleared land.
export const albertOldFactoryLoop=new Set([1047863486])
export const albertCourtPavement=[[10.1,-124.9],[55.2,-124.9],[55.2,-80.0],[39.7,-79.2],[32.4,-82.3],[23.2,-78.2],[12.1,-79.9],[9.2,-88.5],[10.0,-95.0]]
export const albertStreetFence=[
 {a:[55.9,-124],b:[55.9,-113],kind:'wall'},
 {a:[55.9,-104.5],b:[55.9,-100],kind:'wall'},
 {a:[55.9,-113],b:[55.9,-104.5],kind:'gate'},
]
// Two August 2026 panos show both faces of the locker site:
// north row faces the internal aisle; AlzaBox is opposite it beside the
// street-side yellow fence, with the doors facing IN (north), back to road.
// The separate Z-BOX is on the narrow grass strip in front of AK Elektro.
const lockerRect=(x,y,w,d)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
const laneLocker=(x,y,w,d)=>lockerRect(x,y,w,d).map(([X,Y])=>[X,Y-.12*(X-x)])
export const albertParcelLockers=[
 {id:-173430,label:'PPL',x:78.5,w:4.15,color:'#e6e9e9',accent:'#244884',front:2},
 {id:-173431,label:'DHL',x:82.8,w:2.5,color:'#dddcd9',accent:'#e5b83f',front:2},
 {id:-173432,label:'DPD',x:85.5,w:2.3,color:'#d9dce0',accent:'#b84450',front:2},
 {id:-173433,label:'GLS',x:88.1,w:2.15,color:'#cce1d6',accent:'#305982',front:2},
 {id:-173434,label:'One Box',x:93.7,w:4.1,color:'#344f3c',accent:'#1e4935',front:2},
].map(o=>({...o,ring:lockerRect(o.x,-137.65,o.w,1.05)})).concat([
 {id:-173439,label:'AlzaBox',w:4.8,color:'#bec3c2',accent:'#43803f',front:0,ring:laneLocker(73.1,-133.7,4.8,1.2)},
 {id:-173440,label:'Balíkovna',w:2.45,color:'#e6e5e2',accent:'#e2b43b',side:'#343638',front:2,ring:laneLocker(70.25,-133.65,2.45,1.1)},
 {id:-173441,label:'Zásilkovna Z-BOX',w:4.4,color:'#e5e5e3',accent:'#e6e5e3',labelColor:'#be4238',front:1,ring:lockerRect(56.13,-150.7,1.04,4.4)},
])
// Four adjacent corrugated garages on the gravel plot north of Stolmat:
// the old ortho shows individual roofs, August panorama confirms the row
// survives. The fronts face the gravel yard rather than the state highway.
export const albertMetalGarages=[
 [[76.76,-196.8],[80.00,-197.44],[80.84,-191.8],[77.60,-191.0]],
 [[80.88,-197.6],[84.32,-198.24],[85.20,-192.56],[81.68,-191.92]],
 [[85.00,-198.44],[88.40,-199.08],[89.32,-193.36],[86.00,-192.72]],
 [[89.28,-199.20],[92.72,-199.84],[93.80,-194.04],[90.36,-193.24]],
].map((ring,i)=>({id:-173435-i,ring,front:0}))
export const albertLockerSpec=new Map(albertParcelLockers.map(o=>[o.id,o]))
export const albertGarageSpec=new Map(albertMetalGarages.map(o=>[o.id,o]))
// Street-side actual profile of the premises of Stolmat/360 and KIMEX.
// The existing AK Elektro and Albert bespoke facade renderers stay intact.
export const alberAreaStyles=[
 [113988792,['#b1aa9a','#838584',3,9.0,'ceskobr-commerce']],
 [113988671,['#eee9df','#6f7276',1,5.75,'ceskobr-commerce']],
 [113990244,['#f0e2d5','#a86550',1,3.55,'residential']],
 [113988481,['#c7c1af','#d8d6d3',1,2.85,'utility']],
 [868696184,['#c7c1af','#dad8d4',1,2.85,'utility']],
 [113989472,['#c0b9a9','#a25f4d',1,3.55,'utility']],
 [113989275,['#bcb3a5','#ded8ca',1,3.25,'utility']],
 [113988501,['#ded7c9','#ad624b',1,3.4,'utility']],
 [217203631,['#c7c1b5','#8d7773',1,3.7,'utility']],
]
export function paintAlbertAreaWall(a,b,f,{L,h,shade}){
 if(b.kind==='parcel-locker'||albertGarageSpec.has(b.id)){
  const {s,c,box,P}=a,tint=col=>mix(col,P.shadow,shade)
  a.path(f.outline);c.clip()
  const o=albertLockerSpec.get(b.id)
  if(o){
   box(0,-h,L,h,tint(o.side&&f.j!==o.front?o.side:o.color))
   if(f.j===o.front){
    box(0,-h,L,.28*s,tint(o.accent))
    const cols=Math.max(2,Math.round(o.w/.43)),rows=5
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const w=L/cols,hh=(h-.38*s)/rows
     box(i*w+.035*s,-h+.30*s+j*hh,w-.06*s,hh-.055*s,tint(o.color))
     box((i+1)*w-.06*s,-h+.30*s+j*hh,.045*s,hh,tint('#606e72'))
     box(i*w,-h+.30*s+(j+1)*hh-.045*s,w,.045*s,tint('#606e72'))
    }
    const x=L*.46;box(x,-h*.64,.22*s,.34*s,tint('#243642'))
    if(s>=4){c.fillStyle=o.labelColor??'#f7f6ef';c.font='bold '+(.23*s)+'px sans-serif';c.textAlign='center';c.fillText(o.label,L/2,-h+.22*s,L*.92)}
   }else if(o.label==='AlzaBox'&&f.j===2&&s>=4){
    box(L*.26,-h*.75,L*.48,.30*s,tint('#eff1ef'));c.fillStyle='#47544a';c.font='bold '+(.22*s)+'px sans-serif';c.textAlign='center';c.fillText('AlzaBox',L/2,-h*.75+.23*s,L*.43)
   }
  }else{
   box(0,-h,L,h,tint('#a6adac'))
   if(f.j===0){box(.07*L,-h*.88,.86*L,h*.88,tint('#687273'));box(.09*L,-h*.85,.82*L,h*.85,tint('#8d9797'))}
   for(let i=1;i<Math.max(3,Math.round(f.len/.18));i++){const n=Math.max(3,Math.round(f.len/.18));box(i*L/n,-h,.035*s,h,tint('#7a8584'))}
   box(0,-h,L,.095*s,tint('#566166'))
  }
  return true
 }
 if(b.kind!=='ceskobr-commerce')return false
 const {s,c,box,P}=a,tint=col=>mix(col,P.shadow,shade),pane=tint('#718697'),frame=tint('#e0e1dc')
 a.path(f.outline);c.clip()
 if(b.id===113988792){
   box(0,-h,L,h,tint('#aea99b'));box(0,-.36*s,L,.36*s,tint('#79554a'))
   if(f.j===0){
    for(let i=0;i<6;i++)for(const y of [-.84*h,-.57*h]){
     const w=Math.min(L*.11,1.30*s),x=L*(i+.58)/6
     box(x-w/2,y,w,.67*s,frame);box(x-w/2+.065*s,y+.07*s,w-.13*s,.53*s,pane)
    }
    const door=(x,w,d,col)=>{box(x-w/2,-d,w,d,tint('#d8d4ce'));box(x-w/2+.07*s,-d+.07*s,w-.14*s,d-.13*s,tint(col))}
    door(.12*L,.15*L,2.45*s,'#774e4a');door(.32*L,.058*L,2.02*s,'#c7caca')
    box(.43*L,-1.85*s,.085*L,1.13*s,frame);box(.436*L,-1.77*s,.073*L,.97*s,pane)
    door(.72*L,.19*L,2.65*s,'#77858b')
    for(let i=1;i<4;i++)box(.625*L+i*.0475*L,-2.62*s,.055*s,2.57*s,frame)
    box(.625*L,-1.26*s,.19*L,.065*s,frame)
   }
 }else{
   box(0,-h,L,h,tint('#e9e7da'));box(0,-.42*s,L,.42*s,tint('#ae5848'))
   box(0,-h,L*.17,h,tint('#bf594c'));box(.83*L,-h,L*.17,h,tint('#b85346'))
   if(f.j===7){
    for(const u of [.31,.72]){box(u*L-.8*s,-.68*h,1.60*s,.86*s,frame);box(u*L-.73*s,-.68*h+.06*s,1.46*s,.74*s,pane)}
    box(.42*L,-2.5*s,.22*L,2.5*s,frame)
    for(let i=0;i<3;i++)box((.43+.069*i)*L,-2.40*s,.057*L,2.27*s,tint('#9ba6a5'))
   }else if(f.j===4){
    box(.13*L,-h+.45*s,.37*L,1.0*s,tint('#b95345'))
    if(s>1.8){c.font='bold '+(.5*s)+'px sans-serif';c.textAlign='center';c.fillStyle='#efe9dd';c.fillText('NÁBYTEK KIMEX',.315*L,-h+1.15*s,.35*L)}
    for(const u of [.28,.58]){box(u*L-.75*s,-2.42*s,1.5*s,2.42*s,frame);box(u*L-.67*s,-2.35*s,1.34*s,2.2*s,pane)}
   }
 }
 return true
}
export function paintAlbertAreaFence(a){
 const {point,line,poly,s,P,visible,add}=a
 for(const f of albertStreetFence){
  const A=point(...f.a),B=point(...f.b)
  if(!visible((A[0]+B[0])/2,(A[1]+B[1])/2,20*s))continue
  const h=f.kind==='wall'?1.55:1.75,at=(u,z)=>point(f.a[0]+(f.b[0]-f.a[0])*u,f.a[1]+(f.b[1]-f.a[1])*u,z)
  add(Math.max(A[1],B[1]),()=>{poly([at(0,0),at(1,0),at(1,h),at(0,h)],mix(f.kind==='wall'?'#acaba0':'#735443',P.shadow,.2),P.ink,.07*s)
   for(let i=0;i<=Math.ceil(Math.abs(f.b[1]-f.a[1])/2.3);i++){const u=i/Math.ceil(Math.abs(f.b[1]-f.a[1])/2.3);line([at(u,0),at(u,h+.11)],mix('#8d8a80',P.shadow,.25),.11*s)}
  })
 }
}
export const albertAreaReview=[
 section('Českobratrská · nároží Masarykova náměstí',[street,square],{
  surfaces:[
   p(-173410,[[50.4,-27],[55.2,-53.8],[58.9,-71],[60.1,-70.6],[57.5,-53.1],[52.2,-26.4]], [street,square]),
   p(-173411,[[58.4,-27.9],[61.1,-42],[61.8,-50.4],[64.1,-62.2],[65.6,-62.4],[62.15,-49.9],[61.65,-42],[60.4,-27.9]],[street,square]),
  ],
  roofTones:[[113988419,'#a56550']],
 }),
 section('Českobratrská · Albert, schody a parkovací řada',[street],{
  surfaces:[
    p(-173412,[[56.0,-102.3],[59.7,-102.3],[59.65,-75.5],[56.0,-75.5]],[street]),
    p(-173413,[[65.3,-70.9],[71.0,-70.9],[71.0,-65.7],[67.9,-62.8],[64.6,-63.3]],[street]),
  ],
 }),
 section('Českobratrská · protější dvůr a podélná stání',[street,yard],{
  surfaces:[
    p(-173414,[[55.0,-125.0],[59.75,-125],[59.75,-102.4],[55,-102.4]],[street]),
    p(-173415,[[29.7,-124.3],[54.8,-124.2],[54.8,-116.1],[33.5,-116.1],[29.5,-111.1],[29.7,-105.9],[28.7,-105.9],[28.7,-113.9],[29.7,-113.9]]),
  ],
 }),
 section('Českobratrská · AK Elektro a KIMEX',[street,turn],{
  surfaces:[
   p(-173416,[[57.7,-170.7],[60.0,-170.7],[59.7,-137.7],[57.5,-137.7]],[street,turn]),
   p(-173417,[[65.7,-141.0],[70.7,-142.8],[70.9,-161.6],[67.1,-162.6],[65.7,-158.3]],[street,turn]),
   p(-173418,[[65.8,-133.7],[69.85,-136.9],[70.0,-134.1],[69.95,-131.3],[65.6,-130.2]],[turn,street]),
   p(-173442,[[73.1,-134.0],[77.9,-134.6],[77.9,-136.1],[73.1,-135.52]]),
  ],
  trees:[[68.4,-155.1,2.0,false]],
 }),
 section('Českobratrská · Stolmat a severní oblouk',[street,turn],{
  surfaces:[
   p(-173419,[[58,-198.4],[61,-200.0],[60.6,-172.0],[57.85,-172.0]],[street]),
   p(-173420,[[69.0,-212.1],[74.1,-218.5],[82.4,-219.1],[91.9,-213.5],[96.1,-204.0],[95.2,-200.55],[93.0,-200.15],[76.5,-197.35],[71.4,-200.8],[69.4,-204.0]],[street]),
  ],
  trees:[[75.3,-216.6,5.3,false],[87.0,-219.5,5.8,false],[73.1,-179.0,5.5,false],[103,-194,4.0,false]],
 })
]
