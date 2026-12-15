import test from 'node:test'
import assert from 'node:assert/strict'
import {aircraftName,airlineName,routeInfo,routeLookup} from '../src/air-info.js'
test('Aircraft codes expand without guessing unknown models',()=>{
 assert.equal(aircraftName({model:'B77W'}),'Boeing 777-300ER')
 assert.equal(airlineName({name:'THY31K'}),'Turkish Airlines')
 assert.equal(aircraftName({model:'ZZ99'}),'ZZ99')
 assert.equal(airlineName({name:'UNKNOWN'}),'')
})
test('VRS routes require both endpoints and matching callsign',()=>{
 const raw={callsign:'TEST1',airport_codes:'AAAA-BBBB',_airports:[{icao:'AAAA',iata:'AAA',location:'A'},{icao:'BBBB',iata:'BBB',location:'B'}]}
 assert.deepEqual(routeInfo(raw,'TEST1'),{origin:'A · AAA',destination:'B · BBB',via:[]})
 assert.equal(routeInfo(raw,'OTHER'),null)
 assert.equal(routeInfo({...raw,airport_codes:'CCCC-AAAA-BBBB'},'TEST1'),null)
})
test('Route requests are cached and invalid names never fetched',async()=>{
 let count=0
 const lookup=routeLookup(async()=>{count++;return {ok:false,status:404}})
 await new Promise(resolve=>{assert.equal(lookup('TEST1',resolve).pending,true);assert.equal(lookup('TEST1',()=>{}).pending,true)})
 assert.equal(lookup('TEST1',()=>{}).value,null)
 assert.equal(lookup('../x',()=>{}).value,null)
 assert.equal(count,1)
})
