// Publish only named, public-facing establishments from the existing OSM extract.
const categories={shop:true,craft:true,office:true,healthcare:true,amenity:new Set(['restaurant','cafe','fast_food','pub','bar','ice_cream','pharmacy','bank','post_office','fuel','car_wash','clinic','doctors','dentist','veterinary','library','school','kindergarten','hospital','cinema','theatre','community_centre','marketplace','bureau_de_change']),tourism:new Set(['hotel','guest_house','hostel','motel','museum','gallery','information','attraction'])}
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
const category=t=>Object.entries(categories).find(([k,v])=>t[k]&&!['no','vacant','closed','disused','abandoned','construction','proposed','yes'].includes(t[k])&&(v===true||v.has(t[k])))
export function compactPlaces(objects){
 const nodes=objects.node||{},ways=objects.way||{},out=[]
 const add=(type,id,t,p,building=null)=>{
  const cat=category(t)
  if(!cat||!valid(p)||typeof t.name!=='string'||!t.name.trim()||['private','no'].includes(t.access))return
  const k=cat[0],fields=['name','brand','operator','opening_hours','website','contact:website','addr:street','addr:housenumber','addr:place','cuisine','wheelchair']
  const tags=Object.fromEntries(fields.filter(k=>typeof t[k]==='string'&&t[k].trim()).map(k=>[k,t[k]]))
  out.push({id:'osm-'+type+'-'+id,kind:k,category:t[k],coord:p,building,tags})
 }
 const centre=w=>{
  const ns=w.nodes||[]
  if(ns.length<4||ns[0]!==ns.at(-1))return null
  const pts=ns.slice(0,-1).map(n=>nodes[n]?.coord)
  if(!pts.every(valid))return null
  return pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0])
 }
 for(const [id,n] of Object.entries(nodes))add('node',id,n.tags||{},n.coord)
 for(const [id,w] of Object.entries(ways))add('way',id,w.tags||{},centre(w),Number(id))
 for(const [id,r] of Object.entries(objects.relation||{})){
  const outer=(r.members||[]).filter(([type,,role])=>type==='way'&&role==='outer')
  if(outer.length===1&&ways[outer[0][1]])add('relation',id,r.tags||{},centre(ways[outer[0][1]]),Number(outer[0][1]))
 }
 return out
}
