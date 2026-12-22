import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {previewLocation} from '../src/map-preview.js'
test('static preview accepts only city map coordinates and the era',()=>{
 assert.deepEqual(previewLocation('?lat=49.546759&lon=16.573949&era=future'),{lat:49.546759,lon:16.573949,future:true})
 for(const bad of ['','?lat=NaN&lon=16.58','?lat=50&lon=16.58','?lat=49.54&lon=80'])assert.equal(previewLocation(bad),null)
})
test('admin expandable map excerpt has one lazy cross-origin frame, not an analytics page',()=>{
 const form=fs.readFileSync('advent-admin/ui/form.js','utf8'),html=fs.readFileSync('src/map-preview.html','utf8'),worker=fs.readFileSync('advent-admin/worker.mjs','utf8')
 assert.match(form,/details.*feedback-preview/)
 assert.match(form,/if\(!excerpt.open\)\{holder.replaceChildren\(\);return\}/)
 assert.match(form,/frame.src='https:\/\/letovice\.lubarek\.cz\/map-preview\.html\?'/)
 assert.match(form,/Otevřít celou mapu/)
 assert.match(worker,/frame-src https:\/\/letovice\.lubarek\.cz/)
 assert.doesNotMatch(html,/cloudflareinsights|app\.js/)
})
