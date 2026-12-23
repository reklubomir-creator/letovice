import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {reviewFlatRoofs} from '../src/trebetin-review.js'
import {cemeteryGarage as g,cemeteryGarageSpec,paintCemeteryGarage,cemeteryContainer as container,cemeteryContainerPoint,drawCemeteryContainer} from '../src/cemetery-garage.js'
const raw=JSON.parse(fs.readFileSync('data/city.json')),square=JSON.parse(fs.readFileSync('data/square.json')),city=cityData(raw,square)
test('Pod Kostelem cemetery service garage has one storey and flat roof; existing footprint and neighbours retained',()=>{
 const b=city.buildings.find(o=>o.id===g.id)
 assert.ok(b)
 assert.deepEqual(special.get(g.id),cemeteryGarageSpec)
 assert.deepEqual(cemeteryGarageSpec,[g.wall,g.roof,1,g.eaves,'garage'])
 assert.ok(g.eaves<3.5&&reviewFlatRoofs.has(g.id))
 assert.ok(!reviewFlatRoofs.has(481031998))
 const edge=b.rings[0],p=edge[g.doorEdge],q=edge[(g.doorEdge+1)%edge.length],len=Math.hypot(p[0]-q[0],p[1]-q[1]);assert.ok(len>24&&len<26)
 for(const x of [...g.doors,g.window])assert.ok(x>1.3&&x<len-1.3)
 assert.ok(g.doors.every((x,i)=>!i||x-g.doors[i-1]>2.5))
})
test('Only the observed garage frontage receives door and window detail',()=>{
 const boxes=[];const a={s:2,P:{shadow:'#111111'},c:{save(){},clip(){},restore(){}},path(){},box(...x){boxes.push(x)}}
 const b={id:g.id};let f={j:3,outline:[]}
 assert.equal(paintCemeteryGarage(a,b,f,{L:50,h:5.2,shade:.1}),true)
 assert.ok(boxes.length>12)
 boxes.length=0;f={...f,j:1};assert.equal(paintCemeteryGarage(a,b,f,{L:50,h:5.2,shade:.1}),true);assert.equal(boxes.length,2)
 assert.equal(paintCemeteryGarage(a,{id:481031998},f,{L:50,h:5.2,shade:.1}),false)
})


test('Cemetery container lies east of garage, with a single open skip and metal screen',()=>{
 const garage=city.buildings.find(o=>o.id===g.id),[x,y]=container.p
 assert.ok(x>Math.max(...garage.rings[0].map(p=>p[0])))
 assert.ok(y< -247 && y> -255)
 assert.ok(container.length>container.width&&container.height>container.screenHeight)
 for(const u of [-container.length/2,container.length/2]) assert.ok(cemeteryContainerPoint(u,0).every(Number.isFinite))
 const faces=[]; const a={s:3,t:0,P:{shadow:'#111111'},cam:{height:()=>329},point:(x,y,z=0)=>[x,y-z],visible:()=>true,poly:(p,c)=>faces.push([p,c]),line(){},add:(d,f)=>f(),paint:(k,f)=>f()}
 drawCemeteryContainer(a);assert.equal(faces.length,14);assert.ok(faces.every(([p])=>p.every(q=>q.every(Number.isFinite))))
})
