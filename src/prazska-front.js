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
