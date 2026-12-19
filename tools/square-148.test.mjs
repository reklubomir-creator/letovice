import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {square148,drawSquare148Facade} from '../src/square-148.js'
import {prepareCity,transportDetails} from '../src/topology.js'
import {special} from '../src/buildings.js'
import {along,pointIn,intersects} from '../src/geo.js'
import {palette} from '../src/palette.js'
import {parkingFootprint,parkedVehicles} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {buildingEntrances} from '../src/pedestrian-entrances.js'
import {makeSearch} from '../src/places.js'

const read=n=>JSON.parse(readFileSync('data/'+n+'.json','utf8')),raw=read('city'),city=prepareCity(raw,read('square'))
const house=city.buildings.find(o=>o.id===square148.id),ring=house.rings[0],area=[105,-47,151,-11]
const clear=pedestrianClearance(city)
test('photographed Lotex façade matches the corner address; only the real entrance is a destination',()=>{
 const map=read('search'),address=map.addresses.find(([street,n])=>street==='Masarykovo náměstí'&&n==='148/6')
 assert.ok(pointIn(address.slice(3).map(n=>n/10),ring))
 assert.equal(makeSearch(city,map).lookup(house.id,120.7,-34.6,16)?.id,'namesti-148')
 assert.equal(special.get(house.id)[2],2)
 const boxes=[],letter=[],a={s:4,P:palette(0),box:(...v)=>boxes.push(v),c:{fillText:ch=>letter.push(ch)}}
 drawSquare148Facade(a,{j:square148.south,L:73,h:25.8,shade:0})
 assert.equal(boxes.filter(p=>p.at(-1)==='#eeeae0'&&p[2]===8).length,4)
 assert.equal(letter.join(''),'LOTEX')
 const entries=buildingEntrances([house],area,.42)
 assert.equal(entries.length,1)
 assert.ok(clear.safe(entries[0].p,.42)&&!clear.inRoad(entries[0].p))
})
test('building does not cross the walk past the windows, car lanes, parking or crossing signs',()=>{
 const p=ring[square148.south],q=ring[0]
 for(let i=1;i<20;i++){
  const t=i/20,walker=[q[0]+(p[0]-q[0])*t,q[1]+(p[1]-q[1])*t+1.23]
  assert.ok(clear.safe(walker,.42)&&!clear.inRoad(walker),'walker '+walker)
 }
 for(const l of city.lines.filter(o=>intersects(o.b,area)&&['secondary','service','footway','primary','cycleway','residential'].includes(o.k))){
  for(let d=0;d<=l.len;d+=.22){
   const [x,y,a,b]=along(l,d)
   for(const off of [-l.w/2,0,l.w/2])assert.ok(!pointIn([x-b*off,y+a*off],ring),'street '+l.id)
  }
 }
 const cars=parkedVehicles(city).filter(({x,y})=>x>110&&x<133&&y>-29&&y<-15)
 assert.ok(cars.length>=2)
 for(const {x,y,angle} of cars)for(const p of parkingFootprint(x,y,angle))assert.ok(!pointIn(p,ring),'parked vehicle')
 const details=transportDetails(city.lines,city.props,city.buildings,city.zones)
 const frontObjects=[...city.props.map(([,x,y])=>[x,y]),...details.lamps.map(o=>o.p)].filter(Boolean).filter(([x,y])=>x>105&&x<151&&y>-47&&y<-11)
 assert.ok(frontObjects.length>=2)
 for(const p of frontObjects)assert.ok(!pointIn(p,ring),'sign or pole '+p)
})
