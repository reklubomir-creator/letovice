import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import worker from '../dist/server/index.js'
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.zip':'application/zip'}
const ASSETS={async fetch(req){
 const path=new URL(req.url).pathname
 if(!/^\/[A-Za-z0-9._/-]*$/.test(path)||path.includes('..'))return new Response(null,{status:404})
 const file='dist/client'+(path==='/'?'/index.html':path)
 try{return new Response(await readFile(file),{headers:{'Content-Type':types[extname(file)]||'application/octet-stream'}})}catch{return new Response(null,{status:404})}
}}
createServer(async(req,res)=>{
 const r=await worker.fetch(new Request('http://localhost'+req.url),{ASSETS})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
}).listen(Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||4173,'127.0.0.1')
