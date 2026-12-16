// A failed weekly update must not replace the last usable Pages artifact.
import {readFileSync,existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export function validateExtract(raw,previous=null){
 if(raw?.schema!==1||!raw.objects?.node||!raw.objects?.way)throw Error('Missing OSM extract')
 for(const [k,min] of Object.entries({buildings:4500,roads:1800,places:300,rail:100,water:200})){
  const value=raw.counts?.[k]
  if(!Number.isInteger(value)||value<Math.max(min,(previous?.counts?.[k]||0)*.8))throw Error('Incomplete OSM layer '+k)
 }
 if(!Number.isFinite(Date.parse(raw.timestamp))||Date.parse(raw.timestamp)<Date.parse(previous?.timestamp))throw Error('Missing or older OSM timestamp')
 if(Object.keys(raw.objects.way).length<raw.counts.buildings||Object.keys(raw.objects.node).length<raw.counts.roads)throw Error('Truncated OSM geometry')
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [next,old]=process.argv.slice(2),read=f=>JSON.parse(readFileSync(f))
 validateExtract(read(next),old&&existsSync(old)?read(old):null)
}
