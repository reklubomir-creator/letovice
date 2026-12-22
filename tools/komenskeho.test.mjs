import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData} from '../src/geo.js'
import {schoolPassage,passageOutline,komenskehoEntrances} from '../src/buildings.js'
const json=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const data=cityData(json('city'),json('square'))
test('school passage connects both mapped footways and opens both walls',()=>{
 const line=data.lines.find(l=>l.id===-55935891)
 assert.deepEqual(line.pts,[[587.5,289.1],[588.7,294.9]])
 const school=data.buildings.find(b=>b.id===55935891),ring=school.rings[0]
 const openings=ring.map((p,j)=>schoolPassage(school.id,p,ring[(j+1)%ring.length])).filter(Boolean)
 assert.equal(openings.length,2)
 for(const o of openings){assert.ok(o.t>0&&o.t<1);assert.equal(passageOutline(10,8,o,1).length,8)}
 assert.equal(schoolPassage(123,ring[0],ring[1]),null)
})
test('Komenského apartment entrances match actual facade segments',()=>{
 for(const [id,count] of [[849119749,1],[849119750,1],[849119752,1],[849119751,1],[1484771677,1],[1484771678,1],[1484771882,1],[1484771883,1],[282549743,3],[55936016,3],[55935883,3]]){
  const ring=data.buildings.find(b=>b.id===id).rings[0]
  const doors=ring.flatMap((p,j)=>komenskehoEntrances(id,j))
  assert.equal(doors.length,count);assert.ok(doors.every(t=>t>0&&t<1))
 }
})

import {schoolCrossingSteps,schoolStairGeometry,schoolHiddenWalkStrokes} from '../src/school-crossing-steps.js'
test('school crossing has a real descending flight with two continuous side handrails',()=>{
 const h=(x,y)=>371+(y-309)*.07
 const result=schoolStairGeometry(h)
 assert.ok(result.upper>result.lower)
 const treads=result.faces.filter(f=>f.kind==='tread'),risers=result.faces.filter(f=>f.kind==='riser')
 assert.equal(treads.length,5);assert.equal(risers.length,5)
 for(let i=0;i<treads.length;i++){
  assert.equal(new Set(treads[i].vertices.map(p=>p[2])).size,1)
  assert.equal(new Set(risers[i].vertices.map(p=>p[2])).size,2)
  assert.ok(risers[i].vertices[2][2]>risers[i].vertices[0][2])
 }
 assert.equal(result.rails.length,2)
 assert.equal(result.cheeks.length,2)
 assert.ok(result.cheeks.every(c=>c.length===3&&c.at(-1).kind==='cap'))
 assert.ok(schoolCrossingSteps.high[1]>319.5&&schoolCrossingSteps.width>=10)
 assert.ok(result.rails.every(r=>r.every(p=>p.middle[2]>p.base[2]&&p.middle[2]<p.top[2])))
 assert.equal(result.paving.length,2)
 assert.ok(result.rails.every(r=>r.every(p=>Math.abs(p.top[2]-p.base[2]-.92)<1e-8)))
 assert.deepEqual(schoolCrossingSteps.door,data.lines.find(l=>l.id===437501985).pts.at(-1))
 assert.deepEqual(schoolCrossingSteps.sidewalk,data.lines.find(l=>l.id===708040661).pts.at(-1))
 assert.ok(data.props.some(z=>z[0]==='crossing'&&Math.hypot(z[1]-540.5,z[2]-335)<5))
})

test('school forecourt no longer paints the separately rounded diagonal pedestrian stroke',()=>{
 assert.deepEqual([...schoolHiddenWalkStrokes],[708041217])
 assert.ok(data.lines.some(l=>l.id===708041217&&l.k==='footway'))
 for(const id of [437501987,708040661,708041218,708041219])assert.ok(!schoolHiddenWalkStrokes.has(id)&&data.lines.some(l=>l.id===id))
 const source=readFileSync(new URL('../src/ground.js',import.meta.url),'utf8')
 for(const code of ['schoolHiddenWalkStrokes.has(l.id)','!schoolHiddenWalkStrokes.has(j.l.id)','!schoolHiddenWalkStrokes.has(j.other.id)'])assert.ok(source.includes(code))
})
