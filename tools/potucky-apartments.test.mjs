import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData} from '../src/geo.js'
import {potuckyApartments,potuckyFrame,potuckyBase} from '../src/potucky-apartments.js'
import {special} from '../src/buildings.js'
const read=k=>JSON.parse(readFileSync(new URL('../data/'+k+'.json',import.meta.url)))
const city=cityData(read('city'), read('square'))
const b=city.buildings.find(b=>b.id===potuckyApartments.id)
const gap=(p,a,b)=>{let dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
test('Zámecká 1047/33a: four residential floors, garage level and two balcony stacks',()=>{
 assert.equal(b.l,4)
 assert.equal(special.get(b.id)[2],4)
 assert.equal(potuckyApartments.balconySpans.length,2)
 assert.equal(potuckyApartments.balconyFloors.length,3)
 assert.ok(potuckyApartments.garageBase<0)
 assert.ok(potuckyBase(b,()=>335)>337)
 assert.deepEqual(b.rings[0].flat(),read('city').buildings.find(x=>x[0]===b.id)[3][0].map(x=>x/10))
})
test('garage deck is separated from public street',()=>{
 const road=city.lines.find(l=>l.id===36932443), p=potuckyFrame(b.rings[0]);
 for(let i=0;i<=40;i++)assert.ok(road.pts.slice(1).every((q,j)=>gap(p(-.035+i*1.07/40,potuckyApartments.deckDepth),road.pts[j],q)>road.w/2))
})
