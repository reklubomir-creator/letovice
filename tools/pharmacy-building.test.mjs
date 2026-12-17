import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {register} from '../src/place-register.js'
const city=JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url)))
const sq=JSON.parse(readFileSync(new URL('../data/square.json',import.meta.url)))
test('Masarykovo náměstí 206/25 pharmacy is preserved adjacent to the post office without a duplicate',()=>{
 const data=cityData(city,sq),p=register.find(r=>r.id==='osm-node-4359481490')
 const buildings=data.buildings.filter(b=>b.id===113988631)
 assert.equal(buildings.length,1)
 assert.equal(p.address,'Masarykovo náměstí 206/25')
 assert.ok(pointIn(p.xy,buildings[0].rings[0]))
 const post=data.buildings.find(b=>b.id===113989799)
 const common=buildings[0].rings[0].filter(a=>post.rings[0].some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<.001))
 assert.ok(common.length>=2)
})
