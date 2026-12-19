import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData} from '../src/geo.js'
import {busTerminal,busTerminalRoof} from '../src/bus-terminal-building.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
test('bus terminal retains its own footprint, gables and platform-side entry',()=>{
 const data=cityData(read('city'),read('square')),b=data.buildings.find(o=>o.id===busTerminal.id),r=b.rings[0]
 const [verts,faces]=busTerminalRoof(r)
 assert.ok(data.buildings.some(o=>o.id===273611448))
 assert.equal(r.length,4)
 assert.deepEqual(verts.slice(0,12),r.flatMap(([x,y])=>[x*10,y*10,0]))
 assert.deepEqual(faces.map(f=>f.length),[4,4,3,3])
 assert.ok(verts[14]>0&&verts[17]===verts[14])
 assert.ok(r[busTerminal.entry][0]>r[0][0]+6)
 assert.equal(busTerminal.signEdge,3)
 assert.equal(busTerminal.spec[2],2)
})
