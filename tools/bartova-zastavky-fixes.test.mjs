import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {zastavkyBridges,zastavkyRoadLevel,bridgePoint} from '../src/zastavky-bridges.js'
import {freitagMain,freitagLow} from '../src/bartova-kostel-review.js'
const read=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')),c=prepareCity(read('city'),read('square'))
test('Bártova and chestnut each have one zebra with a curb connection',()=>{
 const z=transportDetails(c.lines,c.props,c.buildings,c.zones).zebras
 for(const [x,y] of [[593.58,38.69],[693.14,105.3]]){
  const n=z.filter(a=>Math.hypot(a.x-x,a.y-y)<12)
  assert.equal(n.length,1);assert.ok(Math.hypot(n[0].x-x,n[0].y-y)<.2)
 }
 assert.deepEqual(c.lines.find(l=>l.id===437501996).pts[0],[693.14,105.3])
 assert.equal(freitagMain.length,4);assert.equal(freitagLow.length,6)
})
test('U Zastávky both road bridges have their original endpoints and separate lower pedestrian path',()=>{
 for(const g of zastavkyBridges){
  const l=c.lines.find(q=>q.id===g.id);assert.equal(l.bridge,1);assert.equal(l.level.layer,1)
  assert.deepEqual([l.pts[0].join(","),l.pts.at(-1).join(",")].sort(),[g.p.join(","),g.q.join(",")].sort())
  const height=(x,y)=>Math.hypot(x-g.p[0],y-g.p[1])<2?100:105
  assert.ok(Number.isFinite(zastavkyRoadLevel(height,...bridgePoint(g,.5),g.id)))
 }
 assert.equal(c.lines.find(l=>l.id===1168442912).level.layer,0)
})
