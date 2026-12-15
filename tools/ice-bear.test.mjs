import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {bearStep} from '../src/ice-bear.js'
test('Ice cream bear stays between the facade and bus apron for a full cycle',()=>{
 const read=k=>JSON.parse(readFileSync(new URL('../data/'+k+'.json',import.meta.url)))
 const city=cityData(read('city'),read('square')),space=pedestrianClearance(city)
 const apron=city.lines.find(l=>l.id===1168439642).pavement[0][0]
 for(let i=0;i<=480;i++){
  const {p,r,jump}=bearStep(.036*i)
  assert.ok(space.safe(p,r)&&!space.inRoad(p)&&jump>=0&&jump<=1)
  for(let j=0;j<20;j++){
   const a=j*Math.PI/10
   assert.ok(!pointIn([p[0]+r*Math.cos(a),p[1]+r*Math.sin(a)],apron))
  }
 }
})
