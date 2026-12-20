import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {purkynovaWest,purkynovaWalkPaint,purkynovaCenterPaint,purkynovaEastWalk} from '../src/purkynova-west.js'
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
test('Purkyňova suppresses the invented centre line without changing the route',()=>{
 const road=lines.find(l=>l.id===purkynovaWest.road),stub=lines.find(l=>l.id===purkynovaWest.stub)
 assert.deepEqual(purkynovaCenterPaint(road),[])
 assert.deepEqual(purkynovaCenterPaint(stub),[])
 assert.equal(purkynovaCenterPaint({id:42}),null)
})


test('East paving clears both junction approaches and never creates a new route',()=>{
 const road=lines.find(l=>l.id===purkynovaWest.road),branch=lines.find(l=>l.id===47198369)
 const walk1=lines.find(l=>l.id===purkynovaWest.walk)
 const distance=(p,a,b)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
  return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
 }
 const pts=purkynovaEastWalk.pts
 assert.ok(pts[0][0]>walk1.pts.at(-1)[0])
 assert.ok(pts.every(p=>p[0]<road.pts.at(-1)[0]))
 for(const line of [road,branch])for(const p of pts)
  assert.ok(Math.min(...line.pts.slice(1).map((b,i)=>distance(p,line.pts[i],b)))>line.w/2+.21,p.join(','))
 const raw=cityData(json('city'),json('square'))
 assert.ok(!raw.lines.some(l=>l.pts.length===pts.length&&l.pts.every(([x,y],i)=>x===pts[i][0]&&y===pts[i][1])))
 assert.ok(pts.every(p=>!raw.buildings.some(b=>pointIn(p,b.rings[0]))))
})
