import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as r} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {westTriangle,westShopsParking,westSquareHouses,westLampHead,westDelikasRail,karlovParking,karlovPlanters,viaductBenchPoint,viaductBench,viaductOneWay,bednarPoint,delikasSeating} from '../src/west-square-layout.js'
import {westSquareLamp} from '../src/west-square-furniture.js'
import {drawWestSquareFront} from '../src/west-square-front.js'
import {squareRoadBridge,squareRoadBridgeLamps,squareBridgePoint,squareSouthBridgeWalk} from '../src/square-bridge-layout.js'
import {parkedVehicles,parkingFootprint} from '../src/vehicle-life.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {squareFrontSegments} from '../src/square-front-garland.js'
import {pointIn,intersects,along,squareParkingId,squareParkingRing} from '../src/geo.js'

const data=n=>JSON.parse(r('data/'+n+'.json','utf8')),m=prepareCity(data('city'),data('square'))
m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
const area=[-207,-115,-75,-34],row=m.buildings.filter(b=>westSquareHouses.has(b.id)&&!westSquareHouses.get(b.id).river&&Number(westSquareHouses.get(b.id).address.split('/')[0])<170)
const clear=pedestrianClearance(m),blocked=p=>row.some(b=>pointIn(p,b.rings[0]))

test('the eight western houses match RÚIAN without replacing the approved pharmacy, post office and ZUŠ',()=>{
 const addresses=data('search').addresses
 const titles=[],scene={s:4,box(){},poly(){},line(){},glow(){},spark(){},P:{shadow:'#22313f'},c:{fillText:t=>titles.push(t)}}
 assert.equal(row.length,8)
 for(const b of row){
  const house=westSquareHouses.get(b.id),r=b.rings[0]
  const addr=addresses.find(a=>a[0]==='Masarykovo náměstí'&&a[1]===house.address)
  assert.ok(pointIn(addr.slice(3).map(n=>n/10),r))
  for(let j=0;j<r.length;j++)assert.equal(!!squareFrontSegments(b.id,j,50,24,4).length,j===house.front)
  assert.ok(drawWestSquareFront(scene,b,{j:house.front},{L:65,h:house.H*3.56,shade:.1}))
 }
 assert.deepEqual(titles.sort(),['BEDNÁŘŮ','DELIKAS','HRAČKY','KARLOV GYM','OVOCE ZELENINA','OČNÍ OPTIKA','POTRAVINY','Potraviny','STOMATOLOGIE','ŽELEZÁŘSTVÍ'].sort())
 for(const id of [113989799,113988508,113988631,113988539])assert.ok(!westSquareHouses.has(id))
})

test('triangle parking has two transverse rows with an open centre aisle; shop bays stay in one row',()=>{
 const parked=parkedVehicles(m)
 for(const lot of [westTriangle,westShopsParking]){
  const cars=parked.filter(v=>v.lot===lot.id)
  assert.equal(cars.length,lot.bays.length)
  for(const v of cars)for(const p of parkingFootprint(v.x,v.y,v.angle)){
   assert.ok(!blocked(p)&&!clear.inRoad(p)&&pointIn(p,lot.ring))
  }
 }
 assert.equal(westTriangle.rows.length,2)
 assert.equal(westShopsParking.rows.length,1)
 for(const {p,id} of buildingEntrances(row,area,.42))assert.ok(!blocked(p)&&clear.safe(p,.42)&&!clear.inRoad(p),id)
 for(const l of m.lines.filter(o=>intersects(o.b,area)&&['secondary','service','residential'].includes(o.k))) for(let d=0;d<l.len;d+=.3){
  const [x,y,a,b]=along(l,d);for(const off of [-l.w/2,0,l.w/2])assert.ok(!blocked([x-b*off,y+a*off]),'lane '+l.id)
 }
 for(const rail of westDelikasRail)for(const p of rail)assert.ok(!blocked(p)&&!clear.inRoad(p))
})

