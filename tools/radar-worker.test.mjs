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
  assert.equal(url,'https://opendata.adsb.fi/api/v3/lat/49.5467/lon/16.5743/dist/15')
  assert.deepEqual(options.headers,{Accept:'application/json'})
  if(mode==='retry')return new Response(null,{status:429,headers:{'Retry-After':'120'}})
  return Response.json({ac:[],now:(now-(mode==='stale'?120000:100))/1000})
 }
 const start=now
 try{
  let cache=new RadarCache({storage})
  const all=await Promise.all(Array.from({length:12},()=>cache.fetch()))
  assert.equal(calls,1)
  for(const r of all){assert.equal(r.status,200);assert.deepEqual((await r.json()).flights,[])}
  now+=44000;cache=new RadarCache({storage})
  assert.equal((await cache.fetch()).status,200);assert.equal(calls,1)
  now=start+45000;assert.equal((await cache.fetch()).status,200);assert.equal(calls,2)
  now=start+137000;mode='retry'
  let r=await cache.fetch();assert.equal(r.status,503);assert.equal(r.headers.get('Retry-After'),'120')
  assert.deepEqual(await r.json(),{unavailable:true,source:{name:'adsb.fi',url:'https://adsb.fi/'}})
  now+=100000;cache=new RadarCache({storage});r=await cache.fetch()
  assert.equal(calls,3);assert.equal(r.headers.get('Retry-After'),'20')
  now+=20000;mode='stale';r=await cache.fetch();assert.equal(r.status,503);assert.equal(calls,4)
  assert.equal(retryAt(new Date(now+123000).toUTCString(),now),now+123000)
  assert.equal(retryAt('not a date',now),now+45000)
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
