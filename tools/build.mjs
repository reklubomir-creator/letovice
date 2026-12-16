import {validateExtract} from "./validate-extract.mjs"
import {cpSync, mkdirSync, rmSync, readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {buildAttributes} from './osm-building-data.mjs'
const {version}=JSON.parse(readFileSync('package.json'))
if(process.env.GITHUB_ACTIONS==='true')validateExtract(JSON.parse(readFileSync('data/osm-attributes.json','utf8')))
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/data',{recursive:true})
cpSync('src','dist',{recursive:true})
const dataFiles=['city.json','traffic.json','search.json','square.json','valley.bin','relief.bin','trees.bin']
if(existsSync('data/osm-attributes.json'))dataFiles.push('osm-attributes.json')
for(const x of dataFiles){
 let buf=readFileSync('data/'+x)
 if(x==='traffic.json'){
  const {sha256,names,patterns,trips}=JSON.parse(readFileSync('data/timetables.json'))
  const data=JSON.parse(buf)
  if(sha256!==createHash('sha256').update(buf).digest('hex')||trips.length!==data.services.length)
   throw new Error('Regenerate data/timetables.json with tools/timetables.py for this GTFS release')
  Object.assign(data.stops,names)
  data.timetables={patterns,trips}
  buf=Buffer.from(JSON.stringify(data))
 }
 writeFileSync('dist/data/'+x,buf)
 if(buf.length>50000)writeFileSync('dist/data/'+x+'.gz',gzipSync(buf,{level:9}))
}
await buildAttributes()
// Publish restored original data under an unambiguous release path.
mkdirSync('dist/data/'+version,{recursive:true})
for(const x of readdirSync('dist/data',{withFileTypes:true}).filter(x=>x.isFile()))cpSync('dist/data/'+x.name,'dist/data/'+version+'/'+x.name)
for(const x of ['index.html','app.js','sources.html'])writeFileSync('dist/'+x,readFileSync('src/'+x,'utf8').replaceAll('__VERSION__',version))
// Version all ES-module imports including the render worker.
for(const x of readdirSync('dist').filter(x=>x.endsWith('.js'))){
 const path='dist/'+x
 const source=readFileSync(path,'utf8').replace(/(['"])((?:\.\/)?[\w-]+\.js)\1/g,(m,q,name)=>q+name+'?v='+version+q)
 writeFileSync(path,source)
}
const html='dist/index.html'
writeFileSync(html,readFileSync(html,'utf8').replace('src="app.js"','src="app.js?v='+version+'"').replace('href="style.css"','href="style.css?v='+version+'"'))
writeFileSync('dist/.nojekyll','')
import {execFileSync} from 'node:child_process'
execFileSync(process.platform==='win32'?'python':'python3',['tools/archive.py'])
