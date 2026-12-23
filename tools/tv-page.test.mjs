import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {televisionMode,tvModeURL,tvTitle} from '../src/tv-remote.js'
import {makeTvPage} from './tv-page.mjs'
test('separate static TV document has a unique native and Open Graph title',()=>{
 const html=read('src/index.html','utf8'),tv=makeTvPage(html)
 assert.match(html,/<title>Vánoční Letovice<\/title>/)
 assert.match(html,/<meta property="og:title" content="Vánoční Letovice">/)
 assert.match(tv,/<title>Vánoční Letovice – TV režim<\/title>/)
 assert.match(tv,/<meta property="og:title" content="Vánoční Letovice – TV režim">/)
 assert.match(tv,/<meta name="map-tv-mode" content="1">/)
 assert.match(tv,/<meta property="og:description" content="[^"]*Smart TV/)
 assert.equal(html.split('<body>')[1],tv.split('<body>')[1])
 assert.match(read('tools/build.mjs','utf8'),/writeFileSync\('dist\/tv.html',makeTvPage/)
})
test('TV documents enable mode without needing a TV user-agent, with explicit disable still winning',()=>{
 assert.ok(televisionMode('desktop','',true))
 assert.ok(!televisionMode('Samsung SmartTV','?tv=0',true))
 assert.equal(tvTitle(true),'Vánoční Letovice – TV režim')
 assert.equal(tvTitle(false),'Vánoční Letovice')
})
test('TV toggle navigates the displayed URL without losing search values, shared map coordinates or repository prefix',()=>{
 const old='https://reklubomir-creator.github.io/letovice/?foo=bar&tv=1#map=49.5,16.5,9,0'
 const on=tvModeURL(old,true);assert.equal(on.pathname,'/letovice/tv.html')
 assert.equal(on.searchParams.get('foo'),'bar');assert.equal(on.searchParams.has('tv'),false)
 assert.equal(on.hash,'#map=49.5,16.5,9,0')
 const off=tvModeURL(on.href,false);assert.equal(off.pathname,'/letovice/')
 assert.equal(off.searchParams.get('tv'),'0');assert.equal(off.hash,on.hash)
 assert.equal(tvModeURL('https://letovice.lubarek.cz/',true).href,'https://letovice.lubarek.cz/tv.html')
})
test('TV icon is a real accessible button next to fullscreen, and toggles existing panel',()=>{
 const html=read('src/index.html','utf8'),app=read('src/app.js','utf8')
 assert.match(html,/data-icon="tv" id="tvToggle"[^>]*aria-pressed="false"[^>]*>\s*<\/button>\s*<button data-icon="full"/)
 assert.match(app,/tvToggle.onclick=\(\)=>\{const active=!tv;setTvMode\(active,true\)/)
 assert.match(app,/tv\.destroy\(\);tv=null/)
 assert.match(app,/navigator.share\(\{title:tvTitle\(!!tv\),url\}\)/)
})
