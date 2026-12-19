import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {activityTime} from '../src/day-rhythm.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {krajStep,drawKrajanek,krajIsOpen,krajLift} from '../src/ice-krajanek.js'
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

test('Krajánek stays after sunset, but closes at 18:00 Prague time',()=>{
 const hour=stamp=>activityTime(Math.floor(Date.parse(stamp)/60000)).hour
 assert.equal(krajIsOpen(hour('2026-12-19T07:59:00+01:00')),false)
 assert.equal(krajIsOpen(hour('2026-12-19T08:00:00+01:00')),true)
 assert.equal(krajIsOpen(hour('2026-12-19T17:59:00+01:00')),true)
 assert.equal(krajIsOpen(hour('2026-12-19T18:00:00+01:00')),false)
})
test('Krajánek jumps visibly and lands again on the same safe path',()=>{
 assert.equal(krajLift(krajStep(0).jump),0)
 assert.ok(krajLift(krajStep(.72*.78*.5).jump)>.75)
 assert.equal(krajLift(krajStep(.72*.99).jump),0)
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
