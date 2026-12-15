import {cpSync, mkdirSync, rmSync, readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const {version}=JSON.parse(readFileSync('package.json'))
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/data',{recursive:true})
cpSync('src','dist',{recursive:true})
for(const x of ['city.json','traffic.json','search.json','square.json','valley.bin','relief.bin','trees.bin']){
 const buf=readFileSync('data/'+x)
 writeFileSync('dist/data/'+x,buf)
 if(buf.length>50000)writeFileSync('dist/data/'+x+'.gz',gzipSync(buf,{level:9}))
}
for(const x of ['index.html','app.js','sources.html'])writeFileSync('dist/'+x,readFileSync('src/'+x,'utf8').replaceAll('__VERSION__',version))
writeFileSync('dist/.nojekyll','')
import {execFileSync} from 'node:child_process'
execFileSync(process.platform==='win32'?'python':'python3',['tools/archive.py'])
