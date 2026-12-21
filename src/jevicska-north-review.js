// Orthophoto-derived, display-only ground details. Coordinates in local metres.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
// Small display-only access surfaces. A tapered strip is built around the
// surveyed centre of each one; hidden links and through traffic are not inferred.
function access(id,pts,width,joinRoads){
 const bank=side=>pts.map(([x,y],i)=>{
  const A=pts[Math.max(0,i-1)],B=pts[Math.min(pts.length-1,i+1)]
  const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)
  return [x-dy*width*.5*side/d,y+dx*width*.5*side/d]
 })
 return {id,k:'paved',ring:[...bank(-1),...bank(1).reverse()],...(joinRoads?{joinRoads}:null)}
}
export const jevicskaHouseAccess=[
 access(-173020,[[320.7,-1718.7],[319,-1724.7],[318.3,-1731.5],[317.7,-1736]],3.5,[47198393]),
 access(-173021,[[314.6,-1754.5],[312.8,-1760.6],[313.2,-1767.6],[313.35,-1772.7],[313.4,-1779.5],[313.6,-1783.8],[315.5,-1787.4],[318.8,-1794.6],[321.8,-1800.9],[324.8,-1806.7],[327.45,-1812.7],[326.8,-1818.8],[327.45,-1826.6]],2.4),
 access(-173022,[[399.2,-1809.4],[393.9,-1811.8],[389.1,-1813.4],[382.3,-1814.4]],2.65,[259324932]),
 access(-173023,[[300.2,-1875.5],[304.7,-1878.45],[306.2,-1883.7],[306.5,-1889.4],[308.1,-1895],[316.6,-1900.0],[327.5,-1900.6]],3.6,[47198395]),
 access(-173024,[[302.7,-1876.1],[305.8,-1873.6],[306.4,-1867],[305.9,-1859.7],[311.3,-1858.4],[320,-1858.9]],2.8,[47198395]),
 access(-173025,[[409.8,-1952.6],[404.8,-1953.4],[400.4,-1954.7],[396.6,-1954.9]],3.3,[259324932]),
]
export const jevicskaNorthReview=[
 section('Jevíčská · od Havírny k prvním domům',[503949229,259324932,47198393],{
  roofTones:[[394959755,'#77716c'],[394959801,'#9b6150'],[394959565,'#946d5a'],[394959510,'#8e6e5e'],[1243669427,'#aaa394']],
  trees:[[343,-1804,6,false],[347,-1816,7,false],[357,-1830,9,false],[343,-1741,7,false],[352,-1769,8,false],[414,-1813,7,false],[383,-1745,5,false],[390,-1753,6,false]],
  surfaces:jevicskaHouseAccess.slice(0,3),
 }),
 section('Jevíčská · mezi horními domy',[259324932,47198395],{
  surfaces:jevicskaHouseAccess.slice(3),
  roofTones:[[394959579,'#a16c54'],[394959573,'#a19a91'],[1330868155,'#929396']],
  flatRoofs:[1330868155],
  sheds:[{id:-173012,ring:[[377.3,-1953.2],[394.3,-1951.5],[394.6,-1948.9],[377,-1950.5]],height:2.4,ridge:.3,wall:'#a0a199',tiles:'#c5c6bf'}],
  trees:[[357,-1837,8,false],[359,-1858,8,false],[342,-1876,8,false],[350,-1888,7,false],[372,-1891,8,false],[383,-1915,7,false],[393,-1926,9,false],[368,-1947,8,false],[425,-1964,6,false]],
  planting:[{kind:'grass',ring:[[395,-1912],[404,-1916],[404,-1904],[398,-1897],[390,-1896]]}],
 }),
 section('Jevíčská · od zástavby k loukám',[259324932],{
  trees:[[429,-1970,7,false],[432,-1987,8,false],[439,-2004,7,false],[390,-1999,8,false],[391,-2029,8,false],[407,-2042,8,false],[421,-2065,8,false],[439,-2075,7,false],[456,-2083,7,false]],
  planting:[{kind:'grass',ring:[[420,-2030],[426,-2036],[431,-2032],[428,-2024],[423,-2021]]}],
 }),
 section('Jevíčská · stoupání podél lesa',[259324932],{
  trees:[[453,-2096,8,false],[458,-2110,8,false],[466,-2124,8,false],[480,-2136,9,false],[486,-2151,8,false],[496,-2167,9,false],[506,-2185,8,false],[505,-2201,8,false],[506,-2217,8,false]],
  planting:[{kind:'grass',ring:[[459,-2098],[470,-2114],[472,-2117],[474,-2116],[467,-2103],[464,-2097]]}],
 }),
 section('Jevíčská · k odbočce za lesem',[259324932,260971232],{
  trees:[[506,-2232,8,false],[505,-2246,9,false],[504,-2271,8,false],[507,-2290,9,false],[513,-2311,8,false],[521,-2336,9,false],[526,-2351,8,false],[547,-2370,7,false],[564,-2365.5,6,false]],
  surfaces:[{id:-173013,k:'paved',joinRoads:[259324932,260971232],ring:[[534.9,-2367],[543,-2368],[549,-2362],[557,-2359],[555,-2354],[545,-2354],[539,-2351],[534,-2354]]}],
 }),
]
