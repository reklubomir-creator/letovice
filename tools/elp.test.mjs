import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {departures} from '../src/square-stops.js'
import {elpBoards,elpByKey,officialDepartures} from '../src/elp.js'
import {prepareCity} from '../src/topology.js'
import {makeSearch} from '../src/places.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
test('ELP models are individually searchable and clickable, with inward-facing square display',()=>{
 const index=makeSearch(city,read('search'))
 assert.ok(elpByKey.has('elp-namesti')&&elpByKey.has('elp-nadrazi'))
 for(const b of elpBoards){
  assert.equal(index.lookup(b.id,b.x,b.y,16)?.id,b.key)
  assert.ok(b.source.startsWith('https://'))
 }
 assert.ok(elpBoards[0].front[1]>.8)
 assert.equal(new URL(officialDepartures).hostname,'iris.idsjmk.cz')
})
test('bus board combines stands, excludes train records, removes duplicates and keeps plan distinct',()=>{
 const day=Date.parse('2026-12-19')/86400000
 const bus=['254','a','Boskovice',0,0,0,0,[['U12736Z1',600,600,0],['U12736Z2',620,620,0]],0,0]
 const late=['273','b','Písečná',0,0,0,0,[['U12736Z9',561,561,0]],0,0]
 const train=['S2','c','Brno',0,0,0,0,[['U12736Z31',592,592,0]],0,0]
 const data={start:'2026-12-19',end:'2026-12-20',days:['1'],services:[train,bus,late]}
 const rows=departures(data,'terminal',day,540,t=>t===late?120:null)
 assert.deepEqual(rows.map(r=>[r.line,r.platform,r.delay]),[['254',102,null],['273',101,120]])
})
