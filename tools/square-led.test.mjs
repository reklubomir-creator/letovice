import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {camera,pointIn} from '../src/geo.js'
import {prepareCity} from '../src/topology.js'
import {marketCones,marketSnowmen} from '../src/pedestrian-space.js'
import {isConeGrassPlot} from '../src/square-renewal.js'
import {drawWishingBell,wishingBell} from '../src/wishing-bell.js'
import {nativity} from '../src/winter.js'
import {coolLed} from '../src/cool-holiday-led.js'
test('the cone cluster is on the one grass island, separated from the bell and public lanes',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json','utf8')),m=prepareCity(d('city'),d('square'))
 const bed=m.square.beds.find(isConeGrassPlot)
 assert.ok(bed)
 assert.equal(marketCones.length,9)
 assert.ok(marketCones.every(p=>pointIn(p,bed)))
 assert.deepEqual(wishingBell.p,[-39,4]);assert.ok(marketSnowmen.every(p=>Math.hypot(p[0]-wishingBell.p[0],p[1]-wishingBell.p[1])>2))
})
test('cold-white light is bright at night, with no daytime halo',()=>{
 const glows=[],leds=[],a={s:9,t:0,glow:(...p)=>glows.push(p),ellipse:(...p)=>leds.push(p)}
 coolLed(a,0,0);assert.equal(glows.length,0);assert.equal(leds[0][4],'#a6b0bd')
 a.t=1;coolLed(a,0,0)
 assert.equal(glows[0][3],'#438fff');assert.equal(leds[1][4],'#c6e8ff')
})
test('both decorations have cold LEDs from every rotation',()=>{
 for(const q of [0,.5,1,1.5,2,2.5,3,3.5]){
  const cam=camera(()=>329,q),s=12,glows=[]
  const a={s,t:1,cam,P:{snow:'#f3f6fa',shadow:'#28303c',shade:'#5f656d'},c:{save(){},restore(){},transform(){},fillText(){}},point:(...p)=>cam.proj(...p).map(v=>v*s),visible:()=>true,line(){},ellipse(){},shadow(){},glow:(...p)=>glows.push(p),add:(y,f)=>f(),hits:[],poly(){}}
  drawWishingBell(a)
  assert.ok(glows.length>20&&glows.every(g=>g[3]==='#438fff'))
  const n=glows.length
  nativity(a,0,0)
  assert.ok(glows.length>n+90)
 }
})
