import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import {kochReview} from '../src/kochov-review.js'
import {novChReview} from '../src/novici-chlum-review.js'
import {jasReview} from '../src/jasinov-review.js'
import {zabReview} from '../src/zabludov-review.js'
import {lhoKneReview} from '../src/lhota-knezevisko-review.js'
import {mezReview} from '../src/meziricko-review.js'
import {borSlatReview} from '../src/borova-slatinka-review.js'
import {kroupVysluniReview} from '../src/kroupka-vysluni-review.js'
import {zastChalZahrReview} from '../src/zastavky-chaloupky-zahrady-review.js'
import {bartKostelReview} from '../src/bartova-kostel-review.js'
import {martHajReview} from '../src/martinu-hajku-review.js'
import {klevetovReview} from '../src/klevetov-review.js'
import {zbonekReview} from '../src/zbonek-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {brnBrahmReview,brnBrahmPaves,brnHipIds,brnBrahmHipRoof} from '../src/brnenska-brahmsova-review.js'
import {streetPatchSections,reviewFlatRoofs} from '../src/trebetin-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json'))
const raw=read('city'),city=cityData(raw,read('square'))
test('Brněnská and Brahmsova: five new reviews preserve existing road geometry and crossings',()=>{
 assert.equal(brnBrahmReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)).map(s=>s.name)).size,145)
 for(const id of new Set(brnBrahmReview.flatMap(s=>s.roadIds))){
  const l=city.lines.find(l=>l.id===id),r=raw.lines.find(r=>r[0]===id)
  assert.ok(l&&r,String(id))
  assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
 assert.ok(city.lines.some(l=>l.id===1287049698))
})
test('Brahmsova blocks use street-verified storeys; driveways never become invented parking',()=>{
 for(const id of [113989996,113989863,113989361,113990236])assert.equal(special.get(id)[2],3)
 assert.ok(reviewFlatRoofs.has(113990236))
 for(const s of brnBrahmReview)for(const z of s.surfaces){
  assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.notEqual(z.k,'parking')
  assert.equal(brnBrahmPaves.has(z.id),z.k==='paved'&&z.joinRoads?.length>0&&z.id!==-173502&&!z.asphalt)
 }
 assert.equal(brnBrahmReview[1].walks.length,0)
 assert.equal(brnBrahmReview[2].walks.length,0)
 assert.equal(brnBrahmReview[4].walks.length,0)
})

test('Three hipped roofs preserve mapped eaves and have nonzero ridges',()=>{
 for(const id of brnHipIds){
  const b=city.buildings.find(o=>o.id===id),[xyz,faces]=brnBrahmHipRoof(b)
  assert.equal(faces.length,b.rings[0].length)
  assert.deepEqual(xyz.slice(0,b.rings[0].length*3),b.rings[0].flatMap(([x,y])=>[x*10,y*10,0]))
  assert.ok(xyz.slice(b.rings[0].length*3).filter((_,i)=>i%3===2).every(h=>h===43))
 }
})
