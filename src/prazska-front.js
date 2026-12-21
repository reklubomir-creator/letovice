// North Praha approach, measured from the ČÚZK orthophoto. Not a traffic surface.
export const shellCanopy={
 center:[-122.1,-1777.46],cos:.889,sin:-.458,halfWidth:12.65,halfDepth:8.75,
}
export function shellPoint(u,v){
 const {center:[x,y],cos,sin}=shellCanopy
 return [x+cos*u-sin*v,y+sin*u+cos*v]
}
// Within the grass strip, immediately before its rounded southern tip.
export const shellTotem={position:[-113.9,-1741.5],angle:-.55,width:1.55,depth:.32,height:6.25}
// Visible pavement only: interpolate the 8 m → 9.6 m transition of Pražská
// over both sides of the shared node, rather than a stepped shoulder.
export function shellPrazskaPavement(l){
 if(l.id!==1282828219&&l.id!==1282828220)return
 const ends=[l.pts[0],l.pts.at(-1)], [a,b]=ends[0][1]<ends[1][1]?ends:ends.reverse()
 const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2))
 const bank=side=>Array.from({length:n+1},(_,i)=>{
  const t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t
  const p=Math.max(0,Math.min(1,(y+1798)/42))
  const hw=(4+.8*p*p*(3-2*p))*side
  return [x+.862*hw,y-.507*hw]
 })
 return [...bank(-1),...bank(1).reverse()]
}
function softCorners(ring,radius){
 const along=(a,b)=>{const d=Math.min(.43,radius/(Math.hypot(b[0]-a[0],b[1]-a[1])||1));return a.map((v,i)=>v+(b[i]-v)*d)}
 return ring.flatMap((v,i)=>{
  const a=along(v,ring[(i+ring.length-1)%ring.length]),b=along(v,ring[(i+1)%ring.length])
  return Array.from({length:7},(_,i)=>{const t=i/6,r=1-t;return v.map((x,j)=>r*r*a[j]+2*r*t*x+t*t*b[j])})
 })
}
// Follow the curved tarmac returns in the orthophoto. These fill seams only
// on the station side; they do not create or move a traffic or walking axis.
export const shellMouthFlares=[
 softCorners([[-171.3,-1821],[-169.2,-1817.5],[-166.3,-1814.3],[-162.1,-1811.9],[-159.5,-1810.7],
 [-157.2,-1809.6],[-154.9,-1808.9],[-152.3,-1809.3],[-150.9,-1810.4],[-144.2,-1810],
 [-141.7,-1800.7],[-147,-1800.7],[-149.2,-1801.5],[-150.9,-1801.5],[-152.5,-1800.8],
 [-153.7,-1799.3],[-154.4,-1796.8],[-154.2,-1794.6],[-155.3,-1792.3],
 [-158.9,-1798.9],[-162.6,-1804.4],[-165.6,-1809.7],[-169.2,-1814.6]],2.2),
 softCorners([[-125.4,-1741.8],[-120.2,-1739.1],[-115.7,-1736.4],[-109.8,-1738.1],[-106.9,-1744.2],[-101.2,-1747.4],[-95.7,-1748.3],[-93.6,-1745.9],[-98.9,-1740.2],[-104.2,-1736.8],[-109.4,-1733.1],[-113.1,-1728.9],[-115.7,-1727.7],[-121.8,-1733.5]],3.7),
]
export const shellForecourt={id:-173005,rings:[
 [[-154.9,-1808.9],[-152.3,-1809.3],[-150.9,-1810.4],
 [-153,-1817.3],[-145.4,-1820.3],[-136.1,-1822.5],[-133.3,-1818.3],[-129.6,-1809],
 [-126.7,-1803.4],[-123.2,-1805],[-116.1,-1791.5],[-110.8,-1784],[-106.5,-1776],
 [-100.1,-1777.2],[-94.6,-1782.2],[-93.7,-1776.4],[-96.5,-1769.9],[-94.9,-1764.1],
 [-98.3,-1758.8],[-101.2,-1753.8],[-100.2,-1749.6],[-96.8,-1748],[-89.2,-1752.8],
 [-80,-1759.6],[-75.6,-1756.8],[-85.5,-1748],[-91.4,-1742.7],[-98.4,-1738.5],
 [-103.4,-1733.2],[-109.9,-1729.5],[-114.4,-1728.6],[-117.3,-1730],[-115.7,-1736],
 [-110.5,-1739.7],[-109.8,-1742.5],[-111,-1744.9],[-113.1,-1745.9],[-116,-1745.3],
 [-118.4,-1747],[-121.8,-1753.2],[-126.9,-1755.4],[-126.7,-1758],[-131.3,-1763.9],
 [-135.8,-1770.5],[-137.7,-1778.4],[-140.8,-1784.4],[-143,-1785.8],[-146.4,-1795.3],
 [-146,-1798.1],[-147.5,-1800.5],[-150.6,-1801.9],[-152.7,-1802],[-153.4,-1804.4]],
].map(ring=>softCorners(ring,2.7))}
// September 2026 panorama: a plain driveway, with no zebra, and signs
// facing Pražská on either side of the exit.
export const shellNorthUnmarked=z=>Math.hypot(z.x+154.26,z.y+1803.61)<2.1
export const shellNorthExitSigns=[[-154.7,-1810.4],[-150.5,-1799.9]]
export const shellInteriorAxes=new Set([26376534])
export const shellTrees=[
 [-120.39,-1829.51,7,false],
 [-109.73,-1811.46,8,false],
 [-102.99,-1803.90,8,false],
 [-96.68,-1794.53,8,false],
 [-91.20,-1785.01,8,false],
 [-84.05,-1771.44,9,false],
]

