import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {square679,drawSquare679Facade} from '../src/square-679.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {special} from '../src/buildings.js'
import {along,pointIn,intersects} from '../src/geo.js'
import {palette} from '../src/palette.js'
import {parkingFootprint,parkedVehicles} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {makeSearch} from '../src/places.js'

const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),raw=read('city'),city=prepareCity(raw,read('square'))
const house=city.buildings.find(o=>o.id===square679.id),ring=house.rings[0]
const area=[78,-50,125,-14],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
test('679/8 is the east neighbour of Moravec, two rows of three windows and no street-side door',()=>{
 const map=read('search'),address=map.addresses.find(([street,n])=>street==='Masarykovo náměstí'&&n==='679/8')
 assert.ok(pointIn(address.slice(3).map(n=>n/10),ring))
 assert.equal(makeSearch(city,map).lookup(house.id,99.2,-34.8,16)?.id,'namesti-679')
 assert.deepEqual(ring[0],city.buildings.find(o=>o.id===113988674).rings[0][0])
 assert.equal(special.get(113988674)[4],'bread')
 assert.equal(special.get(house.id)[2],2)
 const boxes=[],a={s:4,P:palette(0),box:(...v)=>boxes.push(v)}
 drawSquare679Facade(a,{j:square679.south,L:56,h:22.3,shade:0})
 assert.equal(boxes.filter(p=>p.at(-1)==='#f2f0e9').length,6)
 assert.equal(buildingEntrances([house],area,.42).length,0)
})
test('679/8 and its pedestrian strip stay clear of car lanes, parking footprints and street furniture',()=>{
 const safe=pedestrianClearance(city)
 for(let i=1;i<20;i++){
  const p=mix(mix(square679.walk[0],square679.walk[1],i/20),mix(square679.walk[3],square679.walk[2],i/20),.5)
  assert.ok(pointIn(p,square679.walk)&&!pointIn(p,ring)&&safe.safe(p,.42)&&!safe.inRoad(p),'frontage walker '+p)
 }
 for(const l of city.lines.filter(o=>intersects(o.b,area)&&['secondary','service','footway','primary','residential'].includes(o.k))){
  for(let d=0;d<=l.len;d+=.22){
   const [x,y,a,b]=along(l,d)
   for(const off of [-l.w/2,0,l.w/2]){
    const p=[x-b*off,y+a*off]
    assert.ok(!pointIn(p,ring)&&!pointIn(p,square679.walk),'street '+l.id)
   }
  }
 }
 const cars=parkedVehicles(city).filter(({x,y})=>x>82&&x<121&&y>-37&&y<-13)
 assert.ok(cars.length>=2)
 for(const {x,y,angle} of cars)for(const p of parkingFootprint(x,y,angle))
  assert.ok(!pointIn(p,ring)&&!pointIn(p,square679.walk),'parked vehicle')
 const details=transportDetails(city.lines,city.props,city.buildings,city.zones)
 const frontObjects=[...city.props.map(([,x,y])=>[x,y]),...details.lamps.map(o=>o.p)].filter(Boolean).filter(([x,y])=>x>78&&x<125&&y>-50&&y<-14)
 for(const p of frontObjects)assert.ok(!pointIn(p,ring),'sign or pole '+p)
 // The photographed payment post stands toward the curb beyond the walkway.
 const referenceSign=[108,-21.5]
 assert.ok(!pointIn(referenceSign,ring)&&!pointIn(referenceSign,square679.walk))
})
