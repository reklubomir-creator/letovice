import {mix} from './palette.js'
import {trebetinChapelRoof} from './trebetin-chapel.js'
const west=360318246,upper=113988758,east=1195914984,south=435001111,spur=699055546,kne=1576308103,kneE=314580908,kneW=314580906,kneSouth=314581650
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-174301
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
const asphalt=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads,asphalt:true})
const hedge=(pts,width=.9,height=1.2)=>({pts,width,height})
export const lhoWidths=new Map([[upper,3.8],[west,4.1],[east,4.4],[south,3.1],[spur,3.0],[kne,3.8],[kneE,3.5],[kneW,3.7]])
export const lhoAsphaltRoads=new Set([upper,south,spur])
export const lhoChapel={id:592471633,p:[-862.25,1166.3],height:3.85,door:0}
export const kneChapel={id:699055554,p:[-1644.25,-127.6],height:3.9,door:2}
export const lhoKneChapels=[lhoChapel,kneChapel]
export const lhoGuesthouseId=254858569
export const lhoNewHouse={id:-174395,ring:[[-624.5,1065.8],[-613.3,1064.0],[-611.6,1080.1],[-623.7,1082.0]]}
export const lhoKneStyles=[
 [lhoNewHouse.id,['#b7b9b6','#525c63',1,3.55,'house']],
 [254858873,['#dfd0b6','#b58060',1,3.45,'house']],
 [254858964,['#e7e1d5','#9d7358',1,3.5,'house']],
 [254859017,['#c9bd9c','#777975',2,5.55,'house']],
 [254858918,['#e7d6b8','#777875',2,5.65,'house']],
 [254858948,['#ebe7da','#89867f',1,3.45,'house']],
 [254858732,['#e9e5d9','#aa7d5c',1,3.45,'house']],
 [254858987,['#e5e0d1','#8a8172',1,3.35,'house']],
 [254858944,['#e3dfd1','#687477',1,3.6,'house']],
 [254858783,['#e3d8c6','#a47856',1,3.6,'house']],
 [254858709,['#e9e6d9','#777c78',1,3.55,'house']],
 [254858840,['#e3dbca','#a47a55',1,3.45,'house']],
 [254858749,['#e7e1d1','#8c877c',1,3.5,'house']],
 [254858782,['#d9d3be','#a57558',1,3.5,'house']],
 [254858526,['#e4d7bf','#b17e60',1,3.6,'house']],
 [254858569,['#d6e5d9','#575954',2,5.8,'house']],
 [254858999,['#e6e3d5','#878a87',1,3.45,'house']],
 [254858697,['#e9e2d3','#ab7957',1,3.6,'house']],
 [481032022,['#d4d1c7','#777b77',1,2.7,'barn']],
 [254858942,['#e1ded5','#9f9e96',1,3.05,'barn']],
 [440551313,['#dcd5c6','#827e71',1,3.7,'house']],
 [440551355,['#eae2d4','#a17b5b',1,3.45,'house']],
 [440551351,['#e4d8bc','#b17d55',2,5.35,'house']],
 [440551357,['#e4ddcb','#b27b59',1,3.55,'house']],
 [440551364,['#e5d9c4','#9d7155',1,3.65,'house']],
 [440551321,['#e3d6c1','#a47659',1,3.5,'house']],
 [440551352,['#e4ded2','#84877e',1,3.4,'house']],
 [440551345,['#e8e1d0','#a57655',1,3.5,'house']],
 [440551363,['#e8e3d4','#a77b57',1,3.45,'house']],
 [440551362,['#e5e1d6','#a8785b',1,3.45,'house']],
 [440551361,['#e6dfce','#a27958',1,3.5,'house']],
 [440551356,['#e5ded2','#a4765b',1,3.5,'house']],
 [440551354,['#e7ddd0','#a97b59',1,3.45,'house']],
 [lhoChapel.id,['#f2eee5','#4f5355',1,lhoChapel.height,'small-sacred']],
 [kneChapel.id,['#e1bd72','#a95146',1,kneChapel.height,'small-sacred']],
]
export const lhoKneReview=[
 section('Lhota · západní obytná část',[west,upper,south,360318236],{
 surfaces:[
  gravel([[-962.795,1188.603],[-962.482,1188.305],[-961.881,1188.074],[-961.237,1188.09],[-960.649,1188.352],[-960.205,1188.818],[-960.0,1189.143],[-960.0,1185.175],[-960.117,1184.93],[-970.0,1179.0],[-976.0,1178.0],[-979.0,1181.0],[-966.0,1187.0]],west,upper),
  asphalt([[-951.0,1204.0],[-946.0,1209.0],[-941.0,1203.0],[-946.0,1198.0],[-952.0,1193.0],[-952.565,1192.812],[-953.001,1192.974],[-953.772,1193.099],[-954.531,1192.919],[-955.164,1192.463],[-955.566,1191.811],[-961.0,1190.0],[-957.0,1198.0]],west,south),
  paved([[-947.574,1184.0],[-949.542,1184.571],[-951.547,1185.359],[-950.449,1188.653],[-945.545,1188.218],[-945.0,1188.0],[-946.0,1184.0]],upper),
  gravel([[-950,1216],[-944,1216],[-942,1222],[-946,1224]],south),
  gravel([[-950,1233],[-946,1232],[-941,1232],[-942,1237],[-949,1237]],south),
 ],
 hedges:[],
 trees:[[-994,1149,7,false],[-973,1144,7,false],[-938,1151,7,false]],
 roofTones:[[254858661,'#a57a5a'],[481032024,'#898884'],[254858847,'#a5795a'],[254858894,'#a08464'],[254858994,'#9b795a'],[254858722,'#b28260'],[254858656,'#88877c']],
 }),
 section('Lhota · střed a jižní odbočka',[west,upper,spur,1456750342],{
 surfaces:[
  paved([[-896,1172],[-891,1170],[-888,1173],[-890,1177],[-895,1177]],upper,west),
  paved([[-877.042,1179.979],[-877.471,1178.655],[-877.476,1178.562],[-877.432,1178.478],[-877.353,1178.428],[-873.276,1177.173],[-874.0,1175.0],[-878.0,1175.0],[-881.0,1178.0]],west),
  gravel([[-861.072,1181.052],[-861.074,1180.985],[-863.649,1180.47],[-863.529,1180.845],[-863.524,1180.937],[-863.565,1181.02],[-863.642,1181.071],[-871.475,1183.714],[-870.253,1187.578],[-870.0,1188.0],[-864.0,1190.0],[-859.313,1186.875]],west),
  asphalt([[-836,1159],[-825,1155],[-818,1151],[-810,1152],[-808,1156],[-816,1159],[-825,1161]],west,spur),
  gravel([[-800.925,1161.458],[-806.048,1163.124],[-803.0,1168.0],[-800.0,1163.0]],spur),
 ],
 hedges:[],
 trees:[[-918,1221,6,false],[-886,1230,7,false],[-869,1209,6,false],[-846,1215,7,false],[-826,1226,7,false]],
 roofTones:[[254858811,'#b57e5e'],[254858618,'#a67659'],[254858860,'#9b7156'],[254858803,'#a27b5e'],[254858657,'#a16f55'],[254858853,'#a47755'],[254858966,'#a98161'],[254858935,'#9c7357'],[254858962,'#878882'],[254858754,'#a08b72'],[254858821,'#b58262'],[254858955,'#b37e5c']],
 }),
 section('Lhota · penzion a východní část',[west,upper,east,113989607,1456988744],{
 houses:[lhoNewHouse],
 surfaces:[
  paved([[-731.0,1112.0],[-723.0,1108.0],[-725.0,1102.0],[-725.274,1102.0],[-725.321,1102.516],[-725.343,1102.588],[-726.243,1104.188],[-726.277,1104.232],[-727.777,1105.632],[-727.82,1105.661],[-731.22,1107.361],[-731.322,1107.379],[-731.417,1107.337],[-731.473,1107.249],[-732.325,1104.221],[-735.752,1105.173],[-735.845,1105.174],[-735.926,1105.129],[-735.973,1105.049],[-736.386,1103.59],[-740.0,1106.0],[-737.0,1114.0]],east),
  paved([[-724,1106],[-717,1104],[-713,1106],[-713,1111],[-718,1114]],east),
  gravel([[-707,1105],[-702,1103],[-699,1105],[-700,1109],[-706,1110]],east),
  paved([[-649.092,1090.0],[-648.922,1091.174],[-648.933,1091.267],[-648.989,1091.342],[-649.075,1091.378],[-650.0,1091.51],[-650.0,1096.615],[-640.871,1093.952],[-642.0,1090.0]],east),
  paved([[-625,1082.6],[-612,1081.2],[-608,1085],[-612,1090],[-625,1091]],113989607,east),
  asphalt([[-744,1123],[-738,1121],[-731,1119],[-718,1119],[-708,1120],[-707,1125],[-706,1136],[-715,1139],[-732,1140],[-743,1141],[-748,1137],[-748,1129]],east),
 ],
 hedges:[hedge([[-733,1112],[-728,1110]],.85,1.1),],
 trees:[[-742,1143,8,false],[-728,1144,8,false],[-692,1128,9,false],[-704,1154,8,false],[-745,1083,7,false],[-670,1083,7,false]],
 roofTones:[[254859001,'#a57859'],[254858768,'#a47b5c'],[254858647,'#7e8178'],[254858977,'#958270'],[254858895,'#aa7858'],[254858719,'#af805f'],[254859000,'#af7c5b'],[254858937,'#b57f59'],[254858635,'#867b6c'],[254858827,'#d1d2c8'],[254858834,'#a57a60']],
 }),
 section('Kněževísko · západní dvory',[kne,kneW],{
 surfaces:[
  gravel([[-1683,-125],[-1694,-129],[-1708,-128],[-1720,-129],[-1734,-133],[-1748,-139],[-1751,-142],[-1746,-142],[-1731,-136],[-1719,-132],[-1707,-132],[-1694,-133],[-1687,-130],[-1682,-127]],kne),
  gravel([[-1691,-145],[-1695,-151],[-1698,-162],[-1702,-169],[-1705,-168],[-1701,-161],[-1698,-151],[-1695,-145],[-1687,-132],[-1682,-128],[-1680,-130]],kne),
  paved([[-1672,-131],[-1666,-139],[-1662,-139],[-1663,-132],[-1667,-129]],kne),
  gravel([[-1716.98,-121.505],[-1716.959,-121.583],[-1716.907,-121.645],[-1716.833,-121.677],[-1711.433,-122.677],[-1711.396,-122.68],[-1710.0,-122.65],[-1710.0,-127.0],[-1718.0,-127.0],[-1720.0,-121.0],[-1717.03,-119.812]]),
 ],
 trees:[[-1755,-151,8,false],[-1738,-136,7,false]],
 roofTones:[[868696188,'#b37d5a'],[440551331,'#8e8674'],[440551334,'#9b7b62']],
 }),
 section('Kněževísko · náves a východní řada',[kne,kneE,kneSouth],{
 surfaces:[
  gravel([[-1671,-130],[-1668,-138],[-1663,-140],[-1658,-136],[-1659,-130],[-1664,-128]],kne),
  paved([[-1652.0,-125.0],[-1646.461,-125.923],[-1646.465,-125.928],[-1646.479,-126.02],[-1646.377,-126.941],[-1648.0,-131.0],[-1650.0,-132.0],[-1656.0,-129.0]],kne),
  paved([[-1638,-124],[-1636,-130],[-1630,-137],[-1624,-145],[-1618,-150],[-1616,-147],[-1621,-140],[-1627,-133],[-1633,-125]],kne),
  gravel([[-1613,-122],[-1608,-127],[-1602,-127],[-1599,-123],[-1603,-119],[-1608,-118]],kne,kneE,kneSouth),
  gravel([[-1595,-98],[-1590,-97],[-1586,-88],[-1588,-85],[-1592,-93]],kneSouth),
  paved([[-1580,-62],[-1577,-65],[-1574,-61],[-1575,-56],[-1580,-55]],kneSouth),
 ],
 hedges:[hedge([[-1653,-132],[-1650,-132]],1.0,1.35),hedge([[-1639,-130],[-1635,-130]],.8,1.25),hedge([[-1611,-124],[-1608,-124]],.7,1.0)],
 trees:[[-1670,-151,6,false],[-1646,-151,7,false],[-1600,-151,7,false],[-1578,-96,6,false]],
 roofTones:[[440551344,'#ac7f5a'],[440551347,'#828079'],[440551353,'#ab7e5d']],
 }),
]
export const lhoKnePaves=new Set(lhoKneReview.flatMap(s=>s.surfaces.filter(z=>z.k==='paved'&&!z.asphalt).map(z=>z.id)))
// Unmarked parking on the eastern edge of actual asphalt parking area.
// Street View: asphalt, no painted bays; no parking on roadway itself.
export const lhoParking=[{id:-174391,ring:[[-741,1120.5],[-710,1119.8],[-706.6,1135.8],[-723,1139.7],[-742,1140],[-747,1135.5]],bays:[[-714,1123.5,0],[-714,1127.5,0],[-714,1131.5,0]]}]
export const lhoStoneWall=[[-952,1195],[-940,1194],[-929,1192],[-917,1189],[-908,1186]]
export const lhoBins=[{p:[-708,1139.2],color:'#d2b63f'},{p:[-710.0,1139.5],color:'#386ca3'},{p:[-720.0,1140.2],color:'#8a9387'}]
export const kneBench=[-1667,-132.3]
export const kneSteps=[[-1645.6,-125.7],[-1642.8,-125.4],[-1642.9,-125.12],[-1645.7,-125.41]]
// Both belfries retain their observed open timber stages. Size of the Lhota
// roof is reduced relative to the Třebětín reference; Kněževísko has red frame.
export function lhoKneRoof(r,id){
 const [xyz,faces]=trebetinChapelRoof(r)
 if(id===lhoChapel.id)return [xyz.map((v,i)=>i%3===2?Math.round(v*.84):v),faces]
 return [xyz.map((v,i)=>i%3===2?Math.round(v*.83):v),faces]
}
export function drawLhoKneDetails(a){
 const {point,visible,s,P,add,poly,line}=a
 for(let i=1;i<lhoStoneWall.length;i++){
  const A=lhoStoneWall[i-1],B=lhoStoneWall[i],m=A.map((v,k)=>(v+B[k])/2),L=Math.hypot(B[0]-A[0],B[1]-A[1])
  if(!visible(...point(...m),L*s+3*s))continue
  const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
  add(point(...m)[1],()=>{
   poly([p(0,0),p(1,0),p(1,.7),p(0,.7)],mix('#878981',P.shadow,.2),P.edge,.1*s)
   for(let j=1;j<3;j++)line([p(0,j*.22),p(1,j*.22)],'#75766e',.05*s)
   if(s>1.3)for(let k=1,n=Math.ceil(L/.52);k<n;k++)line([p(k/n,0),p(k/n,.7)],'#797a72',.035*s)
  })
 }
 for(const o of lhoBins){
  const [x,y]=o.p,r=[[x-.52,y-.55],[x+.52,y-.55],[x+.52,y+.55],[x-.52,y+.55]]
  if(!visible(...point(x,y),4*s))continue
  const p=(i,z)=>point(...r[i],z)
  add(point(x,y)[1],()=>{for(let i=0;i<4;i++){const j=(i+1)%4;poly([p(i,0),p(j,0),p(j,1.12),p(i,1.12)],mix(o.color,P.shadow,.14))}poly(r.map((_,i)=>p(i,1.12)),mix(o.color,P.snow,.30),P.edge,.07*s)})
 }
 const bp=kneBench,pt=(x,y,z)=>point(bp[0]+x,bp[1]+y,z)
 if(visible(...point(...bp),4*s))add(point(...bp)[1],()=>{
  for(const x of [-.8,.8])for(const y of [-.37,.37])line([pt(x,y,0),pt(x,y,.44)],'#b6b5a8',.13*s)
  poly([pt(-1,-.54,.48),pt(1,-.54,.48),pt(1,.54,.48),pt(-1,.54,.48)],'#969083',P.edge,.08*s)
  poly([pt(-1,-.52,.98),pt(1,-.52,.98),pt(1,-.38,.98),pt(-1,-.38,.98)],'#a29b8e')
 })
 const r=kneSteps
 if(visible(...point(...r[0]),4*s))add(point(...r[3])[1],()=>{
  poly(r.map(p=>point(...p,.12)),'#a6a39b',P.edge,.07*s)
  const inner=r.map((p,i)=>[p[0],p[1]+(i<2?0:-.37)])
  poly(inner.map(p=>point(...p,.26)),'#b5b1a7',P.edge,.07*s)
 })
}

