import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {townRow,townRowWalk} from '../src/town-row-layout.js'
import {drawTownRowFront,townHallFlags,drawTownHallPoles} from '../src/town-row-front.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {policeFleetLayout} from '../src/police-fleet.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {makeSearch,byId} from '../src/places.js'
import {along,intersects,pointIn} from '../src/geo.js'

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
 const scene={s:4,box(){},poly(){},line(){},spark(){},glow(){},ellipse(){},P:{shadow:'#111e32'},c:{save(){},restore(){},fillText(label){draw.push(label)}}}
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

test('both complete Czech flags point outward from the town hall into the square',()=>{
 const dist=([x,y,z],[X,Y,Z])=>Math.hypot(X-x,Y-y,Z-z),eq=(a,b)=>assert.ok(Math.abs(a-b)<1e-10)
 const b=row.find(b=>townRow.get(b.id).style==='town'),H=townRow.get(b.id).H
 const flags=townHallFlags(b.rings[0],H)
 assert.equal(flags.length,2)
 assert.deepEqual(flags.map(f=>f.kind),['cz','eu'])
 assert.ok(flags[0].rod[0][0]>flags[1].rod[0][0])
 for(const {rod,outline,bands:[white,red,blue]} of flags){
  const [a,b0,c,d]=outline
  eq(dist(a,d)/dist(a,b0),2/3)
  assert.deepEqual([a,b0,d,c],[white[0],white[1],red[3],red[2]])
  assert.deepEqual([white[3],white[2]],[red[0],red[1]])
  eq(dist(white[3],blue[1]),dist(white[3],white[2])/2)
  assert.deepEqual([blue[0],blue[2]],[a,d])
  eq(dist(a,c),dist(b0,d))
  assert.ok(a[1]<rod[0][1]-.8 && b0[1]<a[1]-1)
  for(const p of outline)assert.ok(!pointIn(p,b.rings[0])&&p[2]>4)
 }
 const rods=[],buffer=[],scene={s:4,t:0,point:(x,y,z)=>[x,y-z],P:{shadow:'#111e32'},line:pts=>rods.push(pts),paint:(_,fn)=>fn()}
 assert.equal(drawTownHallPoles(scene,{...b,H,base:329,faces:[]}),null)
 const zbuf={face:(_,v)=>buffer.push(v)}
 drawTownHallPoles({...scene,zbuf},{...b,H,base:329,faces:[]})()
 assert.equal(rods.length,2);assert.equal(buffer.length,2)
})

test('town hall portal and roof gable preserve distinct verified facade anchors',async()=>{
 const {townHallDoorOffset,townHallGableOffset}=await import('../src/town-hall-ornament.js')
 const model=townRow.get(113989407)
 assert.equal(townHallGableOffset,.5)
 assert.equal(townHallDoorOffset,.548)
 assert.equal(model.doors[0],townHallDoorOffset)
 assert.notEqual(townHallGableOffset,townHallDoorOffset)
 const labels=[],boxes=[]
 for(const s of [.8,2,6]){
  const L=31.6*s,h=9.3*.89*s
  const scene={s,P:{shadow:'#111e32'},box:(x,y,w,d)=>boxes.push({x,y,w,d,L,h}),poly(){},line(){},ellipse(){},spark(){},glow(){},c:{fillText:(name,x)=>labels.push({name,x,L})}}
  assert.ok(drawTownRowFront(scene,{id:113989407},{j:model.front},{L,h,shade:.1}))
 }
 assert.ok(labels.filter(p=>p.name==='MĚSTSKÝ ÚŘAD').every(p=>Math.abs(p.x/p.L-.548)<1e-8))
 assert.ok(boxes.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.y>=-p.h-1e-7))
})

test('radnice card explicitly identifies the real facade asymmetry',()=>{
 assert.match(byId.radnice.text,/Vstup je i ve skutečnosti mimo osu štítu.*nejde o chybu mapy/)
 assert.match(byId.radnice.text,/státní znak.*znak města/)
})
