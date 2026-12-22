import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
test('support shortcut is unique, beside zoom and GPS, and retains existing voluntary panel',()=>{
 const html=fs.readFileSync('src/index.html','utf8'),code=fs.readFileSync('src/app.js','utf8')
 assert.equal((html.match(/id="support"/g)||[]).length,1)
 assert.match(html,/id="zoomIn"[\s\S]*?id="zoomOut"[\s\S]*?id="myLocation"[\s\S]*?id="support"[^>]+data-icon="heart"/)
 assert.match(code,/QR platba na účet 7756470135\/6363/)
 assert.match(code,/Příspěvek je zcela dobrovolný/)
})
