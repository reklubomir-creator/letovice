import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {mkdtemp, mkdir, writeFile, readFile, rm, stat} from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import vm from 'node:vm'
import {read} from '../src/map.js'
import {publishedVersion,retainPreviousData} from './retain-map-data.mjs'

const html=readFileSync('src/index.html','utf8')
function boot(href){
 const module=html.match(/<script type="module" id="map-bootstrap">([\s\S]+?)<\/script>/)[1]
 const replaced=[],cleaned=[],timers=[],elements={startupRetry:{hidden:true},status:{},loading:{hidden:true,setAttribute(key,v){this[key]=v}}}
 const scope={window:{},document:{getElementById:id=>elements[id]},location:{href,replace:url=>replaced.push(url)},history:{state:{},replaceState:(s,t,url)=>cleaned.push(url)},URL,Date,console:{error(){}},setTimeout:fn=>timers.push(fn)}
 // Execute the actual inline bootstrap except for the browser-specific import.
 vm.runInNewContext(module.replace(/import\('\.\/app\.js\?v=__VERSION__'\).*$/m,''),scope)
 return {startup:scope.window.vlStartup,elements,replaced,cleaned,timers}
}
test('missing module or map data automatically reloads once without losing map view or query',()=>{
 const b=boot('https://letovice.lubarek.cz/?foo=1#map=49.55,16.58,18,0')
 b.startup.fail(new Error('Chybí soubor square.json'))
 b.startup.fail(new Error('Chybí soubor city.json'))
 assert.equal(b.timers.length,1);assert.match(b.elements.status.textContent,/Aktualizujeme/)
 b.timers[0]();assert.equal(b.replaced.length,1)
 const u=new URL(b.replaced[0]);assert.equal(u.hash,'#map=49.55,16.58,18,0');assert.equal(u.searchParams.get('foo'),'1');assert.ok(u.searchParams.has('__vl_refresh'))
 const next=boot(u.href);next.startup.ready();assert.equal(next.cleaned[0],'https://letovice.lubarek.cz/?foo=1#map=49.55,16.58,18,0')
})
test('repeat failure does not refresh forever, and manual retry is available',()=>{
 const b=boot('https://letovice.lubarek.cz/?__vl_refresh=1#map=49.55')
 b.startup.fail(Error('offline'))
 assert.equal(b.timers.length,0);assert.equal(b.elements.loading['data-failed'],'');assert.equal(b.elements.startupRetry.hidden,false)
 b.elements.startupRetry.onclick();assert.equal(b.replaced.length,1);assert.equal(new URL(b.replaced[0]).hash,'#map=49.55')
})
test('a missing square file retries with bypassed cache, still within the same release path',async t=>{
 const urls=[];t.mock.method(globalThis,'fetch',async(url,opts)=>{urls.push([url,opts]);return urls.length===1?new Response('',{status:404}):Response.json({square:[1,2]})})
 let count=0;assert.deepEqual(await read('square.json',()=>count++),{square:[1,2]});assert.equal(count,1)
 assert.equal(urls[0][0],'./data/square.json');assert.match(urls[1][0],/^\.\/data\/square\.json\?retry=\d+$/);assert.equal(urls[1][1].cache,'no-store')
})
test('malformed data retries once, and two missing files surface the actual error',async t=>{
 let n=0;t.mock.method(globalThis,'fetch',async()=>{n++;return n===1?new Response('bad json'):Response.json({ok:true})})
 assert.deepEqual(await read('square.json',()=>{}),{ok:true})
 t.mock.method(globalThis,'fetch',async()=>new Response('',{status:404}))
 await assert.rejects(read('square.json',()=>assert.fail('never loaded')),/Chybí soubor square.json/)
})
test('previous published version is preserved without relabeling current data; partial snapshot is discarded',async t=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'retain-map-'));t.after(()=>rm(dir,{recursive:true,force:true}))
 await mkdir(path.join(dir,'data','1.10.7'),{recursive:true});await writeFile(path.join(dir,'data','1.10.7','square.json'),'{"new":true}')
 assert.equal(publishedVersion('<script type="module" src="app.js?v=1.10.6"></script>'),'1.10.6')
 assert.equal(publishedVersion('<meta name="map-version" content="../bad">'),null)
 const request=async (url)=>{
  const p=new URL(url).pathname
  if(p==='/')return new Response('<meta name="map-version" content="1.10.6">')
  assert.match(p,/^\/data\/1\.10\.6\//)
  return p.endsWith('.json')?Response.json({old:true}):p.endsWith('.bin')?new Response(new Uint8Array([0,1])):new Response('',{status:404})
 }
 const result=await retainPreviousData({dist:dir,version:'1.10.7',request})
 assert.equal(result.previous,'1.10.6')
 assert.deepEqual(JSON.parse(await readFile(path.join(dir,'data','1.10.6','square.json'),'utf8')),{old:true})
 assert.deepEqual(JSON.parse(await readFile(path.join(dir,'data','1.10.7','square.json'),'utf8')),{new:true})
 await rm(path.join(dir,'data','1.10.6'),{recursive:true})
 await assert.rejects(retainPreviousData({dist:dir,version:'1.10.7',request:async u=>u.includes('square.json')?new Response('',{status:404}):request(u)}),/Missing prior square/)
 await assert.rejects(stat(path.join(dir,'data','1.10.6')))
})
