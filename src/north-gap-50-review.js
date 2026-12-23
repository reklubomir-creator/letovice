import {mix} from './palette.js'
// 23.12.2026: selected previously uncovered built-up northern areas, by ČÚZK
// ortho. Preserve the existing road axes, mapped access and building footprints.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-188101
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,asphalt:true,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
export const northGap50Review=[
 section('Pražská · severní výrobní hala u Údolní',[1561880198,1561880199,1561880200,685521469],{
  // Pale roofs, internal apron and service lane. Exclude loading bay and mapped road axes.
  roofTones:[[113997693,'#d7d9d8'],[699055534,'#a89685'],[113997688,'#d9d7d0'],[113997642,'#9b7f6d'],[113997664,'#a2a19a'],[868696178,'#a8a6a4']],
  surfaces:[paved([[-802,-2486],[-796,-2478],[-812,-2465],[-827,-2472],[-820,-2478]],685521469)],
 }),
 section('Pražská · jižní výrobní dvůr u železnice',[685521469,1282706891,1561880195],{
  // Large contiguous hardstand, its NE edge bordered by greenery and service route.
  roofTones:[[113997702,'#d7d8d6'],[113997706,'#d1d1cb'],[113997674,'#c7c7c3'],[113997629,'#c4c6c7'],[113997707,'#b3b0a7'],[113997687,'#9b5b4c'],[260571647,'#a2a49d']],
  surfaces:[paved([[-743,-2401],[-716,-2405],[-680,-2371],[-651,-2350],[-653,-2339],[-668,-2332],[-681,-2339],[-701,-2359],[-722,-2375],[-742,-2390]])],
 }),
 section('Pražská · obytná odbočka čp. 787–788',[113988714,685521470,685521471,47215937],{
  roofTones:[[260571512,'#6d6e6c'],[260571735,'#a88468'],[260571725,'#a67e52'],[260571659,'#9c7450'],[260571618,'#6e6f67'],[260571539,'#52595b']],
  surfaces:[gravel([[-401,-2087],[-392,-2076],[-385,-2071],[-390,-2068],[-401,-2075],[-404,-2081]],685521471,685521470)],
  trees:[[-386,-2110,8,false],[-372,-2096,7,false],[-348,-2091,8,false],[-327,-2085,8,false]],
 }),
 section('Pražská · horní řada novostaveb',[685521471,685521472],{
  roofTones:[[260571591,'#676b6c'],[260571564,'#424d59'],[260571568,'#b77f57'],[260571545,'#555a5f']],
  surfaces:[gravel([[-229,-2020],[-222,-2019],[-210,-2016],[-215,-2007],[-224,-2009]],685521472),paved([[-135,-2054],[-131,-2053],[-131,-2044],[-135,-2042]],685521472)],
  trees:[[-239,-2042,7,false],[-185,-2035,5,false],[-204,-2000,5,false]],
 }),
 section('Pražská · jižní řada novostaveb',[685521471,685521472,1506575932],{
  roofTones:[[1296443764,'#8f443d'],[260571675,'#47505b']],
  surfaces:[gravel([[-217,-1981],[-201,-1980],[-201,-1977],[-209,-1976],[-213,-1972],[-219,-1974]],685521471)],
  trees:[[-181,-1953,6,false],[-153,-1944,7,false]],
 }),
 section('Havírna · západní zahradní osada',[225167194,113997646,432450748],{
  roofTones:[[529187370,'#595d62'],[529187372,'#b78c66'],[529187373,'#a08457'],[529187374,'#9f8268'],[529187375,'#a49d8a'],[529187376,'#837b6e'],[868696180,'#a58c64'],[699055537,'#a34d3b'],[529187377,'#a17951'],[529187378,'#8b654f'],[529187385,'#9a7f69'],[529187382,'#666d68'],[529187381,'#706c61'],[529187383,'#b4b1a8'],[529187384,'#a78268'],[529187380,'#8a6d57'],[529187386,'#b9966d']],
  surfaces:[gravel([[-559,-1625],[-551,-1629],[-550,-1627],[-555,-1621],[-562,-1620],[-564,-1623]],432450748)],
  trees:[[-654,-1680,8,false],[-627,-1666,8,false],[-590,-1643,7,false]],
 }),
 section('Nádražní · severní železniční zázemí',[225167194,1561877786,1561877807,1561877806],{
  // Storage yard north of the railway bridge: ortho shows uncovered surface, no marked parking.
  // The roof of 113989067 is partly indistinct; its footprint and geometry are kept.
  roofTones:[[699055536,'#93968c'],[113988669,'#b69c76']],
  surfaces:[gravel([[-374,-1434],[-366,-1433],[-349,-1407],[-345,-1398],[-343,-1380],[-350,-1387],[-363,-1410],[-373,-1428]],225167194,503949239)],
 }),
 section('Nádražní · řada provozních objektů',[1195914989,290081653,290081636,1132297003,1561877807],{
  roofTones:[[273611450,'#696a68'],[273611449,'#555a5e'],[273611448,'#626974'],[273611452,'#777b7e'],[113988572,'#8a7a5f'],[113989587,'#7d7566'],[113989338,'#8c867c'],[113988736,'#777b72']],
  surfaces:[paved([[-218,-1012],[-214,-1010],[-215,-1006],[-219,-1008]],290081653,1195914989)],
 }),
 section('Pražská · domy u odbočky na nádraží',[1195914952,1561877799,26438562,1561877795],{
  roofTones:[[113989815,'#525b64'],[113988874,'#b5a286'],[113988990,'#8e8a7e'],[113988621,'#a08464'],[113989148,'#ad8c6b']],
  surfaces:[gravel([[-13,-1466],[-8,-1464],[-6,-1459],[-13,-1454],[-19,-1457]],1195914952),gravel([[-31,-1437],[-23,-1438],[-21,-1434],[-27,-1431]],1561877796,985142082)],
  trees:[[-46,-1458,9,false],[-54,-1439,7,false],[-21,-1415,6,false]],
 }),
 section('Pražská · skladový areál a vjezdy',[985142084,985142085,985142086,1282828218,985142059,985142056],{
  // Light warehouse roof and broad loading court. The visible parked trucks are
  // not treated as designated stalls. Existing access lanes are preserved.
  roofTones:[[260571793,'#ab6750'],[260571800,'#a77854'],[260571700,'#777b77'],[260571837,'#c5cbcb'],[260571740,'#dddeda'],[1084272375,'#827c71']],
  surfaces:[{...paved([[-74,-1662],[-61,-1660],[-52,-1634],[-31,-1608],[-22,-1596],[-24,-1587],[-34,-1592],[-49,-1616],[-60,-1634],[-72,-1655]],985142084,985142085),asphalt:false},
   {...paved([[-79,-1671],[-69,-1675],[-57,-1661],[-48,-1654],[-51,-1648],[-59,-1644],[-67,-1648],[-73,-1656],[-80,-1668]],985142084),asphalt:false},
   {...paved([[-66,-1644],[-58,-1644],[-40,-1622],[-29,-1610],[-36,-1602],[-48,-1604],[-54,-1615],[-59,-1626]],985142084),asphalt:false},
   {...paved([[-39,-1590],[-29,-1587],[-26,-1583],[-32,-1579],[-38,-1580]],985142086),asphalt:false}],
 }),
]

