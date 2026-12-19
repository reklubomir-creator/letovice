import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {adventPublic,adventAccess,calendar,windows} from '../src/advent.js'
import {cityData,pointIn} from '../src/geo.js'
import {makeSearch} from '../src/places.js'

test('Okénka se veřejně odemykají přesně v poledne českého času na Štědrý den',()=>{
 const before=new Date('2026-12-24T10:59:59.999Z'),after=new Date('2026-12-24T11:00:00Z')
 assert.equal(adventPublic(new Date('2026-12-24T00:00:00+01:00')),false)
 assert.equal(adventPublic(before),false)
 assert.equal(adventAccess('2025',before),false)
 assert.equal(adventAccess('2026',before),true)
 assert.equal(adventPublic(after),true)
 assert.equal(adventAccess('',after),true)
 assert.equal(adventPublic(new Date('2026-12-24T12:00:00Z')),true)
})
test('Import dne 16 odpovídá jedinému adresnímu bodu uvnitř správného domu',()=>{
 const json=name=>JSON.parse(readFileSync('data/'+name+'.json','utf8'))
 const city=cityData(json('city'),json('square')),search=makeSearch(city,json('search'))
 const days=calendar(windows,search.addrs)
 assert.ok(days.has(16))
 const {house,photo,hint}=days.get(16)
 assert.equal(house.name,'Družstevní 865/8')
 assert.equal(house.sub,'Letovice')
 assert.deepEqual([house.x,house.y],[766.3,165.5])
 const building=city.buildings.find(b=>b.id===282549742)
 assert.ok(pointIn([house.x,house.y],building.rings[0]))
 for(const filename of [photo,hint]){
  const data=readFileSync('src/okna/'+filename)
  assert.equal(data.readUInt16BE(0),0xffd8)
  assert.ok(!data.includes(Buffer.from('Exif\0\0')))
 }
 assert.throws(()=>calendar([{...windows[0],hint:'../x.jpg'}],search.addrs))
 assert.throws(()=>calendar(windows,[...search.addrs,house]))
})
