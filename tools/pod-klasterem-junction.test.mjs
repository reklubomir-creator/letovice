import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,terrain,pointIn} from '../src/geo.js'
import {klasterStairsId,hillsideStairFaces,klasterBendId,klasterBendRing,klasterBendInner,klasterBendMark} from '../src/pod-klasterem-junction.js'
const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const city=j('city'),m=cityData(city,j('square'))
const bin=n=>{const b=fs.readFileSync('data/'+n+'.bin');return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}
const h=terrain(bin('relief'),bin('valley'))
test('The mapped staircase has horizontal treads and vertical risers without new links',()=>{
 const l=m.lines.find(l=>l.id===klasterStairsId),row=city.lines.find(l=>l[0]===klasterStairsId)
 assert.equal(l.k,'steps')
 assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 const faces=hillsideStairFaces(l,h)
 assert.ok(faces.length>60)
 for(const face of faces){
  assert.ok(face.vertices.flat().every(Number.isFinite))
  if(face.kind==='tread')assert.ok(face.vertices.every(p=>p[2]===face.vertices[0][2]))
  else {assert.equal(face.vertices[0][0],face.vertices[3][0]);assert.equal(face.vertices[0][1],face.vertices[3][1]);assert.ok(Math.abs(face.vertices[0][2]-face.vertices[3][2])<=.181)}
 }
})
test('Komenského and Zámecká curve is a single continuous display surface with no new driving link',()=>{
 const z=m.zones.find(z=>z.id===klasterBendId)
 assert.deepEqual(z.rings[0],klasterBendRing);assert.equal(z.noAutoParking,true)
 assert.ok(!m.lines.some(l=>l.id===klasterBendId))
 assert.ok(klasterBendInner.length>18&&klasterBendMark.length>18)
 assert.ok(klasterBendMark.every(p=>pointIn(p,klasterBendRing)))
 for(const id of [27138362,282549728,282549732,282549770]){
  const l=m.lines.find(l=>l.id===id),r=city.lines.find(l=>l[0]===id)
  assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
})
