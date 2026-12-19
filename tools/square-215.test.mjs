import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {square215,square215Awning,drawSquare215Awning} from '../src/square-215.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {special} from '../src/buildings.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {along,intersects,pointIn} from '../src/geo.js'

const data=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
const b=m.buildings.find(o=>o.id===square215.id),ring=b.rings[0],area=[57,-14,98,27]
const roofs=square215Awning(ring),roof=roofs[0],plans=roofs.map(r=>r.cloth.map(([x,y])=>[x,y])),[plan]=plans
test('215/9 awning projects outward above a clear frontage without blocking the door',()=>{
 const safe=pedestrianClearance(m),[A,B,C,D]=roof.cloth
 assert.ok(Math.abs(Math.hypot(C[0]-B[0],C[1]-B[1])-2.525)<.01)
 assert.ok(A[2]>D[2]&&Math.min(...roof.valance.map(p=>p[2]))>=2.60)
 assert.equal(roofs.length,2)
 assert.ok(plans.flat().every(p=>!pointIn(p,ring)&&!safe.inRoad(p)))
 assert.ok(square215.spans.every(([,end])=>end<.693),'keep blue shop sign unobstructed')
 for(const {cloth:[A,B,C,D]} of roofs)for(let t=.08;t<1;t+=.1)for(let d=.3;d<1;d+=.15){
  const u=A.map((a,i)=>a+(B[i]-a)*t),v=D.map((a,i)=>a+(C[i]-a)*t)
  const p=u.slice(0,2).map((a,i)=>a+(v[i]-a)*d)
  assert.ok(safe.safe(p,.42)&&!safe.inRoad(p))
 }
 const [p,q]=ring
 const shopDoor=q.map((v,i)=>v+(p[i]-v)*.20)
 shopDoor[1]-=.60
 assert.ok(pointIn(shopDoor,plan)&&safe.safe(shopDoor,.42))
 for(let i=0;i<ring.length;i++)assert.equal(squareFrontSegments(b.id,i,82,22,4).length,0)

})
test('215/9 leaves road space, parking, signs and poles outside the façade and canopy',()=>{
 const blocked=p=>pointIn(p,ring)||plans.some(plan=>pointIn(p,plan))
 for(const line of m.lines.filter(o=>intersects(o.b,area)&&['secondary','service','footway','primary','cycleway','residential'].includes(o.k)))for(let d=0;d<=line.len;d+=.25){
  const [x,y,a,b]=along(line,d)
  for(const off of [-line.w/2,0,line.w/2])assert.ok(!blocked([x-b*off,y+a*off]),'path '+line.id)
 }
 for(const v of parkedVehicles(m).filter(({x,y})=>x>50&&x<104&&y>-25&&y<40))assert.ok(parkingFootprint(v.x,v.y,v.angle).every(p=>!blocked(p)))
 const inArea=p=>p&&p[0]>=area[0]&&p[0]<=area[2]&&p[1]>=area[1]&&p[1]<=area[3]
 const fixtures=[...m.props,...transportDetails(m.lines,m.props,m.buildings,m.zones).lamps].filter(o=>inArea(o.p))
 assert.ok(fixtures.length>0&&fixtures.every(o=>!blocked(o.p)))
})
test('two four-face awning sections participate in depth testing from every direction',()=>{
 for(let angle=0;angle<4;angle+=.5){
  const theta=angle*Math.PI/2,C=Math.cos(theta),S=Math.sin(theta),surfaces=[]
  let sealed=false,drawn=0
  const scene={s:4,t:0,P:{snow:'#ffffff',shadow:'#13263b'},point:(x,y,z)=>[x*C+y*S,(y*C-x*S)*.58-z*.89],
   zbuf:{face(id,vertices){assert.ok(!sealed&&id===square215.id&&vertices.every(p=>p.every(Number.isFinite)));return surfaces.push(vertices)}},
   paint(key,draw){assert.ok(sealed&&key>0);draw()},poly(){drawn++}}
  const draw=drawSquare215Awning(scene,{...b,base:329})
  assert.equal(surfaces.length,8);assert.equal(drawn,0)
  sealed=true;draw();assert.equal(drawn,12)
 }
})

test('original trafika facade and roof profile stay unchanged when adding the awning',()=>{
 assert.deepEqual(special.get(square215.id),['#edcfb2','#8c4537',1,4.35,'mas9'])
})
