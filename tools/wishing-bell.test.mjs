import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {camera,wgs,geo,pointIn} from '../src/geo.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {byId} from '../src/places.js'
import {wishingBell,bellPoint,drawWishingBell} from '../src/wishing-bell.js'
const data=name=>JSON.parse(read('data/'+name+'.json','utf8'))

test('wishing bell stands on square in place of the western snowman, outside road and event footprints',()=>{
 const m=prepareCity(data('city'),data('square'))
 m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const c=pedestrianClearance(m),[x,y]=wishingBell.p,[X,Y]=m.square.xmasTree
 assert.ok(pointIn(wishingBell.p,m.square.square))
 assert.deepEqual([x,y],[-39,4])
 assert.ok(Math.hypot(X-x,Y-y)>12)
 for(const p of wishingBell.posts){const pt=bellPoint(...p);assert.equal(c.inRoad(pt),false);assert.equal(c.safe(pt,.05),false)}
 for(const p of [bellPoint(-1.6,0),bellPoint(0,1.6)])assert.ok(c.safe(p,.42))
 assert.ok(c.safe(bellPoint(0,-1.30),.5))
 assert.deepEqual([byId['zvonicka-prani'].x,byId['zvonicka-prani'].y],wishingBell.p)
 assert.ok(geo(wgs(wishingBell.p)).every((v,i)=>Math.abs(v-wishingBell.p[i])<1e-6))
})
test('wishing bell base and four supports form exact squares on the map',()=>{
 const dist=([ax,ay],[bx,by])=>Math.hypot(ax-bx,ay-by)
 for(const shape of [wishingBell.footprint,wishingBell.posts]){
  const points=shape.map(p=>bellPoint(...p)),edge=dist(points[0],points[1])
  for(let i=0;i<4;i++)assert.ok(Math.abs(dist(points[i],points[(i+1)%4])-edge)<1e-10)
  assert.ok(Math.abs(dist(points[0],points[2])-Math.SQRT2*edge)<1e-10)
  assert.ok(Math.abs(dist(points[1],points[3])-Math.SQRT2*edge)<1e-10)
 }
})
test('roof and card stay pickable at four rotations without making the gap under the arch visually solid',()=>{
 for(const q of [.36,1.9,3.55,5.2]){
  const shapes=[],cam=camera(()=>329,q),s=11
  const p={s,t:0,cam,P:{snow:'#f3f6fa',shadow:'#28303c',shade:'#5f656d'},c:{save(){},restore(){},transform(){},fillText(){}},
   point:(x,y,z)=>{const [u,v]=cam.proj(x,y,z);return [u*s,v*s]},visible:()=>true,line(){},ellipse(){},shadow(){},
   add:(y,fn)=>fn(),hits:[],poly:(a)=>shapes.push(a)}
  drawWishingBell(p)
  assert.ok(p.surfacePicks[0].faces.length>=6)
  assert.ok(p.hits.every(h=>h[0]===wishingBell.id))
  assert.ok(shapes.length>18 && p.staticDepthFaces.length>15)
  assert.ok(p.staticDepthFaces.every(poly=>poly.every(x=>x.every(Number.isFinite))))
 }
})
