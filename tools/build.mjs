import {validateExtract} from "./validate-extract.mjs"
import {retainPreviousData} from './retain-map-data.mjs'
import {makeTvPage} from './tv-page.mjs'
import {cpSync, mkdirSync, rmSync, readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {buildAttributes} from './osm-building-data.mjs'
import {mergeNationalRail} from './national-rail.mjs'
import {compileSurfaces} from './area-surfaces.mjs'
import {windows} from '../src/advent-windows.js'
import {basename,dirname,resolve} from 'node:path'
const {version}=JSON.parse(readFileSync('package.json'))
if(process.env.GITHUB_ACTIONS==='true')validateExtract(JSON.parse(readFileSync('data/osm-attributes.json','utf8')))
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/data',{recursive:true})
const photos=new Set(windows.flatMap(({photo,hint})=>hint?[photo,hint]:[photo]))
const album=resolve('src/okna')
for(const name of photos)if(!/^[-_a-z0-9]+\.(jpg|webp|png)$/i.test(name)||!existsSync(resolve(album,name)))
 throw new Error('Chybí fotografie adventního okénka: '+name)
cpSync('src','dist',{recursive:true,filter:path=>dirname(resolve(path))!==album||photos.has(basename(path))})
const dataFiles=['city.json','traffic.json','search.json','square.json','valley.bin','relief.bin','trees.bin']
if(existsSync('data/osm-attributes.json'))dataFiles.push('osm-attributes.json')
const geometryDirectory='data/geometry'
const areaFiles=readdirSync(geometryDirectory).filter(name=>name.endsWith('.json')&&name!=='surface-layers.json')
const areas=areaFiles.map(name=>JSON.parse(readFileSync(geometryDirectory+'/'+name,'utf8')))
const square=JSON.parse(readFileSync('data/square.json','utf8'))
const layers=JSON.parse(readFileSync(geometryDirectory+'/surface-layers.json','utf8'))
const surfaces=compileSurfaces(layers,square,new Set(areas.map(a=>a.id)))
writeFileSync('dist/data/surfaces.geojson',JSON.stringify(surfaces))
writeFileSync('dist/data/geometry-sources.json',JSON.stringify(areas))
for(const x of dataFiles){
 let buf=readFileSync('data/'+x)
 if(x==='square.json'){
  const footprint=surfaces.features.find(f=>f.id==='namesti-pesi')
  if(footprint)square.square=footprint.geometry.coordinates[0].slice(0,-1)
  square.reviewedGeometry={features:surfaces.features.filter(f=>f!==footprint)}
  buf=Buffer.from(JSON.stringify(square))
 }
 if(x==='traffic.json'){
  const {sha256,names,patterns,trips}=JSON.parse(readFileSync('data/timetables.json'))
  const data=JSON.parse(buf)
  if(sha256!==createHash('sha256').update(buf).digest('hex')||trips.length!==data.services.length)
   throw new Error('Regenerate data/timetables.json with tools/timetables.py for this GTFS release')
  Object.assign(data.stops,names)
  data.timetables={patterns,trips}
  if(existsSync('data/national-rail.json'))mergeNationalRail(data,JSON.parse(readFileSync('data/national-rail.json','utf8')))
  buf=Buffer.from(JSON.stringify(data))
 }
 writeFileSync('dist/data/'+x,buf)
 if(buf.length>50000)writeFileSync('dist/data/'+x+'.gz',gzipSync(buf,{level:9}))
}
await buildAttributes()
// Publish restored original data under an unambiguous release path.
mkdirSync('dist/data/'+version,{recursive:true})
for(const x of readdirSync('dist/data',{withFileTypes:true}).filter(x=>x.isFile()))cpSync('dist/data/'+x.name,'dist/data/'+version+'/'+x.name)
for(const x of ['index.html','app.js','sources.html','map-preview.html'])writeFileSync('dist/'+x,readFileSync('src/'+x,'utf8').replaceAll('__VERSION__',version))
// Version all ES-module imports including the render worker.
for(const x of readdirSync('dist').filter(x=>x.endsWith('.js'))){
 const path='dist/'+x
 const source=readFileSync(path,'utf8').replace(/(['"])((?:\.\/)?[\w-]+\.js)\1/g,(m,q,name)=>q+name+'?v='+version+q)
 writeFileSync(path,source)
}
const html='dist/index.html'
writeFileSync(html,readFileSync(html,'utf8').replace('src="app.js"','src="app.js?v='+version+'"').replace('href="style.css"','href="style.css?v='+version+'"'))
writeFileSync('dist/tv.html',makeTvPage(readFileSync(html,'utf8')))
const previewHtml='dist/map-preview.html'
writeFileSync(previewHtml,readFileSync(previewHtml,'utf8').replace('src="map-preview.js"','src="map-preview.js?v='+version+'"').replace('href="map-preview.css"','href="map-preview.css?v='+version+'"'))
writeFileSync('dist/.nojekyll','')
import {execFileSync} from 'node:child_process'
execFileSync(process.platform==='win32'?'python':'python3',['tools/archive.py',...photos])

// Keep the previous public snapshot on Pages when available. A transient
// network failure must not prevent a new functional release from publishing.
if(process.env.GITHUB_ACTIONS==='true'){
 try{console.log('Previous map snapshot:',await retainPreviousData({version}))}
 catch(error){console.warn('Previous snapshot unavailable; automatic startup recovery remains active:',error.message)}
}
