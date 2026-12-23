import test from 'node:test'
import assert from 'node:assert/strict'
import {remoteKey,televisionMode,tvNeighbor,tvCommand} from '../src/tv-remote.js'
test('Smart TV user agents and explicit link enable special controls; phones and normal desktop stay unchanged',()=>{
 assert.ok(televisionMode('Mozilla/5.0 (SMART-TV; Linux; Tizen 9.0) AppleWebKit/537.36 SamsungBrowser/6.0'))
 assert.ok(televisionMode('Mozilla/5.0 (Web0S; Linux/SmartTV)'))
 assert.ok(televisionMode('ordinary desktop','?tv=1'))
 assert.ok(!televisionMode('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)'))
 assert.ok(!televisionMode('SamsungBrowser/27.0 Android'))
 assert.ok(!televisionMode('Tizen','?tv=0'))
})
test('modern arrow names and Samsung numeric fallbacks normalize without capturing back, volume, or text',()=>{
 for(const [code,key] of [[37,'ArrowLeft'],[38,'ArrowUp'],[39,'ArrowRight'],[40,'ArrowDown'],[13,'Enter']]){
  assert.equal(remoteKey({keyCode:code}),key)
  assert.equal(remoteKey({key:'Unidentified',keyCode:code}),key)
  assert.equal(remoteKey({key}),key)
 }
 assert.equal(remoteKey({key:'Left'}),'ArrowLeft')
 assert.equal(remoteKey({key:'Back',keyCode:10009}),'Back')
 assert.equal(remoteKey({key:'Return'}),'Return')
 assert.equal(remoteKey({key:'a',keyCode:37}),'a')
 assert.equal(remoteKey({key:'Unidentified',keyCode:447}),'')
})
test('directional selection among visible buttons reaches pan, zoom, map, rotation and home',()=>{
 assert.equal(tvNeighbor('map','ArrowUp'),'up')
 assert.equal(tvNeighbor('map','ArrowLeft'),'left')
 assert.equal(tvNeighbor('map','ArrowRight'),'right')
 assert.equal(tvNeighbor('map','ArrowDown'),'down')
 assert.equal(tvNeighbor('down','ArrowDown'),'home')
 assert.equal(tvNeighbor('up','ArrowRight'),'in')
 assert.equal(tvNeighbor('in','ArrowUp'),null)
})
test('on-screen pointer/OK activates actual map camera movement, zoom, rotation and home',()=>{
 const calls=[],M={w:1280,q:0,onBeforeMove:()=>calls.push('before'),move:(...p)=>calls.push(p),zoom:z=>calls.push(z),turn:a=>calls.push(a),onMove:()=>calls.push('move')}
 const home=()=>calls.push('home'),focus=()=>calls.push('focus')
 assert.ok(tvCommand(M,'right',home,focus))
 assert.deepEqual(calls.splice(0),['before',[128,0]])
 tvCommand(M,'up',home,focus);assert.deepEqual(calls.splice(0),['before',[0,-128]])
 tvCommand(M,'in',home,focus);assert.deepEqual(calls.splice(0),['before',1.4,'move'])
 tvCommand(M,'turn-right',home,focus);assert.deepEqual(calls.splice(0),['before',-1/6,'move'])
 tvCommand(M,'home',home,focus);assert.deepEqual(calls.splice(0),['home','focus'])
 tvCommand(M,'map',home,focus);assert.deepEqual(calls.splice(0),['focus'])
 assert.equal(tvCommand(M,'back',home,focus),false)
})
