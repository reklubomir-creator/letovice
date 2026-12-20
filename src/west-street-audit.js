// Reviewed from ČÚZK orthophotos. Heights are stylised; don't infer entrances.
export const halasovaWest={
 key:'Halasova',
 roofTones:[
  [113988571,'#59535a'],[113988575,'#9b4a40'],[113988757,'#6b4d43'],
  [113989060,'#55535a'],[113989129,'#745046'],[113989267,'#aca6a1'],
  [113989491,'#55565a'],[113989572,'#9c644a'],[113989589,'#9c564a'],
  [113989636,'#5e5056'],[113990225,'#9b5b46'],[113990259,'#615158'],
  [113990305,'#6c534b'],[481032011,'#826655'],[686827990,'#444955'],
 ],
 trees:[[-705.7,670.7,7,false],[-691.7,663.8,5,false],[-729.4,691.3,7,false],[-576.1,565,8,false]],
}
export const naLavickach={
 key:'Na Lavičkách',
 roofTones:[
  [113988446,'#aa5545'],[113988568,'#674c46'],[113988666,'#8b624c'],
  [113988760,'#b4b4af'],[113989170,'#777e85'],[113989195,'#8b6250'],[113990240,'#485360'],
 ],
 trees:[[-568.4,532,6,false],[-537.2,475.2,7,false],[-526,376.8,6,false],[-543,526.7,6,false]],
}
export const westStreetSections=[halasovaWest,naLavickach]
export const westStreetAuditRoofs=new Map(westStreetSections.flatMap(s=>s.roofTones))
export const westStreetAuditTrees=westStreetSections.flatMap(s=>s.trees)

// Visible access pavement on the opposite bank of Zábludovský potok.
// This surface does not grant public access or create a route in the graph.
const halasovaBankTrace=[
 [-519.5,575.0],[-525.8,573.2],[-532,575.0],[-542.1,578.5],[-552.1,581.8],
 [-557.4,584.7],[-568,587.9],[-578.3,593.8],[-589,601.6],[-600.4,609.7],
 [-613,620],[-624.6,630.8],[-637.5,645.1],[-644.9,658.2],[-649.6,670.4],[-655.7,676.8],[-662.1,679.9],
]
function strip(pts,w){
 const side=sign=>pts.map(([x,y],i)=>{
  const p=pts[Math.max(0,i-1)],q=pts[Math.min(pts.length-1,i+1)]
  const dx=q[0]-p[0],dy=q[1]-p[1],m=sign*w/2/Math.hypot(dx,dy)
  return [x-dy*m,y+dx*m]
 })
 return [...side(1),...side(-1).reverse()]
}
export const westStreetPaved=[{id:-170343,ring:strip(halasovaBankTrace,3.8)}]
export const westStreetPavedIds=new Set(westStreetPaved.map(p=>p.id))