// Orthophoto shows industrial sheds rather than residential façades. Preserve
// their prior map eaves heights (including the mapped l=2 warehouse) and
// existing roof geometry; use neutral utility façade style instead of invented
// apartment windows. Exact façade colour and bay count are not asserted.
export const northGap50Styles=[
 [113997693,['#cbc9c4','#d7d9d8',2,7.18,'utility']],
 [113997688,['#c8c5bd','#d9d7d0',2,7.18,'utility']],
 [113997702,['#cbc9c4','#d7d8d6',2,7.18,'utility']],
 [113997674,['#d0cdc7','#c7c7c3',1,3.95,'utility']],
 [113997707,['#c7c3bc','#b3b0a7',1,3.95,'utility']],
 [113997687,['#c6c3bb','#9b5b4c',2,7.18,'utility']],
 [260571700,['#b7a78a','#777b77',1,5.25,'utility']],
 [260571837,['#d9e3e3','#c5cbcb',2,5.5,'utility']],
 [260571740,['#d0dbdc','#dddeda',1,5.5,'utility']],
]
const lights=(x,y,n,du,dv,w,h)=>Array.from({length:n},(_,i)=>({x:x+i*du,y:y+i*dv,w,h}))
// Rooflights are visible in the ČÚZK image. Centers are measured in map
// metres; the small translucent symbol represents approximate rooflight area.
export const northGapRoofLights=new Map([
 [113997693,[...lights(-920,-2565,5,15,17,7,5),...lights(-888,-2563,4,15,17,7,5)]],
 [113997687,lights(-725,-2336,6,9,8.5,2.1,13)],
])
export const northGapRoofRing=({x,y,w,h})=>{const c=.671,s=.742;return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c])}
export function paintNorthGap50Roof(a,b,ps){
 if(!northGap50Styles.some(([id])=>id===b.id))return
 a.poly(ps,mix(b.roof,a.P.snow,b.id===113997687?.55:.68),b.roof,.18*a.s)
 if(a.s<1.2)return
 for(const r of northGapRoofLights.get(b.id)||[]){const world=northGapRoofRing(r);a.poly(world.map(([x,y])=>a.point(x,y,b.H,b.base)),mix('#a4b8c2',a.P.snow,.5),'#788f97',.20*a.s)}
}

