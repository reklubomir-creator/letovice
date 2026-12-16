import test from 'node:test'
import assert from 'node:assert/strict'
import {ceramicChimney,chimneyGeometry,storkSeason} from '../src/ceramic-chimney.js'
import {wgs,camera} from '../src/geo.js'
test('ceramic chimney uses documented coordinates and finite geometry at every bearing',()=>{
 const [lon,lat]=wgs(ceramicChimney.position)
 assert.ok(Math.abs(lon-16.5722431)<1e-8)
 assert.ok(Math.abs(lat-49.5482989)<1e-8)
 const faces=chimneyGeometry()
 assert.ok(faces.length>60)
 for(let q=0;q<4;q+=.5)for(const f of faces)for(const p of f.points)assert.ok(camera(()=>329,q).proj(...p).every(Number.isFinite))
})
test('storks only appear during simulated nesting season',()=>{
 assert.equal(storkSeason('2026-12-16'),false)
 assert.equal(storkSeason('2027-07-01'),true)
 assert.equal(storkSeason('2027-09-01'),false)
})
