import {compactPlaces} from './osm-places-data.mjs'
import {compactStreetObjects} from './osm-street-objects.mjs'
import {compactTransport} from './osm-transport-data.mjs'
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const tags=['height','building:levels','roof:shape','roof:height','roof:orientation','roof:direction']
export function compactBuildings(objects,source){
 const buildings={}, nodes=objects.node||{}, ways=objects.way||{}
 const add=(id,w,t=w.tags||{})=>{
  const attributes=Object.fromEntries(tags.filter(k=>typeof t[k]==='string').map(k=>[k,t[k]]))
  const entrances=(w.nodes||[]).flatMap(id=>{
   const n=nodes[id],t=n?.tags||{}
   return t.entrance&&t.entrance!=='no'&&t.entrance!=='exit'&&Array.isArray(n.coord)?[{coord:n.coord,entrance:t.entrance}]:[]
  })
  if(Object.keys(attributes).length||entrances.length)buildings[id]={attributes,entrances}
 }
 for(const [id,w] of Object.entries(ways))if(w.tags?.building&&w.tags.building!=='no')add(id,w)
 for(const r of Object.values(objects.relation||{})){
  if(!r.tags?.building||r.tags.building==='no')continue
  const outer=(r.members||[]).filter(([type,,role])=>type==='way'&&role==='outer')
  if(outer.length!==1)continue
  const id=outer[0][1],w=ways[id]
  if(w)add(id,w,{...w.tags,...r.tags})
 }
 return {schema:1,source,buildings}
}

// Extract the exact node/way shape expected by the existing signal parser.
export function compactRailSignals(objects){
 const nodes=objects.node||{},ways=objects.way||{}
 const signals=new Map(Object.entries(nodes).filter(([,n])=>n.tags?.railway==='signal'&&Array.isArray(n.coord)))
 const elements=[...signals].map(([id,n])=>({type:'node',id:Number(id),lon:n.coord[0],lat:n.coord[1],tags:n.tags}))
 for(const [id,w] of Object.entries(ways)){
  if(w.tags?.railway!=='rail'||!w.nodes?.some(n=>signals.has(String(n))))continue
  if(!w.nodes.every(n=>Array.isArray(nodes[n]?.coord)))continue
  elements.push({type:'way',id:Number(id),nodes:w.nodes,geometry:w.nodes.map(n=>({lon:nodes[n].coord[0],lat:nodes[n].coord[1]})),tags:w.tags})
 }
 return elements
}
export async function buildAttributes(){
 let result={schema:1,source:'unavailable',buildings:{}}
 if(existsSync('data/osm-attributes.json')){
  const raw=JSON.parse(readFileSync('data/osm-attributes.json','utf8'))
  if(raw.schema!==1||!raw.objects)throw Error('Invalid OSM attributes schema')
  result={...compactBuildings(raw.objects,'local'),
   provider:raw.provider||'Lokální výřez OSM',datasetTime:raw.timestamp||null,
   checkedAt:raw.checkedAt||null,counts:raw.counts||{},
   railElements:compactRailSignals(raw.objects),transport:compactTransport(raw.objects),streetObjects:compactStreetObjects(raw.objects),places:compactPlaces(raw.objects)}
 }
 const json=JSON.stringify(result)
 writeFileSync('dist/data/building-attributes.json',json)
 writeFileSync('dist/data/building-attributes.json.gz',gzipSync(json))
 console.log('OSM building attributes:',result.source,Object.keys(result.buildings).length,'rail elements:',result.railElements?.length||0,'provider:',result.provider||'none','dataset:',result.datasetTime||'unknown')
 if(result.streetObjects)console.log('OSM street objects:',Object.keys(result.streetObjects.parking).length,'parking areas,',result.streetObjects.spaces.length,'spaces,',result.streetObjects.furniture.length,'furniture points')
 if(result.places)console.log('OSM named places:',result.places.length,'with hours:',result.places.filter(p=>p.tags.opening_hours).length,'with website:',result.places.filter(p=>p.tags.website||p.tags['contact:website']).length)
 return result
}
