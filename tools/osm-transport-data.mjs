// Compact OSM transport network; preserve direction and shared node IDs.
const roadKinds=new Set(['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','busway','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link'])
export function compactTransport(objects){
 const nodes=objects.node||{},ways=objects.way||{},roads={},railways={},levels={},restrictions=[]
 const pick=(tags,keys)=>Object.fromEntries(keys.filter(k=>typeof tags[k]==='string').map(k=>[k,tags[k]]))
 for(const [id,w] of Object.entries(ways)){
  const t=w.tags||{}
  if(!w.nodes?.length||!w.nodes.every(n=>Array.isArray(nodes[n]?.coord)))continue
  if(t.railway||t.highway||t.waterway){
   const attrs=pick(t,['bridge','layer','tunnel','covered','waterway','railing','lit'])
   if(Object.keys(attrs).length)levels[id]=attrs
  }
  if(roadKinds.has(t.highway)){
   roads[id]={nodes:w.nodes,coords:w.nodes.map(n=>nodes[n].coord),tags:pick(t,['highway','oneway','junction','width','lanes','lanes:forward','lanes:backward','maxspeed','maxspeed:forward','maxspeed:backward','access','vehicle','motor_vehicle','motorcar','service'])}
  }
  if(t.railway==='rail')railways[id]={nodes:w.nodes,coords:w.nodes.map(n=>nodes[n].coord),tags:pick(t,['railway','usage','service','maxspeed','maxspeed:forward','maxspeed:backward','oneway'])}
 }
 for(const [id,r] of Object.entries(objects.relation||{})){
  const t=r.tags||{}
  if(t.type!=='restriction'||!/^(no_|only_)/.test(t.restriction||'')||t['restriction:conditional']||/(motorcar|motor_vehicle|vehicle)/.test(t.except||''))continue
  const from=r.members.filter(m=>m[2]==='from'&&m[0]==='way'),to=r.members.filter(m=>m[2]==='to'&&m[0]==='way'),via=r.members.filter(m=>m[2]==='via')
  if(from.length!==1||to.length!==1||via.length!==1||via[0][0]!=='node')continue
  const a=from[0][1],b=to[0][1],n=via[0][1]
  if(!roads[a]?.nodes.includes(n)||!roads[b]?.nodes.includes(n)||!nodes[n]?.coord)continue
  restrictions.push({id:Number(id),from:a,to:b,via:n,coord:nodes[n].coord,kind:t.restriction})
 }
 const incidence=new Map()
 for(const [id,w] of Object.entries(railways))for(let i=0;i<w.nodes.length;i++){
  const n=w.nodes[i],a=incidence.get(n)||[]
  if(i>0)a.push({way:Number(id),node:w.nodes[i-1]})
  if(i+1<w.nodes.length)a.push({way:Number(id),node:w.nodes[i+1]})
  incidence.set(n,a)
 }
 const switches=[]
 for(const [id,edges] of incidence){
  if(nodes[id]?.tags?.railway!=='switch')continue
  const branches=[...new Set(edges.map(e=>e.node))]
  if(branches.length>=3)switches.push({id:Number(id),coord:nodes[id].coord,ways:[...new Set(edges.map(e=>e.way))],branches:branches.length})
 }
 return {roads,railways,restrictions,switches,levels}
}
