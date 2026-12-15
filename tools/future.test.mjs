import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn,bytexGroundId} from '../src/geo.js'
import {withFuture,futureProjects,futureHit,cultureIds} from '../src/future.js'
test('future mode adds only study volumes on cleared ground, preserves ELIM and original city',()=>{
 const raw=JSON.parse(readFileSync('data/city.json','utf8')),sq=JSON.parse(readFileSync('data/square.json','utf8'))
 const current=cityData(raw,sq),n=current.buildings.length,modified=withFuture(current)
 const added=modified.buildings.slice(n)
 assert.ok(added.length>=3)
 assert.equal(current.buildings.length,n)
 assert.ok(modified.buildings.some(b=>b.id===113989948))
 assert.equal(modified.lines,current.lines)
 assert.equal(modified.zones,current.zones)
 for(const b of added){assert.ok(cultureIds.has(b.id));assert.ok(current.zones.some(z=>z.id===bytexGroundId&&b.rings[0].every(p=>pointIn(p,z.rings[0]))));assert.equal(futureHit(b.id).id,'kulturni-centrum')}
})
test('future projects have distinct IDs, status and source links',()=>{
 assert.equal(new Set(futureProjects.map(p=>p.id)).size,futureProjects.length)
 for(const p of futureProjects){assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));assert.ok(p.status&&p.links.every(l=>l[1].startsWith('https://')))}
 assert.equal(futureHit(113989948),null)
})
