import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {krajStep,drawKrajanek,krajDaylight} from '../src/ice-krajanek.js'
test('Krajánek stays between the facade and bus apron for a full cycle',()=>{
 const read=k=>JSON.parse(readFileSync(new URL('../data/'+k+'.json',import.meta.url)))
 const city=cityData(read('city'),read('square')),space=pedestrianClearance(city)
 const apron=city.lines.find(l=>l.id===1168439642).pavement[0][0]
 for(let i=0;i<=480;i++){
  const {p,r,jump}=krajStep(.036*i)
  assert.ok(space.safe(p,r)&&!space.inRoad(p)&&jump>=0&&jump<=1)
  for(let j=0;j<20;j++){
   const a=j*Math.PI/10
   assert.ok(!pointIn([p[0]+r*Math.cos(a),p[1]+r*Math.sin(a)],apron))
  }
 }
})

test('Krajánek follows the previous daylight schedule',()=>{
 assert.equal(krajDaylight(7,0),false)
 assert.equal(krajDaylight(8,0),true)
 assert.equal(krajDaylight(12,0),true)
 assert.equal(krajDaylight(18,.55),false)
 assert.equal(krajDaylight(20,0),false)
})

test('Krajánek has lace, green scarf and gold spool without leaking canvas styles',()=>{
 const colours=new Set()
 let depth=0,steps=0
 const c=new Proxy({save:()=>depth++,restore:()=>depth--},{
  get:(o,k)=>o[k]??((...p)=>{steps++;for(const x of p)assert.ok(Number.isFinite(x))}),
  set:(o,k,v)=>(k==='fillStyle'||k==='strokeStyle')?(colours.add(v),true):Reflect.set(o,k,v)
 })
 drawKrajanek({c,z:11,screen:(x,y)=>[x,y]},krajStep(.27))
 assert.equal(depth,0)
 assert.ok(steps>100)
 for(const col of ['#ffe2ad','#276044','#ffd66f','#ef713b'])assert.ok(colours.has(col),col)
})
