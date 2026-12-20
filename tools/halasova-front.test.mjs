import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {along,coords,pointIn} from '../src/geo.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {halasovaWalks,halasovaReviewedRoad,halasovaUnmarkedRoads} from '../src/halasova-front.js'
const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8'))
const base=read('city'),city=prepareCity(base,read('square'))
const roadIds=[338711226,452379158,147025592,147025587,113989568,113989206,360005753]
const distance=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(1,Math.max(0,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)))
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
test('Halasova block paving stays beside the street and outside houses and the bridge',()=>{
 const roads=city.lines.filter(l=>roadIds.includes(l.id))
 const buildings=city.buildings.filter(b=>b.b[0]<-320&&b.b[2]>-530&&b.b[1]<567&&b.b[3]>448)
 for(const {id} of halasovaWalks){
  const w=city.lines.find(l=>l.id===id)
  assert.ok(w.walkPavers&&!w.bridge&&w.len>200)
  for(let d=0;d<=w.len;d+=.22){
   const [x,y,dx,dy]=along(w,d)
   for(const shift of [-w.w*.48,0,w.w*.48]){
    const p=[x-dy*shift,y+dx*shift]
    assert.ok(p[0]<-328,'no paving added on the existing bridge')
    assert.ok(!roads.some(l=>l.pavement?.some(r=>pointIn(p,r[0]))||l.pts.slice(1).some((q,i)=>distance(p,l.pts[i],q)<l.w/2-.02)),id+' '+d+' traffic')
    assert.ok(!buildings.some(b=>pointIn(p,b.rings[0])),id+' '+d+' building')
   }
  }
 }
 assert.ok(halasovaWalks[0].pts.at(-1)[1]>halasovaWalks[0].pts.at(-2)[1],'south end turns along the photographed curb')
 assert.ok(halasovaWalks[1].pts.at(-1)[0]<-341,'north walk stops before the grass at U Královce')
})
test('Halasova paving does not change traffic axes or invent a link across either junction',()=>{
 for(const id of [halasovaReviewedRoad,452379158,147025587,360005753,299638906]){
  const raw=base.lines.find(l=>l[0]===id),road=city.lines.find(l=>l.id===id)
  assert.deepEqual(road.pts,coords(raw[4]))
 }
 const ids=new Set(halasovaWalks.map(w=>w.id))
 assert.ok(!transportDetails(city.lines,city.props,city.buildings,city.zones).roadJoins.some(j=>ids.has(j.l.id)||ids.has(j.other.id)))
})

test('the north paving extends to, but does not cross, Na Lavičkách',()=>{
 const walk=halasovaWalks[1]
 assert.deepEqual(walk.pts[0],[-545.05,561.60])
 assert.ok(walk.pts.some(([x,y])=>x===-525.35&&y===557.59),'paving passes the Lesná corner without a break')
 assert.deepEqual([...halasovaUnmarkedRoads],[338711226,452379158])
})