test('west-bank road poles remain separate from ring lamps; four bridge LED heads leave the walkway free',()=>{
 const heads=m.transport.lamps.map(({p,source})=>[p,westLampHead(p,source)]).filter(([,h])=>h)
 assert.equal(heads.length,4)
 assert.equal(heads.filter(([,h])=>h==='double').length,1)
 for(const [p] of heads)assert.ok(!blocked(p)&&!clear.inRoad(p))
 let branches=0
 westSquareLamp({P:{shadow:'#182536',shade:'#7b8b99'},line:()=>branches++,glow(){},t:0},0,12,22,'double')
 assert.equal(branches,5)
 assert.equal(westLampHead([-12,-14],'decoration'),null)
 assert.equal(squareRoadBridgeLamps.length,4)
 for(const {u,v,side} of squareRoadBridgeLamps){
  assert.ok(Math.abs(v)>5.1+squareSouthBridgeWalk.w/2&&Math.abs(v)<squareRoadBridge.half&&side*Math.sign(v)>0)
  assert.ok(u<.06||u>.94)
  assert.ok(!clear.inRoad(squareBridgePoint(squareRoadBridge,u,v)))
 }
})

test('south row keeps ZUŠ unchanged, frees doorways and separates diagonal parking from traffic',()=>{
 const ids=[113989593,113990114,113990252],houses=ids.map(id=>m.buildings.find(b=>b.id===id))
 const addresses=data('search').addresses
 for(const b of houses){
  const cfg=westSquareHouses.get(b.id),r=b.rings[0]
  const addr=addresses.find(a=>a[0]==='Masarykovo náměstí'&&a[1]===cfg.address)
  assert.ok(pointIn(addr.slice(3).map(n=>n/10),r))
  assert.ok((r[cfg.front][1]+r[cfg.front+1][1])/2<addr[4]/10)
  for(let j=0;j<r.length;j++)assert.equal(!!squareFrontSegments(b.id,j,50,24,4).length,j===cfg.front)
 }
 const entries=buildingEntrances(houses,[-217,-55,-154,12],.42)
 for(const b of houses)assert.ok(entries.some(({id})=>id.startsWith('door:'+b.id+':')),b.id)
 for(const {p} of entries)assert.ok(clear.safe(p,.42)&&!clear.inRoad(p))
 for(const v of parkedVehicles(m).filter(v=>v.lot===squareParkingId))
  for(const p of parkingFootprint(v.x,v.y,v.angle))assert.ok(!clear.inRoad(p)&&pointIn(p,squareParkingRing)&&!houses.some(b=>pointIn(p,b.rings[0])))
 assert.ok(!westSquareHouses.has(113988539))
})

test('the ice window and Karlov Gym sign sit on the documented frontages without moving their walls',()=>{
 const seen=[]
 const scene={s:4,box(){},poly(){},line(){},glow(){},spark(){},P:{shadow:'#22313f'},c:{save(){},restore(){},beginPath(){},rect(){},clip(){},fillRect(){},strokeText(){},fillText:t=>seen.push(t)}}
 const buildings=[113990252,69728064].map(id=>m.buildings.find(o=>o.id===id))
 for(const b of buildings){
  const cfg=westSquareHouses.get(b.id)
  assert.ok(drawWestSquareFront(scene,b,{j:cfg.front},{L:84,h:cfg.H*4,shade:.1}))
  for(const entry of buildingEntrances([b],[-208,-112,-150,10],.42)){
   assert.ok(clear.safe(entry.p,.42)&&!clear.inRoad(entry.p))
   assert.ok(!pointIn(entry.p,karlovParking.ring))
  }
 }
 assert.deepEqual(seen,['ZMRZLINA','LETOVICE','KARLOV GYM'])
 const cars=parkedVehicles(m).filter(v=>v.lot===karlovParking.id)
 assert.equal(cars.length,3)
 for(const v of cars)for(const p of parkingFootprint(v.x,v.y,v.angle)){
  assert.ok(!clear.inRoad(p)&&pointIn(p,karlovParking.ring))
 }
 for(const [x,y] of karlovPlanters)for(const u of [-.84,.84])for(const v of [-.68,.68]){
  const p=[x+u,y+v]
  assert.ok(!clear.inRoad(p)&&!pointIn(p,karlovParking.ring))
 }
})


