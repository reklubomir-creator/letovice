import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import worker from '../advent-admin/worker.mjs'
import {feedbackPublic} from '../advent-admin/feedback-store.mjs'
import {badgeClient,badgeNumber} from '../src/feedback-badge.js'
const base='https://advent.example',origin='https://letovice.lubarek.cz',other='https://reklubomir-creator.github.io',state='a'.repeat(32)
const dbFor=()=>{
 const sqlite=new DatabaseSync(':memory:')
 const prepare=query=>{const stmt=(...args)=>({run:async()=>({meta:sqlite.prepare(query).run(...args)}),first:async()=>sqlite.prepare(query).get(...args),all:async()=>({results:sqlite.prepare(query).all(...args)})});return {...stmt(),bind:stmt}}
 return {sqlite,prepare,batch:async stmts=>{for(const s of stmts)await s.run()}}
}
const req=(path,headers={},method='GET',body)=>new Request(base+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})})
const payload={lat:49.546759,lon:16.573949,era:'now',source:'center',message:'Chybí zde chodník.',website:''}
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}}
test('Owner-only count flow reuses authenticated cookie, exact scope and immediate logout revocation',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close())
 await feedbackPublic(req('/api/feedback',{Origin:origin,'Content-Type':'application/json'},'POST',payload),db)
 const env={GITHUB_CLIENT_ID:'test',GITHUB_CLIENT_SECRET:'secret',ADVENT_DB:db}
 const call=(path,h={},m='GET',body)=>worker.fetch(req(path,h,m,body),env)
 const pre=await call('/api/feedback/count',{Origin:origin},'OPTIONS');assert.equal(pre.status,204);assert.equal(pre.headers.get('Access-Control-Allow-Origin'),origin)
 assert.equal((await call('/api/feedback/count',{Origin:origin})).status,401)
 assert.equal((await call('/api/feedback/count',{Origin:'https://evil.example'})).status,403)
 assert.equal((await call('/badge/connect?badge=evil&badgeState='+state)).status,400)
 const connect=await call('/badge/connect?badge=custom&badgeState='+state)
 assert.equal(connect.status,303);assert.match(connect.headers.get('Location'),/^\/login\?/)
 let owner=1
 t.mock.method(globalThis,'fetch',async(url)=>url==='https://github.com/login/oauth/access_token'?Response.json({access_token:'token',scope:''}):Response.json({id:owner}))
 async function login(path){const start=await call(path),flow=start.headers.get('Set-Cookie').split(';')[0],s=new URL(start.headers.get('Location')).searchParams.get('state');return call('/callback?code=test&state='+s,{Cookie:flow})}
 assert.equal((await login(connect.headers.get('Location'))).status,403)
 owner=340604736
 const auth=await login(connect.headers.get('Location'));assert.equal(auth.status,303)
 const url=new URL(auth.headers.get('Location'));assert.equal(url.origin,origin);assert.equal(url.search,'');const fragment=new URLSearchParams(url.hash.slice(1));assert.equal(fragment.get('badgeState'),state)
 const token=fragment.get('badge');assert.match(token,/^custom\.\d{13}\.[\w-]{43}\.[\w-]{43}$/)
 const cookie=auth.headers.getSetCookie().find(s=>s.startsWith('__Host-advent=')).split(';')[0]
 const bearer={Origin:origin,Authorization:'Bearer '+token}
 const count=await call('/api/feedback/count',bearer);assert.equal(count.status,200);assert.deepEqual(await count.json(),{count:1});assert.equal(count.headers.get('Cache-Control'),'no-store');assert.equal(count.headers.get('Access-Control-Allow-Credentials'),null)
 assert.equal((await call('/api/feedback/count',{...bearer,Origin:other})).status,401)
 assert.equal((await call('/api/feedback/count',{...bearer,Authorization:'Bearer '+token.replace('custom','pages')})).status,401)
 assert.equal((await call('/api/feedback/count',{...bearer,Authorization:'Bearer '+token.replace(/\.[\w-]{43}$/i,'.'+'a'.repeat(43))})).status,401)
 assert.equal((await call('/admin/feedback',bearer)).status,401)
 assert.equal((await call('/badge/review',{Cookie:cookie})).headers.get('Location'),'/#feedback-review')
 const another=await call('/badge/connect?badge=custom&badgeState='+state,{Cookie:cookie});assert.equal(another.status,303)
 const token2=new URLSearchParams(new URL(another.headers.get('Location')).hash.slice(1)).get('badge')
 assert.notEqual(token,token2);assert.equal((await call('/api/feedback/count',bearer,'POST')).status,200)
 assert.equal((await call('/api/feedback/count',bearer)).status,401)
 const h2={Origin:origin,Authorization:'Bearer '+token2};assert.equal((await call('/api/feedback/count',h2)).status,200)
 assert.equal((await call('/logout',{Origin:base,Cookie:cookie},'POST')).status,200)
 assert.equal((await call('/api/feedback/count',h2)).status,401)
 // The token expiry is bounded by the owner cookie. A fresh login expires after 15 min.
 const fresh=await login('/login?badge=pages&badgeState='+state),token3=new URLSearchParams(new URL(fresh.headers.get('Location')).hash.slice(1)).get('badge')
 const later=Date.now()+901000;t.mock.method(Date,'now',()=>later)
 assert.equal((await call('/api/feedback/count',{Origin:other,Authorization:'Bearer '+token3})).status,401)
})
test('Browser count-only credentials use session storage and never fetch for anonymous visitors',async()=>{
 const storage=memory(),now=()=>1_800_000_000_000,endpoint=base+'/api/feedback/count',calls=[],changes=[]
 const fake=async(url,options)=>{calls.push(options);return Response.json({count:12})}
 const anon=badgeClient(endpoint,s=>changes.push(s),{storage,request:fake,now,site:origin})
 anon.start();await anon.refresh();assert.equal(calls.length,0);assert.equal(changes.at(-1).count,null)
 const returnUrl=new URL(anon.connect('#map=49.55,16.58,18,0'));assert.equal(returnUrl.pathname,'/badge/connect');assert.equal(returnUrl.searchParams.get('badge'),'custom');assert.match(returnUrl.searchParams.get('badgeState'),/^[a-f0-9]{32}$/)
 const token='custom.'+(now()+1000)+'.'+'a'.repeat(43)+'.'+'b'.repeat(43);storage.setItem('vl.ownerBadge.v1',token)
 const client=badgeClient(endpoint,s=>changes.push(s),{storage,request:fake,now,site:origin})
 await client.refresh();assert.equal(changes.at(-1).count,12);assert.equal(calls.at(-1).credentials,'omit');assert.equal(calls.at(-1).headers.Authorization,'Bearer '+token)
 await client.disconnect();assert.equal(changes.at(-1).count,null);assert.equal(storage.getItem('vl.ownerBadge.v1'),null);assert.equal(calls.at(-1).method,'POST')
 assert.equal(badgeNumber(0),'');assert.equal(badgeNumber(120),'99+');assert.equal(badgeNumber(3),'3')
})
test('Early fragment extraction strips bearer before analytics and restores matching map state only',()=>{
 const html=readFileSync(new URL('../src/index.html',import.meta.url),'utf8')
 const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert.equal(inline.length,2)
 const store=memory(),token='custom.'+(Date.now()+60000)+'.'+'a'.repeat(43)+'.'+'b'.repeat(43),hash='#badge='+token+'&badgeState='+state
 store.setItem('vl.ownerBadge.pending.v1',JSON.stringify({state,time:Date.now(),hash:'#map=49.55,16.58,18,0'}))
 let newURL,analytics=false
 vm.runInNewContext(inline[0],{sessionStorage:store,location:{hash,pathname:'/',search:''},history:{replaceState:(state,title,url)=>newURL=url},URLSearchParams,Date,JSON,Number})
 assert.equal(newURL,'/#map=49.55,16.58,18,0');assert.equal(store.getItem('vl.ownerBadge.v1'),token)
 vm.runInNewContext(inline[1],{sessionStorage:store,document:{getElementById(){analytics=true}}});assert.equal(analytics,false)
 const bad=memory();vm.runInNewContext(inline[0],{sessionStorage:bad,location:{hash,pathname:'/',search:''},history:{replaceState:(s,t,url)=>newURL=url},URLSearchParams,Date,JSON,Number});assert.equal(bad.getItem('vl.ownerBadge.v1'),null);assert.equal(newURL,'/')
})
