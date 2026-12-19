import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {along,coords,pointIn} from '../src/geo.js'
import {prepareCity} from '../src/topology.js'
import {nadrazniWalkIds} from '../src/nadrazni-middle.js'
import {nadrazniSidewalk} from '../src/nadrazni-front.js'
import {stationFront} from '../src/station-building.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
const base=read('city'),city=prepareCity(base,read('square'))
test('reviewed east sidewalk joins both ends and fits between paved Nádražní and the actual buildings',()=>{
 const rows=nadrazniWalkIds.map(id=>city.lines.find(l=>l.id===id))
 const east=city.lines.find(l=>l.id===1132297003),old=coords(base.lines.find(l=>l[0]===east.id)[4])
 assert.deepEqual(rows[0].pts[0],nadrazniSidewalk.pts[0])
 assert.deepEqual(east.pts.at(-1),old.at(-1))
 for(const [i,l] of rows.entries())assert.deepEqual(l.pts.at(-1),(rows[i+1]||east).pts[0])
 assert.ok(rows.map(w=>w.len).reduce((a,b)=>a+b)>780)
 const paves=city.lines.filter(l=>l.k==='tertiary'&&l.name==='Nádražní').flatMap(l=>l.pavement?.map(r=>r[0])||[])
 const bs=city.buildings.filter(b=>b.b[0]<-119&&b.b[2]>-220&&b.b[1]<-275&&b.b[3]>-1057)
 for(const l of rows)for(let d=0;d<l.len;d+=.22){
  const [x,y,dx,dy]=along(l,d)
  for(const off of [-l.w*.47,0,l.w*.47]){
   const X=x-dy*off,Y=y+dx*off
   assert.ok(!paves.some(p=>pointIn([X,Y],p)),'carriageway '+l.id+' '+y)
   assert.ok(!bs.some(b=>X>=b.b[0]&&X<=b.b[2]&&Y>=b.b[1]&&Y<=b.b[3]&&pointIn([X,Y],b.rings[0])),'building '+l.id+' '+y)
  }
 }
})
test('new station frontage is only on the east edge, above both existing entrances',()=>{
 const b=city.buildings.find(o=>o.id===stationFront.id),ring=b.rings[0]
 const p=ring[stationFront.edge],q=ring[(stationFront.edge+1)%ring.length]
 assert.ok(p[0]>ring[2][0]+10&&q[0]>ring[1][0]+10)
 assert.ok(stationFront.doors.every(f=>f>stationFront.canopy.from&&f<stationFront.canopy.to))
 assert.ok(stationFront.canopy.depth<1.10)
})
