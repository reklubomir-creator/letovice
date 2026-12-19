import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,geo,distancePath} from '../src/geo.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {splitSurveyedWater} from '../src/water-cover.js'

const load=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const city=load('city'),sq=load('square')
test('ZABAGED hides only the surveyed section of the two historical OSM streams',()=>{
 const raw=cityData(city,sq),mapped=prepareCity(city,sq)
 for(const [id,low,high,x,y] of [[1282706904,12,20,16.53256,49.60144],[81926043,310,370,16.56891,49.56113]]){
  const before=raw.lines.find(l=>l.id===id),parts=splitSurveyedWater(before),buried=parts.find(l=>l.buried)
  assert.equal(parts.length,3)
  assert.ok(buried.len>=low&&buried.len<=high,buried.len)
  assert.deepEqual(parts[0].pts[0],before.pts[0])
  assert.deepEqual(parts[2].pts.at(-1),before.pts.at(-1))
  assert.ok(Math.abs(parts.reduce((n,l)=>n+l.len,0)-before.len)<.001)
  assert.ok(mapped.lines.find(l=>l.id===id).buried)
  const [a,b]=geo([x,y])
  assert.ok(a>=buried.b[0]&&a<=buried.b[2]&&b>=buried.b[1]&&b<=buried.b[3])
  assert.equal(mapped.lines.filter(l=>l.id===id).length,1)
 }
 assert.deepEqual(mapped.tracks,raw.tracks)
 assert.deepEqual(mapped.lines.filter(l=>l.k==='rail').map(l=>l.pts),raw.lines.filter(l=>l.k==='rail').map(l=>l.pts))
})
test('unrelated, stale, and already buried waterways are not split',()=>{
 const line={id:99,k:'stream',...distancePath([[0,0],[20,0]])}
 assert.deepEqual(splitSurveyedWater(line),[line])
 const stale={...line,id:81926043}
 assert.deepEqual(splitSurveyedWater(stale),[stale])
 const cover={...line,id:1282706904,buried:true}
 assert.deepEqual(splitSurveyedWater(cover),[cover])
 const open={...line,id:456,...distancePath([[20,0],[30,0]])}
 assert.equal(transportDetails([cover,open]).waterJoins.length,0)
})