test('new square cards use distinct riverside entries and leave the one-way lane clear',async()=>{
 const {makeSearch}=await import('../src/places.js')
 const view=makeSearch(m,data('search'))
 for(const [term,id] of [['veřejné wc','namesti-wc'],['pivnice u řeky','pivnice-u-reky'],['květiny u mostu','kvetiny-u-mostu'],['hračky a papírnictví','namesti-hracky'],['Oční optika Doctor Optic','namesti-optika']])
  assert.equal(view.search(term)[0]?.id,id)
 for(const [id,p] of [[113988735,'door:113988735:3:0.81'],[113989092,'door:113989092:4:0.53'],[217203657,'door:217203657:6:0.18']]){
  const e=buildingEntrances(m.buildings.filter(b=>b.id===id),[-218,-113,-70,-35],.42).find(v=>v.id===p)
  assert.ok(e&&!clear.inRoad(e.p)&&clear.safe(e.p,.30),p)
 }
 assert.ok(!clear.inRoad(viaductOneWay))
 assert.ok(!clear.safe(viaductBench.p,.3),'bench collision registered')
 for(const u of [-1.25,1.25])for(const v of [-.35,.35]){
  const p=viaductBenchPoint(u,v)
  assert.ok(!clear.inRoad(p)&&p[0]>-210.0,"bench beyond the railway deck")
 }
})

test('Bednar treads and all three terrace groups leave a public approach; pub door faces down the bank',()=>{
 for(const u of [-.94,.94])for(const v of [.05,.72])assert.ok(!clear.inRoad(bednarPoint(u,v)))
 for(const {p:[x,y]} of delikasSeating)for(const d of [-.95,.95])assert.ok(!clear.inRoad([x+d,y])&&!pointIn([x+d,y],westShopsParking.ring))
 const cfg=westSquareHouses.get(113989092),b=m.buildings.find(o=>o.id===113989092)
 assert.equal(b.rings[0].length,6)
 assert.deepEqual(cfg.sideDoors,[.53])
 const e=buildingEntrances([b],[-86,-103,-67,-69],.42).find(v=>v.id.includes(':4:'))
 assert.ok(e&&e.normal[1]>.95,'door turns south and faces the riverside approach')
 assert.ok(!pointIn(e.p,b.rings[0])&&clear.safe(e.p,.30))
})

test('Delikas one-way aisle empties into the Tyršova junction and balisets clear the zebra, traffic and parking',async()=>{
 const {westBalisets,postOfficeBalisets,delikasExitJunction,delikasExitTurn,delikasExitId,delikasWestAisleId,delikasApron}=await import('../src/west-square-layout.js')
 const east=m.lines.find(l=>l.id===1168439646),exit=m.lines.find(l=>l.id===delikasExitId),west=m.lines.find(l=>l.id===delikasWestAisleId)
 const turn=m.lines.find(l=>l.id===784328454),road=m.lines.find(l=>l.id===359950132)
 assert.equal(east.detail[4],1)
 assert.equal(exit.detail[4],1)
 assert.equal(west.detail[4],0,'the dead-end section allows cars to return to the exit')
 assert.deepEqual(east.pts.at(-1),delikasExitTurn)
 assert.deepEqual(exit.pts[0],delikasExitTurn)
 assert.deepEqual(west.pts[0],delikasExitTurn)
 assert.deepEqual(exit.pts.at(-1),delikasExitJunction)
 assert.deepEqual(exit.pts.at(-1),turn.pts.at(-1))
 assert.deepEqual(exit.pts.at(-1),road.pts[0])
 assert.deepEqual(east.pavement,[[delikasApron]])
 assert.ok(west.pts.at(-1)[0]<-145 && west.pts.every(p=>pointIn(p,delikasApron)))
 const bearing=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
 assert.ok(Math.abs(bearing(west.pts[0],west.pts[1])-bearing(east.pts.at(-2),east.pts.at(-1)))<.10,'the through aisle does not bend into the exit')
 const crossing=m.transport.zebras.find(z=>Math.abs(z.x+111.15)<.03&&Math.abs(z.y+35.39)<.03)
 assert.ok(crossing)
 assert.ok(westBalisets.length>=18)
 const cars=parkedVehicles(m).filter(v=>v.lot===westShopsParking.id)
 for(const p of westBalisets){
  assert.ok(!clear.inRoad(p)&&!blocked(p)&&!pointIn(p,westShopsParking.ring),String(p))
  assert.ok(!clear.safe(p,.2),'bollard is an actual pedestrian obstacle')
  assert.ok(Math.abs((p[0]-crossing.x)*Math.cos(crossing.angle)+(p[1]-crossing.y)*Math.sin(crossing.angle))>1.55)
 }
 assert.ok(postOfficeBalisets.length>=20&&postOfficeBalisets.every(p=>p[1]>-30))
 for(const v of [...cars,...parkedVehicles(m).filter(v=>v.lot===westTriangle.id)]) {
  const shape=parkingFootprint(v.x,v.y,v.angle)
  assert.ok(!shape.some(clear.inRoad),'the routable exit does not intersect parked cars')
  assert.ok(!westBalisets.some(p=>pointIn(p,shape)),'balisets clear parked vehicles')
 }
})

