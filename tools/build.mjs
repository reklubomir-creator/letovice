import {cpSync, mkdirSync, rmSync, readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
const {version}=JSON.parse(readFileSync('package.json'))
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/data',{recursive:true})
cpSync('src','dist',{recursive:true})
const datasets=['city.json','traffic.json','search.json','square.json','valley.bin','relief.bin','trees.bin']
for(const x of datasets)cpSync('data/'+x,'dist/data/'+x)
execFileSync(process.platform==='win32'?'python':'python3',['tools/scope.py','dist/data'],{stdio:'inherit'})
for(const x of datasets){
 const buf=readFileSync('dist/data/'+x)
 if(buf.length>50000)writeFileSync('dist/data/'+x+'.gz',gzipSync(buf,{level:9}))
}
// Keep legacy data URLs for already-open older clients, and publish an immutable
// versioned set for new clients. Copy only files, not nested directories.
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
execFileSync(process.platform==='win32'?'python':'python3',['tools/archive.py'])
