import test from 'node:test'
import assert from 'node:assert/strict'
import {opening} from '../src/opening.js'
import {register} from '../src/place-register.js'
const at=(name,t)=>opening(register.find(r=>r.id===name),Date.parse(t+'+01:00'))
test('Prague lunch cuts, exact boundaries, next opening, holidays and expiry',()=>{
 const a='local-akelektro'
 assert.equal(at(a,'2026-12-16T11:59').open,true)
 assert.equal(at(a,'2026-12-16T12:00').label,'Zavřeno · otevře dnes v 13:00')
 assert.equal(at(a,'2026-12-16T17:00').next,'2026-12-17')
 assert.equal(at(a,'2026-12-23T18:00').next,undefined)
 assert.equal(at(a,'2026-12-24T11:00'),null)
 assert.equal(at('local-teta','2026-12-24T11:00').open,false)
 assert.equal(at('local-teta','2026-12-26T11:00'),null)
 assert.equal(at('albert','2026-12-19T11:00'),null)
 assert.equal(at('prazska-fuel','2026-12-24T00:00').open,true)
 assert.equal(at('prazska-fuel','2027-05-01T10:00'),null)
 assert.equal(at('osm-node-4359470490','2026-12-19T09:00'),null)
})
test('every new physical location has a map point and uncertainty is explicit',()=>{
 const added=register.filter(r=>r.added)
 assert.ok(added.length>=18)
 for(const r of added)assert.ok(r.ids.length&&r.address&&r.sources.location&&r.checked)
})
