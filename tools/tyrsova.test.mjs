import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityData,camera,pointIn} from '../src/geo.js'
import {fieldAxes,drawTyrsova} from '../src/tyrsova.js'
const city=cityData(JSON.parse(readFileSync(new URL('../data/city.json',import.meta.url))),{})
const zone=city.zones.find(z=>z.id===47198367)
test('Tyršova goals stay north and south through full camera rotation',()=>{
 const pitch=fieldAxes(zone.rings[0])
 const ends=[pitch(0,-52.5),pitch(0,52.5)]
 assert.ok(Math.abs(ends[0][1]-442)<1&&Math.abs(ends[1][1]-545.3)<1)
 assert.ok(ends.every(q=>pointIn(q,zone.rings[0])))
 for(let i=0;i<72;i++){
  const cam=camera(()=>329,i/18),bars=[]
  drawTyrsova({cam,s:4,P:{snow:'#ffffff'},point:cam.proj,poly(){},add(y,fn){fn()},line(ps,color){
   if(color!=='#f6faf1'||ps.length!==2)return
   const [a,b]=ps.map(([x,y])=>cam.inverse(x,y+2.44*.89))
   if(Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1])-7.32)<.001)bars.push(a.map((x,k)=>(x+b[k])/2))
  }},zone)
  assert.equal(bars.length,2)
  bars.forEach(([x,y],j)=>assert.ok(Math.hypot(x-ends[j][0],y-ends[j][1])<.001))
 }
})
