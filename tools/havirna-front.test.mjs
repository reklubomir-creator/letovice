import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {havirnaFront,havirnaStreetFaces,havirnaTowerGeometry,havirnaDormers} from '../src/havirna-front.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=j('city'),city=cityData(raw,j('square'))
const b=city.buildings.find(o=>o.id===havirnaFront.id),ring=b.rings[0]
test('Havírna only decorates verified Havírenská and forecourt faces; plan unchanged',()=>{
 assert.deepEqual(ring.flat(),raw.buildings.find(o=>o[0]===b.id)[3][0].map(v=>v/10))
 assert.deepEqual([...havirnaStreetFaces],[6,7,8,9,10,11,12])
 assert.equal(special.get(b.id)[2],1)
 assert.equal(special.get(b.id)[4],'havirna-front')
 for(const id of [503949227,503949229]){
  assert.deepEqual(city.lines.find(l=>l.id===id).pts.flat(),raw.lines.find(l=>l[0]===id)[4].map(v=>v/10))
 }
})
test('Havírna roof lantern and both rows of dormers are inside its existing outline',()=>{
 const tower=havirnaTowerGeometry(ring),dormers=havirnaDormers(ring)
 assert.ok(tower)
 for(const p of [...tower.foot,...tower.eave,tower.tip])assert.ok(pointIn(p,ring),String(p))
 assert.equal(dormers.length,6)
 for(const d of dormers)for(const p of [...d.quad,...d.ridge])assert.ok(pointIn(p,ring),String(p))
 assert.ok(havirnaFront.spire>havirnaFront.height)
})
