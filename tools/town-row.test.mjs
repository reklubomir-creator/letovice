import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {townRow,townRowWalk} from '../src/town-row-layout.js'
import {drawTownRowFront,townHallFlag} from '../src/town-row-front.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {policeFleetLayout} from '../src/police-fleet.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {makeSearch} from '../src/places.js'
import {along,intersects,pointIn,UP} from '../src/geo.js'

const data=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square')),A=[-61,6,40,44]
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
const row=m.buildings.filter(b=>townRow.has(b.id)),safe=pedestrianClearance(m),blocked=p=>row.some(b=>pointIn(p,b.rings[0]))

test('the five verified main fronts match the addresses; Christmas lights do not wrap side or rear walls',()=>{
 const hit=data('search').addresses
 for(const b of row){
  const cfg=townRow.get(b.id),raw=hit.find(([s,n])=>s==='Masarykovo náměstí'&&cfg.number===n)
  assert.ok(raw&&pointIn(raw.slice(3).map(n=>n/10),b.rings[0]))
  for(let j=0;j<b.rings[0].length;j++)assert.equal(!!squareFrontSegments(b.id,j,125,40,4).length,j===cfg.front)
 }
 assert.equal(row.length,5)
})
test('new shop and civic entrances and the continuous walkway remain off the road and outside solid footprints',()=>{
 const e=buildingEntrances(row,A,.42),line=m.lines.find(l=>l.id===townRowWalk.id)
 assert.equal(e.length,8)
 const units=[-line.w/2,0,line.w/2],poles=m.transport.lamps.map(({p})=>p).filter(p=>p&&p[0]>=A[0]&&p[0]<=A[2]&&p[1]>=A[1]&&p[1]<=A[3])
 for(const {p} of e)assert.ok(safe.safe(p,.42)&&!safe.inRoad(p)&&!blocked(p))
 for(let i=0;i<line.len;i+=.21){
  const [x,y,a,b]=along(line,i),p=[x,y]
  assert.ok(safe.safe(p,.42)&&!safe.inRoad(p),'walk '+p)
  for(const u of units){const pt=[x-b*u,y+a*u];assert.ok(!blocked(pt)&&!safe.inRoad(pt))}
 }
 for(const p of poles)assert.ok(!blocked(p))
 for(const l of m.lines.filter(o=>intersects(o.b,A)&&['residential','service','tertiary','secondary'].includes(o.k))) for(let d=0;d<l.len;d+=.3){
  const [x,y,a,b]=along(l,d)
  for(const off of [-l.w/2,0,l.w/2])assert.ok(!blocked([x-b*off,y+a*off]),'lane '+l.id)
 }
})
test('public plaza remains unparked, existing illustrative police bays leave the sidewalk and frontage free',()=>{
 const cars=parkedVehicles(m),line=m.lines.find(l=>l.id===townRowWalk.id)
 const civic=(x,y)=>x>-57&&x<40&&y>5&&y<28
 assert.ok(!cars.some(v=>civic(v.x,v.y)))
 const state=policeFleetLayout(m,cars,safe).fleet.filter(v=>v.kind==='state').map(v=>v.bay)
 assert.deepEqual(state.map(v=>[v.x,v.y]),[[-5.3,17.8],[6.8,19.4]])
 for(const v of state)for(const p of parkingFootprint(v.x,v.y,v.angle)){
  assert.ok(!blocked(p))
  for(let d=0;d<line.len;d+=.2){const [x,y]=along(line,d);assert.ok(Math.hypot(p[0]-x,p[1]-y)>line.w/2)}
 }
 const adjacent=cars.filter(v=>v.lot===-1065111)
 assert.equal(adjacent.length,2)
})
test('main front paintings render five distinct layouts without inventing shop labels on backs',()=>{
 const draw=[]
 const scene={s:4,box(){},poly(){},line(){},spark(){},glow(){},ellipse(){},P:{shadow:'#111e32'},c:{fillText(label){draw.push(label)}}}
 for(const [id,m] of townRow){
  assert.ok(drawTownRowFront(scene,{id},{j:m.front},{L:112,h:34,shade:.1}))
  assert.equal(drawTownRowFront(scene,{id},{j:(m.front+4)%8+10},{L:112,h:34,shade:.1}),false)
 }
 for(const label of ['Kavárna K+K','OBUV','POLICIE','ČESKÁ','spořitelna','MĚSTSKÝ ÚŘAD'])assert.ok(draw.includes(label))
 assert.ok(!draw.includes('MÓDNÍ DOPLŇKY'))
})

test('Česká spořitelna and the police are separate places behind distinct doors in 212/17',()=>{
 const search=makeSearch(m,data('search')),bank=search.search('Česká spořitelna')[0],police=search.search('Policie ČR')[0]
 assert.equal(bank.id,'ceska-sporitelna-letovice');assert.equal(police.id,'policie-cr')
 assert.ok(bank.x>police.x)
 const menu=search.lookup(113990012,bank.x,bank.y,12)
 assert.deepEqual(new Set(menu.related.map(p=>p.id)),new Set([bank.id,police.id]))
})

test('the town hall draws complete Czech flags only on its public front',()=>{
 const dist=([x,y],[X,Y])=>Math.hypot(X-x,(Y-y)/UP),eq=(a,b)=>assert.ok(Math.abs(a-b)<1e-10)
 for(const side of [-1,1]){
  const [white,red,blue]=townHallFlag(6,7,side)
  const [a,b,c,d]=white,[e,f,g,h]=red
  assert.deepEqual([d,c],[e,f]);assert.deepEqual([blue[0],blue[2]],[a,h])
  eq(dist(a,h)/dist(a,b),2/3)
  eq(dist(a,d),dist(d,h));eq(dist(d,blue[1]),dist(d,c)/2)
  eq(dist(b,c)+dist(f,g),dist(a,h))
  eq(dist(a,g),dist(b,h))
 }
 const polygons=[],s=4,scene={s,box(){},line(){},spark(){},glow(){},ellipse(){},P:{shadow:'#111e32'},c:{fillText(){}},poly(pts,col){polygons.push({pts,col})}}
 const [id,cfg]=[...townRow].find(([,m])=>m.style==='town')
 const W=30*s,h=cfg.H*s*UP,colors=['#fffdf7','#d72732','#23498c']
 assert.ok(drawTownRowFront(scene,{id},{j:cfg.front},{L:W,h,shade:0}))
 const flags=polygons.filter(p=>colors.includes(p.col))
 assert.deepEqual(flags.map(p=>p.col),[...colors,...colors])
 for(const {pts} of flags)for(const [x,y] of pts)assert.ok(x>0&&x<W&&y>-h&&y<0)
 polygons.length=0
 assert.equal(drawTownRowFront(scene,{id},{j:cfg.front+1},{L:W,h,shade:0}),false)
 assert.ok(!polygons.some(p=>colors.includes(p.col)))
})
