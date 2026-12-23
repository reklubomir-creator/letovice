import {mix} from './palette.js'
// Aug 2026 panoramas Na Kroupce and Údolní, ČÚZK orthophoto and
// developer's photographs/typology of Na Výsluní (not a future masterplan).
const kroup=123060933,brahm=36932462,udol=545929257,vys=851220617
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
let n=-174001
const paved=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads})
const gravel=(ring,...joinRoads)=>({id:n--,k:'cleared',ring,joinRoads})
const asphalt=(ring,...joinRoads)=>({id:n--,k:'paved',ring,joinRoads,asphalt:true})
const hedge=(pts,width=.85,height=1.1)=>({pts,width,height})
export const kroupVysluniWidths=new Map([[kroup,3.8]])
// The 12 two-storey row houses, and eight raised raumplan units at the
// ends of the opposite row, separated by the one-storey garages.
const row=[851241377,851241378,851241379,851241380,851241383,851241384,851241385,851241386,851241387,851241388,851241389,851241390]
const raum=[851241391,851241392,851241393,851241394,851241403,851241404,851241405,851241406]
const garages=[851241395,851241396,851241397,851241398,851241399,851241400,851241401,851241402]
const villas=[851241420,851241421,851241422,851241423,851241424,851241414,851241415,851241416,851241417,851241418]
const hall=851241425,triplex=851241407
// Three outer triplex plots visible as unfinished/empty land on the ortho.
// Developer listings distinguish 40A-C from 41–43 still being prepared.
// Preserve the source footprints but don't depict these as finished houses.
export const vysluniUnbuilt=new Set([851241411,851241412,851241413])
export const vysluniGreenRoofs=new Set([...row,...raum,...garages,...villas,hall,triplex])
export const kroupVysluniStyles=[
 [113990254,['#e7e2d6','#a5a4a0',1,3.6,'house']],
 [113989580,['#e8e4d8','#a7aaa6',2,5.75,'house']],
 [113988852,['#e6e3d7','#9ea19d',1,3.45,'house']],
 [113989728,['#e0cba6','#b18a70',2,5.8,'house']],
 [113988830,['#e8e3d8','#a8aba7',2,5.8,'house']],
 [113989218,['#ddd8c9','#a8a9a6',1,3.5,'house']],
 [260571722,['#e3e1d7','#88877d',2,5.7,'house']],
 ...row.map(id=>[id,['#e5e5e0','#8f9982',2,5.9,'vysluni-row']]),
 ...raum.map(id=>[id,['#e6e5e0','#8d9781',2,5.9,'vysluni-row']]),
 ...garages.map(id=>[id,['#d8dad2','#949e86',1,2.65,'vysluni-garage']]),
 ...villas.map(id=>[id,['#e2e4df','#89957c',1,3.05,'vysluni-villa']]),
 [hall,['#d7dad4','#909980',1,3.8,'vysluni-hall']],
 [triplex,['#e5e6df','#8e9883',3,8.0,'vysluni-triplex']],
]
export const kroupVysluniReview=[
 section('Na Kroupce · horní obytné domy',[kroup,brahm,212271667],{
  surfaces:[
   paved([[684.0,1256.0],[697.0,1250.0],[703.0,1244.0],[702.0,1234.0],[694.66,1237.67],[698.553,1244.006],[698.58,1244.095],[698.559,1244.185],[698.495,1244.253],[693.495,1247.353],[693.405,1247.38],[693.313,1247.358],[693.246,1247.293],[692.143,1245.454],[689.3,1247.35],[689.209,1247.38],[689.116,1247.359],[689.046,1247.293],[686.724,1243.457],[686.0,1244.0]],brahm),
   paved([[735.0,1275.0],[737.399,1272.601],[733.939,1265.68],[733.92,1265.591],[733.948,1265.504],[734.015,1265.441],[736.705,1264.0],[732.0,1264.0],[726.0,1266.0],[730.0,1277.0]],kroup),
   paved([[733,1277],[738,1275],[741,1281],[742,1283],[738,1285],[735,1282]],kroup),
   paved([[737.0,1297.0],[742.0,1296.0],[744.473,1291.879],[742.343,1288.088],[742.32,1287.998],[742.345,1287.909],[742.411,1287.844],[743.491,1287.227],[743.0,1286.0],[736.0,1288.0],[733.645,1292.71],[735.137,1295.602]],kroup),
   gravel([[727,1260],[724,1258],[719,1261],[721,1267],[725,1269]],kroup),
  ],
  hedges:[hedge([[714.0,1265.0],[714.44,1265.943]],.9,1.3),hedge([[719.218,1276.181],[721.0,1280.0],[726.653,1289.69]],.9,1.3)],
  flatRoofs:[113990254,113989580,113988852,113989728],
  roofTones:[[113989316,'#8e735a'],[113989755,'#777777']],
 }),
 section('Na Kroupce · jižní obytná část',[kroup,brahm,212271667],{
  surfaces:[
   paved([[755.0,1316.0],[755.0,1315.944],[754.621,1315.234],[753.674,1315.664],[753.584,1315.679],[753.497,1315.648],[753.438,1315.578],[751.338,1311.178],[751.321,1311.087],[751.351,1310.999],[751.421,1310.938],[753.166,1310.083],[749.0,1308.0],[743.0,1310.0],[746.0,1318.0],[749.0,1320.0]],kroup),
   paved([[740.798,1318.336],[744.715,1316.241],[744.806,1316.22],[744.896,1316.247],[744.959,1316.316],[749.659,1325.216],[749.68,1325.306],[749.653,1325.395],[749.639,1325.408],[751.0,1325.0],[745.0,1316.0],[741.0,1318.0]],kroup),
   paved([[756,1330],[761,1328],[765.5,1330],[763.2,1334.3],[762,1339],[758,1340]],kroup),
   asphalt([[739,1369],[746,1371],[752,1368],[756,1371],[750,1379],[744,1384],[740,1381]],kroup,brahm),
   {id:-174092,k:"swimming_pool",ring:[[763.8,1334.6],[766.6,1333],[769.5,1337.4],[767,1339]]},
  ],
  hedges:[hedge([[740,1307],[744,1315]],.85,1.1),hedge([[751,1331],[756,1341]],.9,1.25)],
  flatRoofs:[113988830,113989218],
  roofTones:[[868696205,'#82715b']],
 }),
 section('Údolní · od západu k Na Výsluní',[udol,1506575929,1506575930,1506575928,vys],{
  surfaces:[
   gravel([[-773.0,-2564.0],[-766.0,-2570.0],[-771.0,-2574.0],[-776.0,-2575.0],[-777.396,-2573.045],[-775.658,-2570.811],[-775.622,-2570.725],[-775.633,-2570.633],[-775.689,-2570.558],[-780.575,-2566.725],[-779.0,-2562.0]],udol),
   paved([[-688.0,-2595.0],[-689.0,-2602.0],[-691.021,-2602.674],[-691.423,-2600.369],[-691.462,-2600.285],[-691.538,-2600.231],[-691.631,-2600.223],[-693.083,-2600.474],[-695.0,-2596.0]],udol),
   gravel([[-756,-2580],[-750,-2586],[-744,-2586],[-740,-2582],[-744,-2577],[-750,-2577]],udol,1506575929,1506575930),
  ],
  hedges:[hedge([[-777.999,-2555.547],[-769.0,-2567.0],[-758.0,-2578.0]],1.15,1.55),hedge([[-724,-2600],[-702,-2600]],1.2,1.45)],
  roofTones:[[260571712,'#966f55'],[260571717,'#9e765b'],[260571763,'#b17f5c'],[260571815,'#9a735e']],
 }),
 section('Údolní · obytná řada u potoka',[udol,267325390,vys],{
  surfaces:[
   paved([[-695,-2599],[-691,-2600],[-688,-2595],[-690,-2593]],udol),
   gravel([[-653.0,-2590.0],[-648.0,-2592.0],[-649.439,-2593.439],[-651.927,-2593.822],[-652.011,-2593.858],[-652.066,-2593.93],[-652.079,-2594.02],[-651.869,-2595.869],[-652.0,-2596.0],[-661.0,-2595.0]],udol),
   gravel([[-576,-2589],[-572,-2596],[-568,-2599],[-561,-2600],[-557,-2594],[-562,-2591],[-568,-2588]],udol),
  ],
  hedges:[hedge([[-635.182,-2591.636],[-632.629,-2591.126]],1.05,1.35),hedge([[-624,-2589],[-612,-2587],[-603,-2586]],.75,1.05)],
  flatRoofs:[260571722],
  roofTones:[[260571626,'#96694c'],[260571722,'#b0a191'],[260571757,'#9e7251'],[260571726,'#85775c']],
 }),
 section('Na Výsluní · rezidenční okruh',[vys,851220618,851241408,851241409,851241410],{
  // Existing driveways along the row-house frontages; do not treat as
  // public parking. The ring and separate branch axes stay unchanged.
  surfaces:[
   paved([[-544.0,-2476.0],[-540.0,-2470.0],[-533.628,-2471.821],[-534.675,-2476.158],[-534.673,-2476.25],[-534.625,-2476.329],[-534.544,-2476.374],[-534.465,-2476.395],[-535.0,-2478.0],[-539.0,-2483.0],[-545.0,-2481.0]],vys),
   paved([[-541,-2470],[-535,-2472],[-530,-2464],[-537,-2462]],vys),
   paved([[-535,-2460],[-529,-2462],[-525,-2454],[-532,-2452]],vys),
   paved([[-529,-2449],[-523,-2452],[-519,-2444],[-526,-2441]],vys),
   paved([[-512.184,-2432.493],[-513.421,-2437.357],[-513.84,-2438.112],[-514.955,-2437.826],[-515.049,-2437.827],[-515.13,-2437.875],[-515.175,-2437.958],[-516.132,-2441.924],[-523.0,-2438.0],[-518.0,-2430.0]],vys),
   paved([[-508.0,-2410.0],[-497.143,-2409.013],[-497.228,-2409.342],[-501.0,-2415.0],[-514.0,-2419.0]],vys),
   paved([[-490.056,-2394.826],[-490.149,-2394.827],[-490.23,-2394.875],[-490.275,-2394.957],[-491.629,-2400.469],[-492.955,-2400.126],[-493.048,-2400.127],[-493.128,-2400.174],[-493.174,-2400.255],[-494.581,-2405.694],[-494.692,-2405.875],[-496.055,-2405.526],[-496.148,-2405.527],[-496.228,-2405.574],[-496.274,-2405.655],[-496.881,-2408.0],[-504.0,-2408.0],[-497.0,-2392.0],[-488.658,-2394.781],[-488.75,-2395.157]],vys),
   paved([[-531,-2510],[-537,-2514],[-538,-2518],[-531,-2520],[-521,-2515]],vys),
   paved([[-546.374,-2451.828],[-543.991,-2442.862],[-542.0,-2444.0],[-545.0,-2452.0]],vys),
   paved([[-533.0,-2421.0],[-537.971,-2425.971],[-535.918,-2418.499]],vys),
  ],
  flatRoofs:[...vysluniGreenRoofs],
  roofTones:[],
 }),
]
// Actual unmarked roadside pull-off opposite the three houses, with
// perpendicular vehicles visible in the orthophoto. Not a new route.
export const udolParking=[{id:-174091,ring:[[-647,-2584],[-636,-2584],[-635,-2578],[-641,-2575],[-648,-2577]],bays:[[-645,-2580.5,Math.PI/2],[-642,-2579.8,Math.PI/2],[-639,-2579.5,Math.PI/2]]}]
export const udolBins=[{p:[-748,-2575],color:'#d8b63d'},{p:[-747,-2576],color:'#3c8653'},{p:[-746,-2577],color:'#3f72a6'}]
export const kroupVysluniPaves=new Set(kroupVysluniReview.flatMap(s=>s.surfaces.filter(z=>z.k==='paved'&&!z.asphalt).map(z=>z.id)))
// Actual blue railing by Chlumský potok at the turn towards the uphill
// road, and stone/wood retaining edge on Na Kroupce.
export const udolniBlueRail=[[-756.5,-2560],[-752.6,-2567.9],[-749.0,-2574.0]]
export const kroupStoneWall=[[[733.0,1267],[736.5,1277]],[[741.7,1288],[746.7,1299]],[[750.0,1310],[756.4,1325]]]
export function drawKroupVysluniDetails(a){
 const {point,s,P,t,poly,line,add,visible}=a
 if(s<.75)return
 const drawEdge=(pts,kind)=>{
  for(let k=1;k<pts.length;k++){
   const A=pts[k-1],B=pts[k],m=A.map((v,i)=>(v+B[i])/2),L=Math.hypot(B[0]-A[0],B[1]-A[1])
   if(!visible(...point(...m),L*s))continue
   const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
   add(point(...m)[1],()=>{
    if(kind==='blue'){
     const c=mix('#376a9e',P.shadow,.10+t*.22)
     line([p(0,1.05),p(1,1.05)],c,.16*s);line([p(0,.15),p(1,.15)],c,.10*s)
     const n=Math.ceil(L/.42);for(let i=0;i<=n;i++)line([p(i/n,.05),p(i/n,1.05)],c,.08*s)
    }else{
     poly([p(0,0),p(1,0),p(1,.65),p(0,.65)],mix('#8d8a80',P.shadow,.14+t*.22))
     line([p(0,.65),p(1,.65)],mix('#b4b1a2',P.snow,.24),.14*s)
     const n=Math.ceil(L/.36);for(let i=0;i<=n;i++)line([p(i/n,.68),p(i/n,1.48)],mix('#634c3c',P.shadow,.18+t*.25),.11*s)
    }
   })
  }
 }
 drawEdge(udolniBlueRail,'blue');for(const q of kroupStoneWall)drawEdge(q,'stone')
 for(const o of udolBins){
  const [x,y]=o.p,r=[[x-.52,y-.55],[x+.52,y-.55],[x+.52,y+.55],[x-.52,y+.55]]
  if(!visible(...point(x,y),4*s))continue
  const p=(i,z)=>point(...r[i],z)
  add(point(x,y)[1],()=>{
   for(let i=0;i<4;i++){const j=(i+1)%4;poly([p(i,0),p(j,0),p(j,1.15),p(i,1.15)],mix(o.color,P.shadow,.14+t*.2))}
   poly(r.map((_,i)=>p(i,1.15)),mix(o.color,P.snow,.30),P.edge,.07*s)
  })
 }
}
export function paintVysluniRoof(a,b,ps){
 if(!vysluniGreenRoofs.has(b.id))return
 const {s,P,t,poly,line}=a, c=ps.reduce((a,p)=>[a[0]+p[0]/ps.length,a[1]+p[1]/ps.length],[0,0])
 // White perimeter coping and green-brown vegetated field, snow-dusted.
 const inner=ps.map(p=>p.map((v,j)=>v*.90+c[j]*.10))
 poly(ps,mix('#dce0db',P.snow,.76),mix('#8d9b8e',P.shadow,t*.2),.16*s)
 poly(inner,mix('#859275',P.snow,.47+t*.10),mix('#93a28b',P.shadow,t*.25),.105*s)
 line([...ps,ps[0]],mix('#a4aaa0',P.snow,.35),.18*s)
}
export function paintVysluniFacade(a,b,f,{L,h,shade}){
 if(!b.kind.startsWith('vysluni-'))return false
 const {box,c,P,s,t}=a
 if(s<.45||f.len<1.6)return true
 a.path(f.outline);c.clip()
 const tint=z=>mix(z,P.shadow,shade),kind=b.kind
 const frame=tint('#424c50'),glass=tint('#637d8d'),rim=tint('#dfdfd7')
 const window=(x,y,w,d)=>{box(x-.07*s,y-.06*s,w+.14*s,d+.12*s,rim);box(x,y,w,d,frame);box(x+.09*s,y+.09*s,w-.18*s,d-.18*s,glass);if(w>1.5*s)box(x+w*.52,y+.08*s,.10*s,d-.16*s,frame)}
 const garage=(x,w)=>{const d=Math.min(h*.78,2.25*s);box(x,-d,w,d,tint('#555e5d'));if(s>1.3)for(let j=1;j<5;j++)box(x,-d+j*d/5,w,.045*s,tint('#414a4a'))}
 box(0,-h,L,.14*s,tint('#abad9f'))
 if(kind==='vysluni-garage'){if(f.len<8.6)garage(L*.13,L*.74);return true}
 if(kind==='vysluni-hall'){if(f.len>9)for(let i=0;i<Math.floor(f.len/3.3);i++)garage(i*3.3*s+.23*s,2.86*s);return true}
 if(kind==='vysluni-villa'){
  const p=b.rings[0][f.j],q=b.rings[0][(f.j+1)%b.rings[0].length]
  if(f.len>=9&&p&&q&&((p[0]+q[0])/2<b.x||(p[1]+q[1])/2>b.y)){
   const n=Math.max(2,Math.floor(f.len/2.5)),w=L/n
   for(let i=0;i<n;i++)window(i*w+.16*s,-h*.83,w-.32*s,h*.72)
  }
  return true
 }
 if(kind==='vysluni-row'&&f.len>8.6)return true // party walls
 const n=kind==='vysluni-triplex'?Math.max(1,Math.round(f.len/4.7)):2,step=L/n
 for(let k=0;k<b.levels;k++)for(let i=0;i<n;i++){
  const w=Math.min(step*.72,2.3*s),d=h/b.levels*.67
  window((i+.5)*step-w/2,-h+(k+.14)*h/b.levels,w,d)
 }
 return true
}
