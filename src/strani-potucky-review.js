// ČÚZK orthophoto, August 2026 Street View: built-up southern Zámecká only.
const zam=27138362,ch=36932441,chLink=282567259,stra=36932442,service=282567253,north=36932444,south=36932443,link=784325663,b=1195914957,b2=1168442910,brah=36932462
const section=(name,roadIds,detail)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...detail})
const surface=(id,ring,joinRoads)=>({id,k:'paved',ring,...(joinRoads?{joinRoads}:{})})
const walk=(pts,width=1.5)=>({pts,width,style:'paved'})
const hedge=(pts,width=.7,height=1.0)=>({pts,width,height})
export const straniPavedRoads=new Set([chLink])
export const straniPavedAprons=new Set([-173333,-173334,-173335,-173336,-173337,-173338,-173339,-173850,-173851,-173852,-173853])
function bay(id,x,y,angle,length=5.1,width=2.5){
 const u=[Math.cos(angle),Math.sin(angle)],v=[-u[1],u[0]],p=(a,c)=>[x+a*u[0]+c*v[0],y+a*u[1]+c*v[1]]
 return {id,bays:[[x,y,angle]],color:'grey',ring:[p(-length/2,-width/2),p(length/2,-width/2),p(length/2,width/2),p(-length/2,width/2)]}
}
// Individual unmarked parking positions visible on the orthophoto, not
// public routing links or invented painted bays.
export const straniParking=[
 bay(-173340,672.5,782.2,-.12),bay(-173341,678.5,782.0,-.10),bay(-173342,692.6,781.0,-.08),
 bay(-173343,524.4,913.5,1.3),bay(-173344,541.9,937.2,1.57),
 bay(-173345,526.3,1075.1,.98),bay(-173346,529.6,1072.7,.98),bay(-173347,532.9,1070.5,.98)
]
export const straniReview=[
 section('Na Stráni · jednotlivé přístupy a chodník u Zámecké',[stra,service,zam],{
  surfaces:[
   surface(-173333,[[515.2,791.4],[520.0,790.9],[520.4,793.4],[515.7,794.0]],[service])
  ],
  walks:[walk([[426.2,715.0],[435.3,740.9],[443.1,764.7],[448.8,781.6]],1.65),walk([[454.0,796.0],[460.7,816.7],[470.0,846.1]],1.6)],
  trees:[[492.5,814.7,2.6,false],[520.7,813.0,3.8,false],[493.0,821.5,2.5,false]],
  roofTones:[[113988512,'#a45f43'],[113988610,'#a15e46'],[113989925,'#514e4a'],[113990123,'#a1644c'],[113989538,'#935f46'],[113989061,'#575a58'],[113990176,'#9c6047'],[113989178,'#ac654b']]
 }),
 section('V Potůčkách · severní zástavba a dvory',[north,282567252,433031271],{
  surfaces:[
   surface(-173334,[[607.8,790.4],[612.1,788.9],[610.5,783.0],[607.0,784.4]],[north]),
   surface(-173335,[[645.6,779.7],[650.5,778.6],[650.0,775.7],[645.1,776.5]],[north]),
   surface(-173336,[[701.0,779.1],[705.9,776.8],[708.1,780.4],[703.2,783.0]],[north]),
  ],
  trees:[[619.5,733.8,4.0,false],[648.7,737.0,3.1,false],[676.2,732.1,3.0,false],[691.2,730.3,3.3,false],[704.9,720.0,3.5,false],[666.8,791.5,3.4,false],[606,706,6,false],[620,708,5,false],[638,710,6,false],[635,722,6,false],[654,710,5,false],[665,714,5,false],[681,705,6,false],[707,706,5,false],[725,713,6,false],[729,727,5,false],[580,724,7,false],[591,741,6,false],[608,738,5,false]],
  roofTones:[[113989603,'#a66c4e'],[113988596,'#a85e42'],[113988584,'#c7c7c2'],[113989597,'#a87554'],[113990140,'#a86146'],[113989350,'#9a6447'],[113988958,'#7b695a'],[113989312,'#a1664f'],[113989737,'#a56b51'],[113989310,'#a66c52']],
  hedges:[hedge([[660.6,774.4],[668.8,773.1]],.65,1.05),hedge([[681.0,773.0],[689.0,772.4]],.65,1.1)]
 }),
 section('V Potůčkách · jižní křídlo, chodníky a příjezdy',[south,link,zam],{
  surfaces:[
   surface(-173337,[[526.7,909.4],[530.4,908.4],[534.1,919.3],[530.4,920.5]],[south]),
   surface(-173338,[[539.0,934.2],[543.4,934.2],[543.5,938.5],[539.1,938.8]],[south]),
   surface(-173339,[[487.0,890.0],[490.8,888.5],[490.3,886.8],[486.6,888.0]],[link])
  ],
  walks:[walk([[496.5,926.4],[503.0,944.9],[509.5,965.0]],1.5)],
  trees:[[487.5,897.5,4.7,false],[500.2,923.0,3.2,false]],
  roofTones:[[113989669,'#d3d4d0'],[113989688,'#ad7557'],[113989705,'#a7684b'],[113988565,'#7f7568'],[113988444,'#a95f45'],[113989233,'#a9a9a4'],[113988832,'#995944']],
  flatRoofs:[113989669]
 }),
 section('Zámecká · oblouk k Brněnské a Brahmsově',[zam,b,b2,brah],{
  // Continuous smooth road shoulder inside the bend; respect the existing
  // crosswalk and the grass island between the branches.
  surfaces:[
   surface(-173349,[[518.7,991.7],[514.6,981.9],[513.638,982.316],[517.504,993.451]],[zam,south])
  ],
  walks:[walk([[519.4,1017.9],[525.7,1030.2],[530.5,1041.1],[530.8,1045.4],[528.4,1050.0],[522.6,1054.3]],1.55)],
  planting:[{kind:'grass',ring:[[476,1008],[493,1003],[506,1023],[488,1029],[474,1028]]},{kind:'grass',ring:[[522,1000],[536,994],[549,996],[555,1001],[543,1012],[532,1018],[529,1016]]}],
  trees:[[484,1028,4.4,false],[498,1024,4.1,false],[537,1002,4.2,false],[544,994,3.1,false]],
  roofTones:[[113989556,'#d4d4cf'],[113989271,'#8e6e5c'],[113988998,'#a86d55'],[113988590,'#b8b7b2']]
 }),
 section('Zámecká · západní průmyslový areál, příjezd od I/43',[1050927446,1050927447,1050927448,1050927449,39578247],{
  // September 2026 Street View: gravel access lies behind the guardrail and
  // is gated independently. The interior service roads are retained.
  surfaces:[
   {id:-173850,k:'cleared',ring:[[226,1009],[235,1001],[256,994],[264,991],[266,986],[254,980],[242,974],[229,978],[222,989],[219,1000]],joinRoads:[1050927446,1050927449]},
   {id:-173851,k:'paved',ring:[[304.051,1027.68],[304.643,1027.341],[305.982,1026.892],[304.0,1015.0],[300.0,1002.0],[294.0,989.0],[290.939,989.51],[288.156,990.36],[288.071,990.391],[290.0,1001.0],[294.0,1015.0],[299.0,1030.0],[303.871,1027.912]],joinRoads:[1050927448]},
   {id:-173852,k:'paved',ring:[[334.445,1023.839],[334.533,1023.833],[334.612,1023.873],[334.661,1023.946],[335.34,1025.983],[355.0,1020.0],[368.0,1013.0],[363.0,1007.0],[352.0,1013.0],[339.0,1016.0],[317.0,1023.0],[305.0,1027.0],[312.0,1035.0],[322.844,1030.662],[322.039,1028.254],[322.033,1028.166],[322.072,1028.088],[322.145,1028.039]],joinRoads:[1050927448,1050927447]},
   {id:-173853,k:'paved',ring:[[310,1035],[314,1034],[324,1056],[330,1062],[322,1068],[316,1054],[312,1043]],joinRoads:[1050927448]}
  ],
  roofTones:[[113988447,'#bfc4c6'],[113988871,'#c4c5c3'],[113989226,'#a6a7a5'],[113988697,'#b8bdbd'],[113989070,'#686d70'],[113989266,'#b5b7b7'],[113989474,'#9b6249']],
  flatRoofs:[113988871,113989070],
  trees:[[220,997,7,false],[257,990,6,false],[387,936,7,false]]
 })
]

// KODA record 4141 gives 82 m and concrete blocks; the September 2026
// panorama verifies the striped crown. Original surveyed position agrees with KODA;
// exact radii and band heights are illustrative.
export const tylexHeatingStack={id:11540140264,position:[326.51,949.43],height:82,baseRadius:2.2,topRadius:1.35,
 bands:[[0,2.2,'#aa9b80'],[59,1.58,'#ddd8ce'],[64,1.52,'#a6463b'],[69,1.47,'#e1ded5'],[74,1.42,'#a6463b'],[79,1.37,'#454746'],[80,1.38,'#a6463b'],[82,1.35,'#554744']],
 source:'https://koda.kominari.cz/189~Photoguide?action=karta&cislo=4141'}
