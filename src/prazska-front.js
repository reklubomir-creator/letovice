// North Praha approach, measured from the ČÚZK orthophoto. Not a traffic surface.
export const shellCanopy={
 center:[-122.1,-1777.46],cos:.889,sin:-.458,halfWidth:12.65,halfDepth:8.75,
 // Preserve the established roadside sign position.
 sign:[5.84,18.05],
}
export function shellPoint(u,v){
 const {center:[x,y],cos,sin}=shellCanopy
 return [x+cos*u-sin*v,y+sin*u+cos*v]
}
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
