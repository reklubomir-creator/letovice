import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {streetPatchSections} from '../src/trebetin-review.js'
import {kochReview,kochWidths,kochChurch,kochGraveCenters,kochCemeteryWall} from '../src/kochov-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),raw=read('city'),c=cityData(raw,read('square'))
test('Kochov five sections retain original public road geometry and safe private access',()=>{
 assert.equal(kochReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)).map(s=>s.name)).size,210)
 for(const id of new Set(kochReview.flatMap(s=>s.roadIds))){
  assert.deepEqual(c.lines.filter(l=>l.id===id).map(l=>l.pts.flat()),raw.lines.filter(l=>l[0]===id).map(l=>l[4].map(v=>v/10)))
 }
 for(const [id,w] of kochWidths)assert.equal(c.lines.find(l=>l.id===id).w,w)
 for(const s of kochReview)for(const z of s.surfaces)assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
})
test('Kochov cemetery is anchored to its surveyed outline and no graves overlap the church',()=>{
 const z=c.zones.find(q=>q.id===260971430),b=c.buildings.find(o=>o.id===kochChurch.id)
 assert.equal(special.get(b.id)[4],'church')
 assert.ok(pointIn(kochChurch.p,b.rings[0]))
 for(const [x,y] of kochGraveCenters){
  const r=[[x-.65,y-1.20],[x+.65,y-1.20],[x+.65,y+1.20],[x-.65,y+1.20]]
  for(const p of r){assert.ok(pointIn(p,z.rings[0]));assert.ok(!pointIn(p,b.rings[0]))}
 }
 assert.deepEqual(kochCemeteryWall[0],kochCemeteryWall.at(-1))
})
