import test from 'node:test'
import assert from 'node:assert/strict'
import {bodyClass,carDimensions,trainBody,specialLoad} from '../src/vehicle-style.js'
test('car profiles fit simulation bounds and train body does not imply a serial number',()=>{
 const types=new Set(Array.from({length:24},(_,i)=>bodyClass(i)))
 assert.equal(types.size,5)
 for(const t of types){const [l,w,h]=carDimensions(t);assert.ok(l<=2.13&&w<=.99&&h<2.3)}
 assert.equal(trainBody({},true),'generic')
 assert.notEqual(trainBody({line:'R19'},true),trainBody({line:'S2'},true))
})
test('utility bodies emit finite geometry through unloading',()=>{
 for(const kind of ['refuse','hook','container'])for(const f of [0,.5,1]){
  const coords=[],save=(...args)=>coords.push(...args.flat(3).filter(a=>typeof a==='number'))
  assert.ok(specialLoad(kind,{block:save,shape:save,face:save,line3:save,W:1.21,L:4.05,H:3.3},f))
  assert.ok(coords.length>30&&coords.every(Number.isFinite))
 }
})