test('pub occupies a true L projection with a south-facing entrance and a clear west-bank walk',async()=>{
 const {pivniceBankRail,pivniceWalk,pivnicePlan}=await import('../src/west-square-layout.js')
 const b=m.buildings.find(o=>o.id===113989092),next=m.buildings.find(o=>o.id===113988735)
 const [,, ,A,B,C]=b.rings[0]
 assert.ok(Math.abs(A[1]-B[1])>19,'the wing is a building, not a shallow doorway')
 assert.ok(B[0]-C[0]>=2.10 && B[1]===C[1])
 for(const pt of [A,B,C])assert.ok(!pointIn(pt,next.rings[0]))
 assert.ok(b.roof[0].some((x,i,a)=>i%3===0&&Math.abs(x-B[0]*10)<.01&&Math.abs(a[i+1]-B[1]*10)<.01))
 const e=buildingEntrances([b],[-86,-103,-67,-69],.42).find(v=>v.id.includes(':4:'))
 assert.ok(e.normal[1]>.99&&e.p[1]>B[1]&&pointIn(e.p,pivniceWalk)&&clear.safe(e.p,.30))
 for(const p of pivniceBankRail)assert.ok(!pointIn(p,b.rings[0])&&!clear.inRoad(p))
 for(const p of [[-76.4,-50],[-75.55,-60],[-74.48,-70],[-73.66,-74],e.p]){
  assert.ok(pointIn(p,pivniceWalk)&&clear.safe(p,.25)&&!clear.inRoad(p),String(p))
 }
 const calls=[],brush={s:5,c:{fillText:t=>calls.push(t)},poly(){},box(){},P:{shadow:'#22313f'}}
 for(const face of [3,4]){
  calls.length=0;assert.ok(drawWestSquareFront(brush,b,{j:face},{L:face===3?99:11,h:32,shade:.1}))
  assert.deepEqual(calls,face===3?[]:['PIVNICE','U ŘEKY'])
 }
})

test('Delikas has one directed exit opposite Tyršova and a continuous kerb along the sealed end',async()=>{
 const {delikasExitId,delikasWestAisleId,delikasExitJunction,delikasClosedCurb,delikasClosedWalk,delikasPlanter,delikasApron}=await import('../src/west-square-layout.js')
 const branches=m.lines.filter(l=>[1168439646,delikasExitId,delikasWestAisleId].includes(l.id))
 assert.deepEqual(branches.filter(l=>[1168439645,359950132].some(id=>m.lines.find(r=>r.id===id).pts.some(p=>Math.hypot(p[0]-l.pts.at(-1)[0],p[1]-l.pts.at(-1)[1])<.001))).map(l=>l.id),[delikasExitId])
 const [A,B]=delikasClosedCurb
 for(let i=0;i<=25;i++){
  const p=A.map((x,j)=>x+(B[j]-x)*i/25)
  assert.ok(!clear.inRoad(p)&&!pointIn(p,delikasApron),String(p))
 }
 assert.ok(B[0]<delikasExitJunction[0]-7)
 assert.ok(!pointIn(delikasExitJunction,delikasClosedWalk))
 assert.equal(westDelikasRail[0][1],westDelikasRail[1][0])
 assert.equal(westDelikasRail[1][1],westDelikasRail[2][0])
 assert.equal(delikasSeating.filter(o=>o.umbrella).length,3)
 assert.ok(!clear.inRoad(delikasPlanter)&&!blocked(delikasPlanter))
})

