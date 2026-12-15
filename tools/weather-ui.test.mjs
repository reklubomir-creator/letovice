import test from 'node:test'
import assert from 'node:assert/strict'
import {weather} from '../src/weather.js'
test('weather initializes and refreshes without the removed snow toolbar button',()=>{
 const nodes={b:{},small:{},i:{}}
 const sky={querySelector:key=>nodes[key]}
 const priorDocument=globalThis.document,priorInterval=globalThis.setInterval
 let updates=0
 try{
  globalThis.document={hidden:true,getElementById:id=>id==='sky'?sky:null,addEventListener(){}}
  globalThis.setInterval=()=>0
  const M={config:{weather:'real',snow:true},t:0,update(){updates++}}
  weather(M,{icon:()=>'',active:()=>false})
  assert.doesNotThrow(()=>M.refreshWeather())
  assert.equal(nodes.b.textContent,'Počasí')
  assert.equal(updates,1)
  M.config.snow=false
  assert.doesNotThrow(()=>M.refreshWeather())
  assert.equal(updates,2)
 }finally{
  if(priorDocument===undefined)delete globalThis.document
  else globalThis.document=priorDocument
  globalThis.setInterval=priorInterval
 }
})
