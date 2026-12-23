import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {aircraftPanel} from '../src/air.js'
test('Unconfigured aircraft radar is hidden and cannot initiate network requests',()=>{
 const html=readFileSync(new URL('../src/index.html',import.meta.url),'utf8')
 assert.match(html,/<button id="air"[^>]*hidden disabled>/)
 const old=globalThis.document
 const button={hidden:true,disabled:true,onclick:null}
 globalThis.document={getElementById:id=>{assert.equal(id,'air');return button}}
 try{
  aircraftPanel({}, {open:()=>assert.fail('Opened disabled radar')},'')
  assert.deepEqual(button,{hidden:true,disabled:true,onclick:null})
 }finally{if(old===undefined)delete globalThis.document;else globalThis.document=old}
 assert.doesNotMatch(readFileSync(new URL('../src/air.js',import.meta.url),'utf8'),/proxy\.cors\.dev/)
})

test('configured radar becomes accessible without making a request until explicitly opened',()=>{
 const old=globalThis.document
 const button={hidden:true,disabled:true,onclick:null}
 globalThis.document={getElementById:id=>{assert.equal(id,'air');return button}}
 try{
  aircraftPanel({}, {open:()=>assert.fail('Opened radar without click')})
  assert.equal(button.hidden,false);assert.equal(button.disabled,false);assert.equal(typeof button.onclick,'function')
 }finally{if(old===undefined)delete globalThis.document;else globalThis.document=old}
})
