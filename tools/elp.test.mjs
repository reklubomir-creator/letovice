import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {departures,stands} from '../src/square-stops.js'
import {elpBoards,elpByKey,officialDepartures} from '../src/elp.js'
import {prepareCity} from '../src/topology.js'
import {pointIn,squareParkingRoadId,zusBoardCurb,zusBoardSidewalk,zusStandPosition} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const city=prepareCity(read('city'),read('square'))
test('ELP models are individually searchable and clickable, with inward-facing square display',()=>{
 const index=makeSearch(city,read('search'))
 assert.ok(elpByKey.has('elp-namesti')&&elpByKey.has('elp-nadrazi'))
 for(const b of elpBoards){
  assert.equal(index.lookup(b.id,b.x,b.y,16)?.id,b.key)
  assert.ok(b.source.startsWith('https://'))
 }
 assert.ok(elpBoards[0].front[1]>.8)
 assert.equal(new URL(officialDepartures).hostname,'iris.idsjmk.cz')
})
test('bus board combines stands, excludes train records, removes duplicates and keeps plan distinct',()=>{
 const day=Date.parse('2026-12-19')/86400000
 const bus=['254','a','Boskovice',0,0,0,0,[['U12736Z1',600,600,0],['U12736Z2',620,620,0]],0,0]
 const late=['273','b','Písečná',0,0,0,0,[['U12736Z9',561,561,0]],0,0]
 const train=['S2','c','Brno',0,0,0,0,[['U12736Z31',592,592,0]],0,0]
 const data={start:'2026-12-19',end:'2026-12-20',days:['1'],services:[train,bus,late]}
 const rows=departures(data,'terminal',day,540,t=>t===late?120:null)
 assert.deepEqual(rows.map(r=>[r.line,r.platform,r.delay]),[['254',102,null],['273',101,120]])
})

test('square ELP and support stand inside the snowy curb extension while the bus lane stays clear',()=>{
 const board=elpByKey.get('elp-namesti'), bay=city.lines.find(l=>l.id===squareParkingRoadId)
 const asphalt=bay.pavement[0][0]
 const [nx,ny]=board.front
 for(const p of [board.pole,[board.pole[0]-.68,board.pole[1]-.34],
  ...[-1,1].flatMap(side=>[-.057,.057].map(d=>[board.x+side*ny*board.width/2+nx*d,board.y-side*nx*board.width/2+ny*d]))]){
  assert.ok(pointIn(p,zusBoardSidewalk),'under sidewalk: '+p)
  assert.ok(!pointIn(p,asphalt),'outside lane: '+p)
 }
 const [[ax,ay],[bx,by]]=bay.pts.slice(2,4),L=Math.hypot(bx-ax,by-ay)
 for(const x of [-162,-158,-155,-151,-147,-143,-139]){
  const y=ay+(by-ay)*(x-ax)/(bx-ax)
  for(const d of [-1.45,0,1.45])assert.ok(pointIn([x-(by-ay)/L*d,y+(bx-ax)/L*d],asphalt),'clear bus envelope: '+x)
 }
})

test('the south sidewalk is continuous from the viaduct to the ZUŠ corner',()=>{
 assert.ok(zusBoardCurb[0][0]<=-211)
 assert.ok(zusBoardCurb.at(-1)[0]>-132)
 for(let i=1;i<zusBoardCurb.length;i++){
  const [a,b]=zusBoardCurb.slice(i-1,i+1)
  for(const t of [.2,.5,.8]){
   const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t
   assert.ok(pointIn([x-.45*(b[1]-a[1])/Math.hypot(b[0]-a[0],b[1]-a[1]),y+.45*(b[0]-a[0])/Math.hypot(b[0]-a[0],b[1]-a[1])],zusBoardSidewalk),'paving just inside curb: '+x)
  }
 }
 for(const p of [[-139.8,-14.2],[-152,-18.9],[-163.8,-23.45],[-175.6,-28]])
  assert.ok(pointIn(p,zusBoardSidewalk),'platform markers on paving: '+p)
})

test('all four south stop poles stay just behind the curb, with stand five unchanged',()=>{
 const asphalt=city.lines.find(l=>l.id===squareParkingRoadId).pavement[0][0]
 for(const [n,x,y] of stands){
  const [p,q]=zusStandPosition(n,x,y)
  const prop=city.props.find(([k,,, ,id])=>k==='bus_stop'&&id===n)
  assert.deepEqual(prop.slice(1,3),[p,q])
  if(n===5){assert.deepEqual([p,q],[x,y]);continue}
  assert.ok(pointIn([p,q],zusBoardSidewalk))
  assert.ok(!pointIn([p,q-.38],asphalt))
  assert.ok(pointIn([p,q-.78],asphalt))
 }
})
