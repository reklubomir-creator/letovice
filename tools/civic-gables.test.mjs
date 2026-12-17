import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {camera,coords,pointIn,UP} from '../src/geo.js'
import {artsAnnexRing,civicFrontEdge,civicGableFrame} from '../src/buildings.js'
const city=JSON.parse(readFileSync('data/city.json','utf8'))
test('Civic gables remain anchored to their real frontage through a full rotation',()=>{
 for(const [id,edge] of [[113989407,1],[113988539,8]]){
  const ring=coords(city.buildings.find(b=>b[0]===id)[3][0])
  assert.equal(civicFrontEdge(id),edge)
  const p=ring[edge],q=ring[(edge+1)%ring.length],mid=p.map((v,i)=>(v+q[i])/2)
  assert.ok(mid[1]<ring.reduce((sum,v)=>sum+v[1],0)/ring.length)
  let visible=0,hidden=0
  for(let i=0;i<360;i++){
   const cam=camera(()=>329,i/90),s=3,H=9.3
   const project=v=>cam.proj(...v).map(x=>x*s)
   const faces=ring.map((p,j)=>{
    const q=ring[(j+1)%ring.length]
    return {j,A:project(q),B:project(p),len:Math.hypot(p[0]-q[0],p[1]-q[1])}
   }).filter(f=>f.B[0]-f.A[0]>=.16)
   const frame=civicGableFrame({id,H,faces},s)
   if(!frame){hidden++;continue}
   visible++
   const target=project(mid)
   assert.ok(Math.abs(frame.x-target[0])<1e-8)
   assert.ok(Math.abs(frame.y-(target[1]-H*s*UP))<1e-8)
   assert.ok(frame.dx>0&&frame.dx<=1.000001)
   if(id===113988539){
    for(const offset of [.125,.875]){
     const end=civicGableFrame({id,H,faces},s,offset)
     const expected=project(q.map((v,k)=>v+(p[k]-v)*offset))
     assert.ok(Math.abs(end.x-expected[0])<1e-8)
     assert.ok(Math.abs(end.y-(expected[1]-H*s*UP))<1e-8)
    }
   }
  }
  assert.ok(visible>150&&hidden>150)
 }
})

test('Arts school annex joins the courtyard sides and leaves the outer yard open',()=>{
 const ring=coords(city.buildings.find(b=>b[0]===113988539)[3][0])
 const annex=artsAnnexRing(ring)
 assert.deepEqual(annex.slice(0,2),[ring[3],ring[2]])
 const midpoint=(p,q)=>p.map((v,k)=>(v+q[k])/2)
 const outer=midpoint(annex[2],annex[3])
 const inner=midpoint(annex[0],annex[1])
 const center=midpoint(inner,outer)
 assert.ok(pointIn(center,annex))
 assert.ok(!pointIn(center,ring))
 const yard=midpoint(ring[1],ring[4])
 assert.ok(!pointIn(yard,annex))
 assert.ok(!pointIn(yard,ring))
 const signedArea=r=>r.reduce((sum,[x,y],i)=>{
  const [u,v]=r[(i+1)%r.length]
  return sum+x*v-y*u
 },0)
 assert.equal(Math.sign(signedArea(annex)),Math.sign(signedArea(ring)))
})
