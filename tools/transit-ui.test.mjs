import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {findLiveRun} from '../src/traffic.js'
test('click resolves the current frame of the exact trip and service day',()=>{
 const trip=[], other=[]
 const reference={trip,serviceDay:42,xy:[1,2]}
 const current={trip,serviceDay:42,xy:[4,8]}
 assert.equal(findLiveRun([{trip:other,serviceDay:42,xy:[0,0]},{trip,serviceDay:41,xy:[0,0]},current],reference),current)
 assert.equal(findLiveRun([{trip,serviceDay:42}],reference),null)
 assert.equal(findLiveRun([{trip,serviceDay:42,xy:[NaN,2]}],reference),null)
 assert.equal(findLiveRun([],reference),null)
})
test('toolbar exposes transit, not duplicate weather controls',()=>{
 const html=readFileSync('src/index.html','utf8')
 assert.match(html,/id="transit"[^>]+aria-expanded="false"/)
 assert.doesNotMatch(html,/id="(?:light|snow)"/)
 const app=readFileSync('src/app.js','utf8')
 assert.match(app,/\['snow','Srážky'\]/)
 assert.match(app,/Denní doba · /)
})

test('future projects have a separate, initially hidden toolbar toggle',()=>{
 const html=readFileSync('src/index.html','utf8')
 assert.match(html,/id="futureToggle"[^>]*>2026<\/button>\s*<button id="projectsToggle"[^>]*\bhidden>Projekty<\/button>/)
 const app=readFileSync('src/app.js','utf8')
 assert.match(app,/projectsToggle\.hidden=!config\.future/)
 assert.match(app,/projectsToggle\.onclick=/)
})
