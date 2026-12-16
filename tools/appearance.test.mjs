import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {normalizeAppearance,resolveTheme,applyAppearance,watchAppearance} from '../src/appearance.js'
test('Appearance defaults to right-handed and follows device theme',()=>{
 assert.deepEqual(normalizeAppearance(),{hand:'right',theme:'system'})
 assert.deepEqual(normalizeAppearance({hand:'broken',theme:'unknown'}),{hand:'right',theme:'system'})
 assert.equal(resolveTheme('system',true),'dark')
 assert.equal(resolveTheme('system',false),'light')
 assert.equal(resolveTheme('dark',false),'dark')
 assert.equal(resolveTheme('light',true),'light')
})
test('Switching device appearance does not alter city time or chosen control side',()=>{
 const root={dataset:{}},meta={},config={hand:'left',theme:'system',time:'noc'}
 assert.equal(applyAppearance(root,config,false,meta),'light')
 assert.deepEqual(root.dataset,{hand:'left',theme:'light'})
 assert.equal(meta.content,'#f3f7fc')
 applyAppearance(root,config,true,meta)
 assert.deepEqual(root.dataset,{hand:'left',theme:'dark'})
 assert.equal(config.time,'noc')
 let listener
 watchAppearance({addEventListener(event,cb){assert.equal(event,'change');listener=cb}},()=>applyAppearance(root,config,false,meta))
 listener();assert.equal(root.dataset.theme,'light')
})
test('Location icon belongs to movable toolbar; compass is removed',()=>{
 const html=readFileSync('src/index.html','utf8')
 const toolbar=html.slice(html.indexOf('<aside id="tools">'),html.indexOf('</aside>'))
 assert.match(toolbar,/id="myLocation"/)
 assert.doesNotMatch(html,/id="compass"/)
 assert.doesNotMatch(toolbar,/<span>Poloha<\/span>/)
 const map=readFileSync('src/map.js','utf8')
 assert.doesNotMatch(map,/#compass/)
 const app=readFileSync('src/app.js','utf8')
 assert.match(app,/choice\('hand','Ovládání mapy'/)
 assert.match(app,/choice\('theme','Vzhled aplikace'/)
})
