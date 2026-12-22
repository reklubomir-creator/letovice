import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import worker from '../advent-admin/worker.mjs'
import {feedbackPublic,feedbackAdmin,validateFeedback} from '../advent-admin/feedback-store.mjs'
import {feedbackPoint} from '../src/map-feedback.js'
const base='https://advent.example',origin='https://letovice.lubarek.cz'
const payload={lat:49.546759,lon:16.573949,era:'now',source:'center',message:'Chybí zde chodník.',website:''}
const dbFor=()=>{
 const sqlite=new DatabaseSync(':memory:')
 const prepare=query=>{
  const stmt=(...args)=>({run:async()=>({meta:sqlite.prepare(query).run(...args)}),first:async()=>sqlite.prepare(query).get(...args),all:async()=>({results:sqlite.prepare(query).all(...args)})})
  return {...stmt(),bind:stmt}
 }
 return {sqlite,prepare,batch:async stmts=>Promise.all(stmts.map(s=>s.run()))}
}
const req=(path,body,headers={},method=body===undefined?'GET':'POST')=>new Request(base+path,{method,headers:{'Content-Type':'application/json',...headers},...(body===undefined?{}:{body:JSON.stringify(body)})})
const post=(db,body=payload,headers={Origin:origin})=>feedbackPublic(req('/api/feedback',body,headers),db)
test('Feedback point is map coordinate only; submission validates and normalizes strictly',()=>{
 assert.deepEqual(feedbackPoint([payload.lon,payload.lat],true,'selected'),{lat:49.54676,lon:16.57395,era:'future',source:'selected'})
 assert.ok(validateFeedback(payload))
 for(const body of [{...payload,lat:50},{...payload,lon:Infinity},{...payload,source:'gps'},{...payload,website:'spam'},{...payload,email:'x@y.cz'},{...payload,message:'short'},{...payload,message:'x'.repeat(701)}])assert.equal(validateFeedback(body),null)
})
test('Public write has exact CORS, bounded inputs, no list and duplicate protection',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close())
 assert.equal((await post(db,payload,{})).status,403)
 assert.equal((await post(db,payload,{Origin:origin+'.evil.com'})).status,403)
 const pre=await feedbackPublic(req('/api/feedback',undefined,{Origin:origin},'OPTIONS'),db)
 assert.equal(pre.status,204);assert.equal(pre.headers.get('Access-Control-Allow-Origin'),origin)
 assert.equal((await post(db,{...payload,message:'x'.repeat(4200)})).status,400)
 const saved=await post(db);assert.equal(saved.status,201);assert.deepEqual(await saved.json(),{ok:true})
 assert.equal(saved.headers.get('Cache-Control'),'no-store')
 assert.equal((await post(db)).status,200)
 assert.equal(db.sqlite.prepare('SELECT count(*) n FROM map_feedback').get().n,1)
 assert.equal((await feedbackPublic(req('/api/feedback',undefined,{Origin:origin}),db)).status,405)
 for(let i=0;i<59;i++)assert.equal((await post(db,{...payload,message:'Testovací podnět '+i})).status,201)
 assert.equal((await post(db,{...payload,message:'Přes limit.'})).status,429)
 assert.equal(db.sqlite.prepare('SELECT count(*) n FROM map_feedback').get().n,60)
 assert.deepEqual(db.sqlite.prepare('PRAGMA table_info(map_feedback)').all().map(row=>row.name),['id','created','lat','lon','era','source','message','fingerprint','resolved'])
})
test('Private admin gate rejects anonymous and foreign origin; owner can list and resolve',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close());await post(db)
 const env={GITHUB_CLIENT_ID:'test',GITHUB_CLIENT_SECRET:'secret',ADVENT_DB:db}
 assert.equal((await worker.fetch(req('/admin/feedback'),env)).status,401)
 const [item]=(await (await feedbackAdmin(req('/admin/feedback'),db,'/admin/feedback')).json()).items
 const path='/admin/feedback/'+item.id
 assert.equal((await worker.fetch(req(path,{resolved:true},{Origin:origin}),env)).status,403)
 assert.equal((await worker.fetch(req(path,{resolved:true},{Origin:base}),env)).status,401)
 t.mock.method(globalThis,'fetch',async(url)=>url==='https://github.com/login/oauth/access_token'?Response.json({access_token:'token',scope:''}):Response.json({id:340604736}))
 const start=await worker.fetch(req('/login'),env),flow=start.headers.get('Set-Cookie').split(';')[0],state=new URL(start.headers.get('Location')).searchParams.get('state')
 const complete=await worker.fetch(req('/callback?code=test&state='+state,undefined,{Cookie:flow}),env)
 const cookie=complete.headers.getSetCookie().find(s=>s.startsWith('__Host-advent=')).split(';')[0]
 const list=await worker.fetch(req('/admin/feedback',undefined,{Cookie:cookie}),env)
 assert.equal(list.status,200);assert.equal((await list.json()).items[0].message,payload.message);assert.equal(list.headers.get('Access-Control-Allow-Origin'),null)
 assert.equal((await worker.fetch(req(path,{resolved:true},{Cookie:cookie,Origin:base}),env)).status,200)
 assert.equal((await (await worker.fetch(req('/admin/feedback',undefined,{Cookie:cookie}),env)).json()).items.length,0)
 assert.equal((await (await worker.fetch(req('/admin/feedback?resolved=1',undefined,{Cookie:cookie}),env)).json()).items.length,1)
 assert.equal((await worker.fetch(req(path,{delete:true},{Cookie:cookie,Origin:base}),env)).status,200)
 assert.equal(db.sqlite.prepare('SELECT count(*) n FROM map_feedback').get().n,0)
})
