// Merge at build time. Keep stable IDs, source attribution and the legacy
// square footprint available to consumers of older map packages.
export function compileSurfaces(layers,square,areas){
 const byId=new Map()
 for(const [origin,rows] of Object.entries({surveyed:layers.surveyed,manual:layers.manual})){
  const seen=new Set()
  for(const item of rows){
   const {id,area,kind,source}=item
   if(!id||seen.has(id)||!areas.has(area)||!kind||!source)throw Error('Invalid surface metadata: '+id)
   seen.add(id)
   const points=item.legacyRing?square[item.legacyRing]:item.coordinates
   if(!Array.isArray(points)||points.length<3||points.some(p=>!Array.isArray(p)||p.length!==2||
     !p.every(Number.isFinite)||Math.abs(p[0])>180||Math.abs(p[1])>90))throw Error('Invalid surface coordinates: '+id)
   const ring=points.map(p=>[...p])
   if(ring.at(-1)[0]!==ring[0][0]||ring.at(-1)[1]!==ring[0][1])ring.push([...ring[0]])
   if(new Set(ring.map(p=>p.join(','))).size<3)throw Error('Collapsed surface: '+id)
   byId.set(id,{type:'Feature',id,properties:{area,kind,source,origin},geometry:{type:'Polygon',coordinates:[ring]}})
  }
 }
 return {type:'FeatureCollection',features:[...byId.values()]}
}
