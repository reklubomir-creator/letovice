import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity} from '../src/topology.js'
import {trebetinChapel,trebetinChapelRoof} from '../src/trebetin-chapel.js'
import {byId} from '../src/places.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
test('Třebětín chapel uses the existing footprint and the confirmed southwest portal',()=>{
 const c=prepareCity(read('city'),read('square')),b=c.buildings.find(b=>b.id===trebetinChapel.id)
 assert.equal(b.k,'chapel')
 assert.equal(b.rings[0].length,4)
 assert.deepEqual(b.rings[0][trebetinChapel.door],[1096.5,-1279.8])
 const [v,f]=trebetinChapelRoof(b.rings[0])
 assert.ok(f.length>20&&f.slice(-4).every(face=>face.length===3&&v[face[2]*3+2]===40))
 assert.ok(v.every(Number.isFinite))
 assert.deepEqual(byId['kaple-trebetin'].ids,[trebetinChapel.id])
})
