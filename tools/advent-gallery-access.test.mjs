import test from 'node:test'
import assert from 'node:assert/strict'
import {galleryRoute} from '../advent-admin/gallery-store.mjs'
import {mergeGallery} from '../src/advent-gallery.js'
const origin='https://letovice.lubarek.cz',worker='https://letovice-advent.rek-lubomir.workers.dev',secret='test-only-hmac-key'
const before=Date.parse('2026-12-24T11:59:59+01:00'),after=before+1000
const rows=[{day:1,address:'Tyršova 1',part:'Letovice',place:'',hasPhoto:1,hasHint:0},{day:24,address:'Masarykovo náměstí',part:'Letovice',place:'namesti',hasPhoto:0,hasHint:1}]
const db={prepare:sql=>({all:async()=>({results:rows}),bind:()=>({first:async()=>({image:btoa('fake')})})})}
const req=(path,body)=>new Request(worker+path,{method:body===undefined?'GET':'POST',headers:{Origin:origin,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})})
test('real Czech noon is server gated; before release wrong or absent password never reveals addresses or photo',async()=>{
 assert.equal((await galleryRoute(req('/api/gallery'),db,secret,before)).status,403)
 assert.equal((await galleryRoute(req('/api/gallery',{password:'1111'}),db,secret,before)).status,403)
 assert.equal((await galleryRoute(req('/api/gallery/photo/1/window'),db,secret,before)).status,403)
 const r=await galleryRoute(req('/api/gallery',{password:'2026'}),db,secret,before),data=await r.json()
 assert.equal(r.status,200);assert.equal(r.headers.get('Cache-Control'),'no-store')
 assert.equal(data.windows.length,2);assert.ok(data.ticket)
 assert.equal((await galleryRoute(req('/api/gallery/photo/1/window?ticket='+data.ticket),db,secret,before)).status,200)
 assert.equal((await galleryRoute(req('/api/gallery/photo/1/window?ticket='+data.ticket+'x'),db,secret,before)).status,403)
 const live=await (await galleryRoute(req('/api/gallery'),db,secret,after)).json()
 assert.equal(live.ticket,null);assert.equal(live.windows.length,2)
 assert.equal((await galleryRoute(req('/api/gallery/photo/1/window'),db,secret,after)).status,200)
})
test('day 24 uses the town square and no invented photograph',()=>{
 const house={name:'Tyršova 1',sub:'Letovice'},square={name:'Masarykovo náměstí',sub:'Letovice'}
 const result=mergeGallery(new Map(),{windows:rows},[house],square)
 assert.equal(result.get(1).house,house)
 assert.ok(result.get(1).photoUrl.endsWith('/1/window'))
 assert.equal(result.get(24).house,square)
 assert.equal(result.get(24).photoUrl,null)
 assert.ok(result.get(24).hintUrl.endsWith('/24/hint'))
})
test('bulk import never accepts unauthenticated writes',async()=>{
 assert.equal((await galleryRoute(req('/api/gallery/import',{day:1}),db,secret,before)).status,403)
})
