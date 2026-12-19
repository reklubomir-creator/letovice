import test from 'node:test'
import assert from 'node:assert/strict'
import {bodyClass,carDimensions,carSections,emergencyLivery,trainBody,specialLoad} from '../src/vehicle-style.js'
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

test('road silhouettes keep distinct overhangs inside their original envelopes',()=>{
 const types=['compact','sedan','wagon','suv','van']
 for(const t of types){
  const {shell,cabin}=carSections(t)
  assert.equal(shell[0][0],-1)
  assert.equal(shell.at(-1)[0],1)
  for(const rows of [shell,...(cabin?[cabin]:[])]){
   assert.ok(rows.every(([u,w,a,h],i)=>u>=-1&&u<=1&&w>0&&w<=1&&a>=0&&a<h&&h<=1&&(!i||u>rows[i-1][0])))
  }
 }
 const rearOverhang=t=>carSections(t).cabin[0][0]+1
 assert.ok(rearOverhang('sedan')>rearOverhang('compact'))
 assert.ok(rearOverhang('compact')>rearOverhang('wagon'))
 assert.ok(carDimensions('suv')[2]>carDimensions('wagon')[2])
 assert.ok(carSections('van').shell.some(([u,, ,h])=>u<-.8&&h===1))
})

test('Czech emergency paint separates state police, municipal police, ambulance and fire',()=>{
 const state=emergencyLivery('police'),municipal=emergencyLivery('police',true)
 const ambulance=emergencyLivery('ambulance'),fire=emergencyLivery('fire')
 assert.equal(emergencyLivery('semi'),null)
 assert.equal(state.name,'POLICIE')
 assert.equal(municipal.name,'MĚSTSKÁ POLICIE')
 assert.notEqual(state.base,municipal.base)
 assert.notEqual(state.main,municipal.main)
 assert.ok([state,municipal,ambulance,fire].every(x=>x.base&&x.main&&x.reflective))
 assert.equal(new Set([state,municipal,ambulance,fire].map(x=>x.base)).size,4)
})