// DOPAZ 1119/82a, ČÚZK: four roof corners; axes follow the canopy, not I/43.
export const dopazCanopy={center:[-47.5,-1521.5],angle:-.49,halfWidth:10.45,halfDepth:5.85}
export const dopazTruckYard={
 id:985142057,
 // Indicative positions of vehicles along the perimeter. These are not painted bays.
 slots:[
  [-119,-1592,.68,'semi'],
  [-140,-1574,.86,'semi'],
  [-79,-1575,2.77,'semi'],
  [-128,-1526,-.46,'semi'],[-126,-1521,-.46,'semi'],[-123,-1516,-.46,'semi'],
  [-120,-1511,-.46,'semi'],[-117,-1506,-.46,'semi'],
  [-83,-1500,-1.98,'bus'],[-95,-1559,1.18,'car'],[-85,-1531,1.18,'car'],[-81,-1521,1.18,'car']
 ]
}

// Broad asphalt around the access and crescent-shaped green islands. Render
// only; use the existing OSM service axes for routing and parking clearance.
export const dopazForecourt={id:-170346,rings:[
 [[-90.8,-1553],[-73.8,-1561.9],[-64,-1567.2],[-59.7,-1573.1],[-54.4,-1560.3],[-49.9,-1550.8],[-46.1,-1546.7],[-43.4,-1540.8],[-39.4,-1530.2],[-35.8,-1517.2],[-31.4,-1504.7],[-30.9,-1500.2],[-32.5,-1496.6],[-38.1,-1492.7],[-50.4,-1488.3],[-59.5,-1484.6],[-64.9,-1485.8],[-68.3,-1490.8],[-74,-1509.9],[-76.7,-1522.5],[-80.5,-1535],[-83.7,-1541.9],[-88.4,-1541.6]],
 [[-79.2,-1535.5],[-75.6,-1537.2],[-71.8,-1535.5],[-68.9,-1529.7],[-64.5,-1526.4],[-60.6,-1521.1],[-57.1,-1515.2],[-54.4,-1509.1],[-55,-1506.6],[-58.8,-1503.8],[-63.8,-1503.8],[-67.4,-1507.7],[-69.8,-1516.6],[-72.3,-1524.7],[-76.1,-1529.7]],
 [[-67.6,-1547.5],[-66.7,-1550.2],[-62.2,-1553.3],[-57.4,-1554.1],[-52.6,-1552.7],[-49.9,-1550.2],[-45.9,-1546],[-46.2,-1542.8],[-51.4,-1540.3],[-57.9,-1540.3],[-62.9,-1542.2],[-66.2,-1544.7]],
]}
// Service axes already represented by full paved surfaces above.
export const dopazInteriorAxes=new Set([985142056,985142058,985142059])
