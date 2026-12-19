import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from '../advent-admin/worker.mjs'
import {storageRoute} from '../advent-admin/admin-store.mjs'
import {mergePublishedWindows,adventOrigin} from '../src/advent-online.js'
const image='/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDzeiiioPPP/9k='
const hintImage='/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDziiiivrz1T//Z'
const addr='Družstevní 865/8',part='Letovice',addresses=[[addr,part]]
const pub='/api/published'
const dbFor=()=>{
 const sqlite=new DatabaseSync(':memory:')
 sqlite.exec(readFileSync(new URL('../advent-admin/schema.sql',import.meta.url),'utf8'))
 return {sqlite,prepare:query=>({bind(...params){return {first:async()=>sqlite.prepare(query).get(...params),run:async()=>({meta:sqlite.prepare(query).run(...params)})}},all:async()=>({results:sqlite.prepare(query).all()})})}
}
const req=(path,body,header={})=>new Request('https://advent.example'+path,body===undefined?{headers:header}:{method:'POST',headers:{'Content-Type':'application/json',...header},body:JSON.stringify(body)})
test('Draft is private; only an explicit publish exposes it, and unpublish removes it',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close())
 const call=(path,data)=>storageRoute(req(path,data),db,path,addresses)
 const entry='/admin/entries/16'
 const input={address:addr,part,windowPhoto:image,hintPhoto:hintImage,rev:null}
 assert.deepEqual(await(await call(pub)).json(),{windows:[]})
 assert.equal((await call(entry,{...input,windowPhoto:'bad'})).status,400)
 assert.equal((await call(entry,{...input,hintPhoto:'bad'})).status,400)
 assert.equal((await call(entry,{...input,address:'mimo katalog'})).status,400)
 const partial=await (await call(entry,{...input,hintPhoto:null})).json()
 assert.equal((await call(entry+'/publish',{rev:partial.rev})).status,409)
 const saved=await call(entry,{...input,rev:partial.rev})
 assert.equal(saved.status,200)
 const {rev}=await saved.json()
 const draft=(await (await call(entry)).json()).draft
 assert.equal(draft.windowPhoto,image)
 assert.equal(draft.hintPhoto,hintImage)
 assert.equal((await call(entry,input)).status,409)
 assert.equal((await call(pub)).status,200)
 assert.deepEqual((await(await call(pub)).json()).windows,[])
 assert.equal((await call('/api/photos/16/'+rev+'/0')).status,404)
 assert.equal((await call('/api/photos/16/'+rev+'/1')).status,404)
 assert.equal((await call(entry+'/publish',{rev})).status,200)
 const live=(await(await call(pub)).json()).windows
 assert.deepEqual(live,[{day:16,address:addr,part,alt:'Adventní okénko 16',count:2,rev,paired:1}])
 const asset=await call('/api/photos/16/'+rev+'/0')
 assert.equal(asset.headers.get('Content-Type'),'image/jpeg')
 assert.deepEqual(Buffer.from(await asset.arrayBuffer()),Buffer.from(image,'base64'))
 const hint=await call('/api/photos/16/'+rev+'/1')
 assert.deepEqual(Buffer.from(await hint.arrayBuffer()),Buffer.from(hintImage,'base64'))
 assert.equal((await call('/api/photos/16/'+rev+'/2')).status,404)
 const newDraft=await call(entry,{...input,hintPhoto:image,rev})
 assert.equal(newDraft.status,200)
 assert.deepEqual((await(await call(pub)).json()).windows,live)
 assert.equal((await call(entry+'/publish',{rev})).status,409)
 assert.equal((await call(entry+'/unpublish',{rev})).status,200)
 assert.deepEqual((await(await call(pub)).json()).windows,[])
 assert.equal((await call('/api/photos/16/'+rev+'/0')).status,404)
 assert.equal((await call('/api/photos/16/'+rev+'/1')).status,404)
})
test('Worker rejects direct access to private addresses and writes without a verified session',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close())
 const env={GITHUB_CLIENT_ID:'test',GITHUB_CLIENT_SECRET:'fake',ADVENT_DB:db}
 for(const path of ['/admin/addresses','/admin/entries/16']){
  assert.equal((await worker.fetch(req(path),env)).status,401)
 }
 assert.equal((await worker.fetch(req('/admin/entries/16',{},{Origin:'https://advent.example'}),env)).status,401)
 assert.equal((await worker.fetch(req('/admin/entries/16',{},{Origin:'https://other.example'}),env)).status,403)
 assert.equal((await worker.fetch(req(pub),env)).headers.get('Access-Control-Allow-Origin'),'*')
})
test('Online entries may only use trusted image paths and existing address matches; static days survive',()=>{
 const house={name:addr,sub:part},rev='c0cb2c10-e756-490c-88a1-b8d429813cc2'
 const fixed=new Map([[7,{photo:'7.jpg'}],[16,{photo:'16.jpg'}]])
 const result=mergePublishedWindows(fixed,[{day:16,address:addr,part,alt:'Okno',count:2,paired:1,rev},{day:15,address:'Neznámá',part,alt:'Hm',count:1,rev}], [house])
 assert.equal(result.size,2)
 assert.equal(result.get(7).photo,'7.jpg')
 assert.deepEqual(result.get(16).urls,[adventOrigin+'/api/photos/16/'+rev+'/0',adventOrigin+'/api/photos/16/'+rev+'/1'])
 assert.equal(result.get(16).hintUrl,result.get(16).urls[1])
 assert.equal(result.get(16).house,house)
})

test('Previously published legacy photos stay available; old drafts can be completed with a hint image',async t=>{
 const db=dbFor();t.after(()=>db.sqlite.close())
 const rev='c0cb2c10-e756-490c-88a1-b8d429813cc2'
 for(const published of [0,1])db.sqlite.prepare('INSERT INTO advent_entries VALUES (16,?,?,?,?,?,?,?)').run(published,addr,part,'Starší nápověda',JSON.stringify([image]),1,rev)
 const call=(path,data)=>storageRoute(req(path,data),db,path,addresses)
 const [entry]=(await (await call(pub)).json()).windows
 assert.equal(entry.paired,0)
 assert.equal(entry.alt,'Starší nápověda')
 assert.equal((await call('/api/photos/16/'+rev+'/0')).status,200)
 assert.equal((await call('/api/photos/16/'+rev+'/1')).status,404)
 const {draft}=await (await call('/admin/entries/16')).json()
 assert.equal(draft.windowPhoto,image)
 assert.equal(draft.hintPhoto,null)
})