// Stavebniny ŠKB (Pražská 1042/82b). August 2026 Google Street View
// pano NY_w9xXBMyXVCE-ptIevUA shows a tan hall with high windows, a pale
// office/stock wing and material pallets on both sides of the clear gate.
// Orthophoto determines the group locations, not exact inventory quantities.
const batch=(x,y,n,angle,color,height,w=2.2,d=1.6)=>Array.from({length:n},(_,i)=>({x:x+i*Math.cos(angle)*2.65,y:y+i*Math.sin(angle)*2.65,angle,color,height,w,d}))
export const skbStacks=[
 ...batch(-77.5,-1666,4,1.10,'#878c88',1.30),
 ...batch(-71.3,-1655,4,1.10,'#9b9d91',1.20),
 ...batch(-64.1,-1647,3,1.10,'#b67362',1.45),
 ...batch(-61.1,-1636,3,1.10,'#c6c8c0',1.20),
 ...batch(-57.8,-1626,4,1.10,'#3f79ae',2.30),
 ...batch(-53.1,-1616,3,1.10,'#ceac51',2.10),
 ...batch(-47.9,-1609,3,1.10,'#b0a38b',1.15),
 ...batch(-55.0,-1667,3,1.95,'#d9d9cf',1.50),
 ...batch(-49.3,-1640,3,.92,'#c4c6bf',1.20),
 ...batch(-43.8,-1632,3,.92,'#b5b3a5',1.25),
 ...batch(-36,-1622,3,.95,'#a08370',1.25),
 ...batch(-25.8,-1607,2,1.10,'#c6c3b4',1.35),
 ...batch(-37.0,-1585,3,-.4,'#c9c4b8',1.20),
 ...batch(-26,-1581,2,-.4,'#b29166',1.45),
]
export function skbStackRing(o){let c=Math.cos(o.angle),s=Math.sin(o.angle);return [[-o.w/2,-o.d/2],[o.w/2,-o.d/2],[o.w/2,o.d/2],[-o.w/2,o.d/2]].map(([u,v])=>[o.x+u*c-v*s,o.y+u*s+v*c])}
export function drawSkbStacks(a){
 if(a.s<.7)return
 const {point,poly,line,cam,P,s,t,zbuf,add,visible}=a
 for(const o of skbStacks){
  if(!visible(...point(o.x,o.y),6*s))continue
  const r=skbStackRing(o),base=cam.height(o.x,o.y),faces=[]
  const face=(coord,col)=>{const ps=coord.map(([x,y,z])=>point(x,y,z,base)),key=zbuf?.face(0,ps.map((p,i)=>[...p,((base-329)*.68+coord[i][2]*.89)*s]));faces.push({ps,key,col})}
  for(let i=0;i<4;i++){const A=r[i],B=r[(i+1)%4];face([[...A,.02],[...B,.02],[...B,.18],[...A,.18]],mix('#9b7750',P.shadow,.26+i%2*.14));face([[...A,.18],[...B,.18],[...B,o.height],[...A,o.height]],mix(o.color,P.shadow,.14+i%2*.26+t*.22))}
  face(r.map(p=>[...p,o.height]),mix(o.color,P.snow,.30));
  // as in the actual yard, one wood platform and separate wrapping/stock blocks.
  add(point(o.x,o.y)[1],()=>{for(const f of faces)a.paint(f.key,()=>poly(f.ps,f.col,mix(f.col,P.shadow,.24),.13*s))})
 }
}
export function paintSkbWall(a,b,f,{L,h,shade}){
 const {P,s,c,box}=a,front={260571700:2,260571837:4,260571740:3};if(!(b.id in front))return false
 const tone=col=>mix(col,P.shadow,shade),rect=(x,y,w,d,col)=>box(x*L,-y*h,w*L,d*h,tone(col))
 c.save();a.path(f.outline);c.clip();rect(0,.06,1,.06,'#918d84');rect(0,1,1,.035,'#737d7c')
 if(f.j===front[b.id]){
  if(b.id===260571700){for(let i=0;i<5;i++){const x=.08+i*.18;rect(x,.85,.115,.15,'#59686b');rect(x+.054,.85,.012,.15,'#8e928b')}}
  if(b.id===260571837){for(let i=0;i<2;i++){let x=.10+i*.40;rect(x,.84,.24,.14,'#5c797d');rect(x,.50,.24,.15,'#72878a')};rect(.10,.30,.34,.30,'#576c6a')}
  if(b.id===260571740){rect(.08,.75,.35,.63,'#697c7d');rect(.57,.74,.34,.62,'#68797a')}
 }
 c.restore();return true
}