test('ice shop keeps its surveyed frontage and the yard loses only the false transverse wing',async()=>{
 const {iceHouseId,iceYardAnnexId}=await import('../src/west-square-layout.js')
 const old=data('city').buildings.find(b=>b[0]===iceHouseId)[3][0]
 const house=m.buildings.find(b=>b.id===iceHouseId),annex=m.buildings.find(b=>b.id===iceYardAnnexId)
 assert.deepEqual(house.rings[0].slice(0,2),[old.slice(18,20),old.slice(20,22)].map(p=>p.map(x=>x/10)))
 assert.equal(annex.l,1)
 assert.equal(annex.roof.length,2)
 assert.ok(annex.roof[0].some((v,i)=>i%3===2&&v>0))
 const open=[-182,-2]
 assert.ok(!m.buildings.some(b=>pointIn(open,b.rings[0])))
 assert.ok(pointIn([-172,-4],annex.rings[0]))
 assert.ok(!pointIn([-172,-4],house.rings[0]))
 const doorArea=[-207,-49,-152,14]
 assert.equal(buildingEntrances([house],doorArea,.42).length,4)
 assert.equal(buildingEntrances([annex],doorArea,.42).length,0)
})

test('ice-shop courtyard has separate winter garden and paving with no added road or parking',async()=>{
 const {iceYardTrees,iceYardSurfaces,iceHouseId,iceYardAnnexId}=await import('../src/west-square-layout.js')
 const [garden,court]=iceYardSurfaces
 assert.equal(iceYardTrees.length,9)
 const {furnitureClearance}=await import('../src/topology.js')
 const f=furnitureClearance(m.lines,m.transport.crossings,m.buildings,m.zones,m.transport.lamps)
 assert.deepEqual(iceYardSurfaces.map(({id})=>m.zones.find(z=>z.id===id)?.k),['garden','paved'])
 assert.ok(pointIn([-182,-6],court.ring))
 assert.ok(!pointIn([-184,15],court.ring))
 assert.ok(pointIn([-184,15],garden.ring))
 for(const [x,y,h] of iceYardTrees){
  assert.ok(pointIn([x,y],garden.ring)&&!pointIn([x,y],court.ring))
  assert.ok(f.tree([x,y],h*.38),'tree clearance')
 }
 assert.ok(iceYardSurfaces.every(({id})=>!m.lines.some(l=>l.id===id)&&!m.zones.find(z=>z.id===id).reviewedBays))
 const annex=m.buildings.find(o=>o.id===iceYardAnnexId),house=m.buildings.find(o=>o.id===iceHouseId)
 const neighbour=m.buildings.find(o=>o.id===113988539)
 for(const p of annex.rings[0])assert.ok(!pointIn(p,neighbour.rings[0]))
 assert.ok(!pointIn([-181,1],annex.rings[0])&&!pointIn([-181,1],house.rings[0]))
})

test('viaduct sidewalk continues at ground level, next to the road and into the old sidewalk',async()=>{
 const {viaductWalkCurb,viaductPedestrianApron,delikasExitId}=await import('../src/west-square-layout.js')
 const {zusBoardSidewalk}=await import('../src/geo.js')
 assert.ok(pointIn([-213,-47.85],viaductPedestrianApron))
 assert.ok(pointIn([-221.1,-54.2],viaductPedestrianApron))
 assert.ok(pointIn([-207,-44.8],viaductPedestrianApron)&&pointIn([-207,-44.8],zusBoardSidewalk))
 assert.ok(!pointIn([-220.6,-59.4],viaductPedestrianApron))
 for(const p of viaductWalkCurb)assert.ok(!clear.inRoad(p),String(p))
 const foot=m.lines.find(l=>l.id===133610016)
 assert.equal(foot.k,'secondary')
 assert.equal(m.lines.find(l=>l.id===delikasExitId).detail[4],1)
})

test('Delikas has a separate marked bus bay with planter boxes outside both paved paths',async()=>{
 const {delikasPlanters,delikasBusBay,delikasBusBayDash,delikasExitId}=await import('../src/west-square-layout.js')
 assert.equal(delikasPlanters.length,6)
 for(const [x,y] of delikasPlanters)for(const u of [-.9,0,.9])for(const v of [-.36,.36]){
  const p=[x+u,y+.18*u+v]
  assert.ok(!clear.inRoad(p)&&!pointIn(p,delikasBusBay),String(p))
 }
 for(const p of [[-174,-48.3],[-163.6,-47.6],[-153,-45.30],[-144,-42.25]])assert.ok(pointIn(p,delikasBusBay),String(p))
 assert.equal(delikasBusBayDash.length,8)
 assert.equal(m.lines.find(l=>l.id===delikasExitId).detail[4],1)
})
