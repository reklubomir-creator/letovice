import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pointIn} from '../src/geo.js'
import {prepareCity} from '../src/topology.js'
import {druzstevni2,druzstevni2Frame,drawDruzstevni2} from '../src/druzstevni-2.js'
import {palette} from '../src/palette.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
const b=city.buildings.find(b=>b.id===druzstevni2.id)
test('Družstevní 904/2 uses the existing footprint and its eastern entrance, not panel block 865',()=>{
 const rows=read('search').addresses
 const get=no=>rows.find(r=>r[0]==='Družstevní'&&r[1]===no).slice(3).map(n=>n/10)
 const [sw,nw,ne,se]=b.rings[0],{at,edge}=druzstevni2Frame(b.rings[0])
 assert.ok(pointIn(get('904/2'),b.rings[0]))
 for(const no of ['865/4','865/6','865/8'])assert.ok(!pointIn(get(no),b.rings[0]))
 assert.deepEqual(edge[druzstevni2.eastEdge],[se,ne])
 const [x,y]=at(1,druzstevni2.doorFromSouth)
 assert.ok(x>sw[0]&&y<(se[1]+ne[1])/2)
 assert.equal(druzstevni2.levels,2)
 assert.ok(druzstevni2.ridgeRise<druzstevni2.parapetRise)
})
test('custom winter house renders and keeps address-building pick geometry',()=>{
 const P=palette(0),faces=[],painted=[],hits=[]
 drawDruzstevni2({point:(x,y,z)=>[x,y-z],s:3,t:0,P,hits,c:{save(){},restore(){},fillText(){}},
  poly:(pts,col)=>painted.push([pts,col]),line:()=>{},add:(_,fn)=>fn(),paint:(_,fn)=>fn(),
  zbuf:{face:(id,pts)=>{faces.push([id,pts]);return 1}},},b,345)
 assert.ok(faces.length>=10&&faces.every(([id,pts])=>id===druzstevni2.id&&pts.every(p=>p.every(Number.isFinite))))
 assert.ok(painted.some(([,col])=>col===P.snow))
})
