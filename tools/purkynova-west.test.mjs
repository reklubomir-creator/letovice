import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData} from '../src/geo.js'
import {purkynovaWest,purkynovaWalkPaint,purkynovaCenterPaint} from '../src/purkynova-west.js'
const json=n=>JSON.parse(read('data/'+n+'.json','utf8'))
const {lines}=cityData(json('city'),json('square'))
test('Purkyňova paving follows only the existing north-side walk within the checked section',()=>{
 const walk=lines.find(l=>l.id===purkynovaWest.walk),road=lines.find(l=>l.id===purkynovaWest.road),before=JSON.stringify(walk)
 const span=purkynovaWalkPaint(walk,road)
 assert.equal(walk.k,'footway')
 assert.ok(span.length>4)
 assert.ok(Math.abs(span[0][0]-purkynovaWest.walkStart)<.01)
 assert.ok(Math.abs(span.at(-1)[0]-purkynovaWest.end)<.01)
 for(const [x,y] of span){
  const i=road.pts.findIndex(p=>p[0]>=x)
  if(i<1)continue
  const [[a,b],[c,d]]=road.pts.slice(i-1,i+1)
  const northGap=b+(d-b)*(x-a)/(c-a)-y
  assert.ok(northGap>=(road.w+walk.w)/2-.001&&northGap<9,northGap)
 }
 assert.equal(JSON.stringify(walk),before)
 assert.deepEqual(purkynovaWalkPaint(road),[])
})
test('Purkyňova suppresses the invented centre line only in the verified west section',()=>{
 const road=lines.find(l=>l.id===purkynovaWest.road),stub=lines.find(l=>l.id===purkynovaWest.stub)
 const paint=purkynovaCenterPaint(road)
 assert.ok(paint.length>2)
 assert.ok(paint.every(([x])=>x>purkynovaWest.end))
 assert.deepEqual(paint.at(-1),road.pts.at(-1))
 assert.deepEqual(purkynovaCenterPaint(stub),[])
 assert.equal(purkynovaCenterPaint({id:42}),null)
})
