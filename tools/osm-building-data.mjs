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
const endpoints=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']
export async function buildAttributes(){
 let result={schema:1,source:'unavailable',buildings:{}}
 if(existsSync('data/osm-attributes.json')){
  const raw=JSON.parse(readFileSync('data/osm-attributes.json','utf8'))
  if(raw.schema!==1||!raw.objects)throw Error('Invalid OSM attributes schema')
  result={...compactBuildings(raw.objects,'local'),provider:'Lokální výřez OSM',datasetTime:raw.timestamp||null,checkedAt:new Date().toISOString()}
 }else if(process.env.GITHUB_ACTIONS==='true'){
  const bbox='49.51027,16.49305,49.61680,16.65033'
  const query='[out:json][timeout:15];node["entrance"]('+bbox+')->.e;(way["building"]["height"]('+bbox+');way["building"]["building:levels"]('+bbox+');way["building"]["roof:shape"]('+bbox+');way["building"]["roof:height"]('+bbox+');way(bn.e)["building"];)->.b;.b out body;.e out body;'
  for(const endpoint of endpoints){
   try{
    const r=await fetch(endpoint+'?'+new URLSearchParams({data:query}),{signal:AbortSignal.timeout(22000)})
    if(!r.ok)throw Error('HTTP '+r.status)
    const raw=await r.json()
    if(!Array.isArray(raw.elements)||raw.remark)throw Error('Incomplete Overpass response')
    const objects={node:{},way:{},relation:{}}
    for(const e of raw.elements){
     if(e.type==='node')objects.node[e.id]={coord:[e.lon,e.lat],tags:e.tags}
     if(e.type==='way')objects.way[e.id]={nodes:e.nodes,tags:e.tags}
    }
    result={...compactBuildings(objects,'overpass'),provider:endpoint,datasetTime:raw.osm3s?.timestamp_osm_base||null,checkedAt:new Date().toISOString()}
    break
   }catch(e){console.warn('Optional building attributes:',String(e))}
  }
 }
 result.checkedAt??=new Date().toISOString()
 const json=JSON.stringify(result)
 writeFileSync('dist/data/building-attributes.json',json)
 writeFileSync('dist/data/building-attributes.json.gz',gzipSync(json))
 console.log('OSM building attributes:',result.source,Object.keys(result.buildings).length)
 return result
}
