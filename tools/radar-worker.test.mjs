import test from 'node:test'
import assert from 'node:assert/strict'
import relay,{RadarCache,retryAt} from '../radar-worker.mjs'
test('fixed relay cache serves fresh empty data, honors rate limiting and refuses stale positions',async()=>{
 const originalNow=Date.now,originalFetch=globalThis.fetch
 let now=Date.parse('2026-12-19T20:00:00Z'),calls=0,mode='fresh'
 const backing=new Map(),storage={get:async k=>backing.get(k),put:async(k,v)=>void backing.set(k,v)}
 Date.now=()=>now
 globalThis.fetch=async (url,options)=>{
  calls++
  assert.equal(url,'https://api.adsb.lol/v2/point/49.5467/16.5743/15')
  assert.deepEqual(options.headers,{Accept:'application/json','x-api-key':'test-only-redacted'})
  assert.equal(options.redirect,'manual')
  if(mode==='retry')return new Response(null,{status:429,headers:{'Retry-After':'300'}})
  return Response.json({ac:[],now:(now-(mode==='stale'?120000:100))/1000})
 }
 const env={ADSB_LOL_API_KEY:'test-only-redacted'}
 const start=now
 try{
  let cache=new RadarCache({storage},env)
  const all=await Promise.all(Array.from({length:12},()=>cache.fetch()))
  assert.equal(calls,1)
  for(const r of all){assert.equal(r.status,200);assert.deepEqual((await r.json()).flights,[])}
  now+=119000;cache=new RadarCache({storage},env)
  assert.equal((await cache.fetch()).status,200);assert.equal(calls,1)
  now=start+120000;assert.equal((await cache.fetch()).status,200);assert.equal(calls,2)
  now=start+287000;mode='retry'
  let r=await cache.fetch();assert.equal(r.status,503);assert.equal(r.headers.get('Retry-After'),'300')
  assert.deepEqual(await r.json(),{unavailable:true,source:{name:'adsb.lol',url:'https://www.adsb.lol/',license:'ODbL 1.0'},reason:'http-429'})
  now+=280000;cache=new RadarCache({storage},env);r=await cache.fetch()
  assert.equal(calls,3);assert.equal(r.headers.get('Retry-After'),'20')
  now+=20000;mode='stale';r=await cache.fetch();assert.equal(r.status,503);assert.equal(calls,4)
  assert.equal(retryAt(new Date(now+123000).toUTCString(),now),now+123000)
  assert.equal(retryAt('not a date',now),now+120000)
 }finally{Date.now=originalNow;globalThis.fetch=originalFetch}
})
test('relay serves a fixed read-only query and exposes retry only to allowed origins',async()=>{
 const allowed='https://letovice.lubarek.cz'
 const env={RADAR:{idFromName:s=>{assert.equal(s,'letovice');return s},get:()=>({fetch:async url=>{
  assert.equal(url,'https://radar.internal/api/obloha')
  return Response.json({unavailable:true},{status:503,headers:{'Retry-After':'5'}})
 }})}}
 const req=(path,origin=allowed,method='GET')=>new Request('https://radar.example'+path,{method,headers:{Origin:origin}})
 let r=await relay.fetch(req('/api/obloha'),env)
 assert.equal(r.status,503);assert.equal(r.headers.get('Retry-After'),'5')
 assert.equal(r.headers.get('Access-Control-Allow-Origin'),allowed)
 assert.equal(r.headers.get('Access-Control-Expose-Headers'),'Retry-After')
 r=await relay.fetch(req('/api/obloha','https://invalid.example'),env)
 assert.equal(r.status,403);assert.equal(r.headers.get('Access-Control-Allow-Origin'),null)
 assert.equal((await relay.fetch(req('/?lat=private'),env)).status,404)
 assert.equal((await relay.fetch(req('/api/obloha?lat=private'),env)).status,404)
 assert.equal((await relay.fetch(req('/api/obloha',allowed,'POST'),env)).status,405)
})

test('missing secret never calls upstream; unauthorized response does not leak or hammer the key',async()=>{
 const originalFetch=globalThis.fetch, originalNow=Date.now
 let calls=0,now=Date.parse('2026-12-23T00:00:00Z')
 const store=new Map(),storage={get:async k=>store.get(k),put:async(k,v)=>void store.set(k,v)}
 Date.now=()=>now
 globalThis.fetch=async()=>{calls++;return new Response('private failure',{status:401})}
 try{
  let cache=new RadarCache({storage},{})
  let r=await cache.fetch();assert.equal(r.status,503);assert.equal(calls,0)
  assert.equal(r.headers.get('Retry-After'),'3600')
  now+=3600000
  cache=new RadarCache({storage},{ADSB_LOL_API_KEY:'private-test'})
  r=await cache.fetch();assert.equal(r.status,503);assert.equal(calls,1)
  assert.doesNotMatch(await r.text(),/private-test|private failure/)
  now+=120000;cache=new RadarCache({storage},{ADSB_LOL_API_KEY:'private-test'})
  r=await cache.fetch();assert.equal(calls,1)
  assert.equal(r.headers.get('Retry-After'),'3480')
 }finally{Date.now=originalNow;globalThis.fetch=originalFetch}
})
