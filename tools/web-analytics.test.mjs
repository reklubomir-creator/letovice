import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
test('Public map has one asynchronous privacy-first analytics beacon without SPA navigation tracking',()=>{
 const html=read('src/index.html','utf8')
 const tags=html.match(/<script[^>]*static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*>/g)
 assert.equal(tags?.length,1)
 assert.match(tags[0],/\basync\b/)
 const config=JSON.parse(tags[0].match(/data-cf-beacon='([^']+)'/)[1])
 assert.match(config.token,/^[a-f0-9]{32}$/)
 assert.equal(config.spa,false)
 assert.deepEqual(Object.keys(config).sort(),['spa','token'])
 assert.match(read('src/sources.html','utf8'),/Cloudflare Web Analytics/)
})
