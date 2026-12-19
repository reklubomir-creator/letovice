import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('plain HTML advertises the same 180px PNG for compact Apple link previews and a favicon',()=>{
 const html=readFileSync('src/index.html','utf8')
 const tag=html.match(/<link rel="apple-touch-icon" href="([^"]+)" sizes="180x180">/)
 assert.ok(tag)
 const [path]=tag[1].split('?')
 const icon=readFileSync('src/'+path)
 assert.equal(icon.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 assert.equal(icon.readUInt32BE(16),180)
 assert.equal(icon.readUInt32BE(20),180)
 assert.ok(html.includes('rel="icon" href="'+tag[1]+'" type="image/png"'))
 assert.doesNotMatch(html,/property="og:image"/)
})
