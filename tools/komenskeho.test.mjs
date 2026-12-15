import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData} from '../src/geo.js'
import {schoolPassage,passageOutline,komenskehoEntrances} from '../src/buildings.js'
const json=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const data=cityData(json('city'),json('square'))
test('school passage connects both mapped footways and opens both walls',()=>{
 const line=data.lines.find(l=>l.id===-55935891)
 assert.deepEqual(line.pts,[[587.5,289.1],[588.7,294.9]])
 const school=data.buildings.find(b=>b.id===55935891),ring=school.rings[0]
 const openings=ring.map((p,j)=>schoolPassage(school.id,p,ring[(j+1)%ring.length])).filter(Boolean)
 assert.equal(openings.length,2)
 for(const o of openings){assert.ok(o.t>0&&o.t<1);assert.equal(passageOutline(10,8,o,1).length,8)}
 assert.equal(schoolPassage(123,ring[0],ring[1]),null)
})
test('Komenského apartment entrances match actual facade segments',()=>{
 for(const [id,count] of [[849119749,1],[849119750,1],[849119752,1],[849119751,1],[1484771677,1],[1484771678,1],[1484771882,1],[1484771883,1],[282549743,3],[55936016,3],[55935883,3]]){
  const ring=data.buildings.find(b=>b.id===id).rings[0]
  const doors=ring.flatMap((p,j)=>komenskehoEntrances(id,j))
  assert.equal(doors.length,count);assert.ok(doors.every(t=>t>0&&t<1))
 }
})