// The guesthouse is not a flat-roof block. A two-plane roof follows its
// surveyed outline, with the ridge aligned with the long street facade.
export function lhoGuestRoof(r){
 const x=r.reduce((n,p)=>n+p[0],0)/r.length,y=r.reduce((n,p)=>n+p[1],0)/r.length
 const u=[.963,-.27],v=[.27,.963]
 const vv=p=>(p[0]-x)*v[0]+(p[1]-y)*v[1],vals=r.map(vv),lo=Math.min(...vals),hi=Math.max(...vals),mid=(lo+hi)/2
 const z=p=>3.2*Math.max(0,1-Math.abs(vv(p)-mid)/((hi-lo)/2||1))
 const cut=(sign)=>{const a=[];for(let i=0;i<r.length;i++){const A=r[i],B=r[(i+1)%r.length],da=vv(A)-mid,db=vv(B)-mid
  if(da*sign>=0)a.push(A)
  if(da*db<0){const t=da/(da-db);a.push(A.map((q,j)=>q+(B[j]-q)*t))}
 }return a}
 const points=[],faces=[],add=rows=>{const k=points.length;points.push(...rows);faces.push(rows.map((_,i)=>k+i))}
 for(const sign of [-1,1]){const rows=cut(sign).map(p=>[...p,z(p)]);if(rows.length>=3)add(rows)}
 for(let i=0;i<r.length;i++){
  const A=r[i],B=r[(i+1)%r.length],da=vv(A)-mid,db=vv(B)-mid,pts=[[...A,0],[...B,0],[...B,z(B)]]
  if(da*db<0){const t=da/(da-db),p=A.map((q,j)=>q+(B[j]-q)*t);pts.push([...p,z(p)])}
  pts.push([...A,z(A)])
  if(z(A)>.1||z(B)>.1||da*db<0)add(pts)
 }
 return [points.flatMap(p=>p.map(x=>Math.round(x*10))),faces]
}
export function lhoNewHouseRoof(r){
 const midpoint=(p,q)=>p.map((x,j)=>(x+q[j])/2)
 const A=midpoint(r[0],r[1]),B=midpoint(r[2],r[3])
 return [[...r.map(p=>[...p,0]),[...A,2.95],[...B,2.95]].flatMap(p=>p.map(x=>Math.round(x*10))),[[0,3,5,4],[1,2,5,4],[0,1,4],[2,3,5]]]
}
