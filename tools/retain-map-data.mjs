// Keep the immediately previous *published* data snapshot during a Pages
// rollout. Never substitute new-version datasets into an old-version path.
import {mkdir,writeFile,rename,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'

const versionPattern=/^\d+(?:\.\d+){2,3}$/
const required=['city.json','square.json','relief.bin','valley.bin','trees.bin','search.json','traffic.json']
const optional=['building-attributes.json','osm-attributes.json','surfaces.geojson','geometry-sources.json']
const filenames=[...required,...optional,...[...required,...optional].filter(n=>n!=='square.json').map(n=>n+'.gz')]
export function publishedVersion(html){
 const v=html.match(/<meta name="map-version" content="([^"]+)"/)?.[1]??html.match(/src="app\.js\?v=([^"]+)"/)?.[1]
 return versionPattern.test(v||'')?v:null
}
function validate(name,bytes){
 const compressed=name.endsWith('.gz'),buf=compressed?gunzipSync(bytes):bytes
 if(!buf.length)throw Error('Empty '+name)
 if(/\.(?:json|geojson)(?:\.gz)?$/.test(name))JSON.parse(buf.toString('utf8'))
 if(/\.bin(?:\.gz)?$/.test(name)&&buf.length%2)throw Error('Invalid binary '+name)
 return bytes
}
export async function retainPreviousData({dist='dist',site='https://letovice.lubarek.cz/',version,request=fetch}){
 if(!versionPattern.test(version))throw Error('Invalid current release')
 const fetchFile=async(path)=>{
  const url=new URL(path,site);url.searchParams.set('rollout',String(Date.now()))
  const response=await request(url.href,{cache:'no-store',signal:AbortSignal.timeout(20000),redirect:'error'})
  if(!response.ok)throw Error(path+' HTTP '+response.status)
  return Buffer.from(await response.arrayBuffer())
 }
 const previous=publishedVersion((await fetchFile('.')).toString('utf8'))
 if(!previous||previous===version)return {previous:null,files:0}
 const temp=join(dist,'data','.retained-tmp'),target=join(dist,'data',previous)
 await rm(temp,{recursive:true,force:true});await mkdir(temp,{recursive:true})
 try{
  const result=[]
  for(let i=0;i<filenames.length;i+=5)result.push(...await Promise.allSettled(filenames.slice(i,i+5).map(async(name)=>{
   const bytes=validate(name,await fetchFile('data/'+previous+'/'+name))
   await writeFile(join(temp,name),bytes)
   return name
  })))
  const retained=new Set(result.filter(r=>r.status==='fulfilled').map(r=>r.value))
  for(const name of required)if(!retained.has(name))throw Error('Missing prior '+name)
  // The compressed form is an optimization, not a required download.
  await rename(temp,target)
  return {previous,files:retained.size}
 }finally{await rm(temp,{recursive:true,force:true})}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const current=process.argv[2]||JSON.parse(await (await import('node:fs/promises')).readFile('package.json','utf8')).version
 try{console.log('Previous map snapshot:',await retainPreviousData({version:current}))}
 catch(error){console.warn('Previous snapshot unavailable; automatic startup recovery remains active:',error.message)}
}
