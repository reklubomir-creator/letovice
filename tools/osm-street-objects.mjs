// Small, source-derived parking and furniture dataset, separate from base geometry.
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
const furnitureKind=t=>t.emergency==='fire_hydrant'?'fire_hydrant':t.amenity==='waste_basket'?'waste_basket':t.amenity==='bicycle_parking'?'bicycle_parking':null
const keys=['parking','parking:orientation','orientation','direction','capacity','access','parking:lane','parking:condition','surface','bicycle_parking','fire_hydrant:type']
const pick=t=>Object.fromEntries(keys.filter(k=>typeof t[k]==='string').map(k=>[k,t[k]]))
export function compactStreetObjects(objects){
 const nodes=objects.node||{},ways=objects.way||{},parking={},spaces=[],furniture=[]
 for(const [id,n] of Object.entries(nodes)){
  if(!valid(n.coord))continue
  const t=n.tags||{},k=furnitureKind(t)
  if(k)furniture.push({id:'node/'+id,k,coord:n.coord,tags:pick(t)})
  if(t.amenity==='parking_space')spaces.push({id:'node/'+id,coord:n.coord,tags:pick(t)})
 }
 const ringOf=w=>{
  const ids=w.nodes||[]
  if(ids.length<4||ids[0]!==ids.at(-1))return null
  const ring=ids.slice(0,-1).map(n=>nodes[n]?.coord)
  return ring.every(valid)?ring:null
 }
 for(const [id,w] of Object.entries(ways)){
  const t=w.tags||{}
  if(t.amenity==='parking')parking[id]=pick(t)
  if(t.amenity==='parking_space'){
   const ring=ringOf(w)
   if(ring)spaces.push({id:'way/'+id,ring,tags:pick(t)})
  }
  // An area bicycle rack may be large: don't invent a point rack from it.
 }
 for(const r of Object.values(objects.relation||{})){
  if(r.tags?.amenity!=='parking')continue
  const outer=(r.members||[]).filter(([type,,role])=>type==='way'&&role==='outer')
  if(outer.length===1)parking[outer[0][1]]={...parking[outer[0][1]],...pick(r.tags)}
 }
 return {parking,spaces,furniture}
}
