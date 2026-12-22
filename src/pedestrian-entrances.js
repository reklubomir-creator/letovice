import {noNadrazniStreetDoor} from './nadrazni-front.js'
import {stationFront} from './station-building.js'
import {ceskaFronts} from './ceska-front.js'
import {westSquareHouses} from './west-square-layout.js'
import {northSquareRow} from './north-square-row-layout.js'
import {townRow} from './town-row-layout.js'
import {square1065,square1065Arcade} from './square-1065-layout.js'
import {albert,albertFrontPoint,albertApproach} from './albert-layout.js'
import {square216} from './square-216.js'
import {squareCrossHouses} from './square-cross-houses.js'
import {square148} from './square-148.js'
import {square679} from './square-679.js'
import {busTerminal} from './bus-terminal-building.js'
import {shopFronts} from './retail.js'
import {buildingProfile} from './building-types.js'
import {apartmentFacadeLayout,schoolEntrance} from './buildings.js'
import {pointIn,intersects} from './geo.js'
export function buildingEntrances(buildings,area,r){
 const result=[]
 for(const b of buildings){
  if(b.localShelter||noNadrazniStreetDoor(b.id)||b.id===square679.id||!intersects(b.b,area)||['garage','garages','shed','hut','barn','carport','industrial','roof','utility','farm_auxiliary','outbuilding','cabin'].includes(b.k))continue
  const profile=buildingProfile(b)
  if(profile&&['garage','utility','small-sacred'].includes(profile.kind))continue
  const ring=b.rings[0]
  if(b.id===square1065.id){const door=square1065Arcade(ring).door;result.push({id:'door:'+b.id+':vinoteka',door,p:[door[0]-.96,door[1]],normal:[-1,0]});continue}
  if(b.id===albert.id){
   const door=albertFrontPoint(ring,albert.entrance),p=albertApproach(ring),d=albert.steps+.57
   result.push({id:'door:'+b.id+':'+albert.front+':stairs',door,p,normal:[(p[0]-door[0])/d,(p[1]-door[1])/d]});continue
  }
  for(let j=0;j<ring.length;j++){
   if(noNadrazniStreetDoor(b.id,j))continue
   const p=ring[j],q=ring[(j+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy)
   if(L>60||L<3&&!(westSquareHouses.get(b.id)?.sideDoors&&j===westSquareHouses.get(b.id).side))continue
   let fs=[]
   if(b.id===55935891){const f=schoolEntrance(b.id,p,q);if(f!==null)fs=[f]}
   else if(ceskaFronts.has(b.id)){const f=ceskaFronts.get(b.id);if(j===f.front)fs=f.doors}
   else if(westSquareHouses.has(b.id)){const f=westSquareHouses.get(b.id);if(j===f.front)fs=f.doors;else if(j===f.side)fs=f.sideDoors||[];else if(j===f.second)fs=f.secondDoors||[]}
   else if(northSquareRow.has(b.id)){const f=northSquareRow.get(b.id);if(j===f.front)fs=f.doors}
   else if(townRow.has(b.id)){const f=townRow.get(b.id);if(j===f.front)fs=f.doors}
   else if(b.id===square216.id){if(j===square216.main)fs=square216.doors}
   else if(squareCrossHouses.has(b.id))fs=squareCrossHouses.get(b.id).doors[j]||[]
   else if(b.id===square148.id){if(j===square148.south)fs=[square148.door]}
   else if(b.id===busTerminal.id){if(j===busTerminal.entry)fs=[busTerminal.entryT]}
   else if(b.id===stationFront.id){if(j===stationFront.edge)fs=stationFront.doors}
   else if(b.id===273611449||b.id===273611450||b.id===273611452)continue
   else if(profile?.kind==='apartments')fs=apartmentFacadeLayout({...b,profile},j).doors
   else if(b.id===113989789||b.id===282549737){if(j===3)fs=[.5]}
   else if(b.id===283440785){if(Math.min(p[0],q[0])<239)fs=[.5]}
   else if(b.id===273805440){if(j===2)fs=[.4164]}
   else if(shopFronts.has(b.id)){if(shopFronts.get(b.id).includes(j)&&L>=5)fs=b.id===640382219?[.21,.69]:[.5]}
   else if(L>5){const heavy=[113989492,432451779].includes(b.id),n=Math.max(1,Math.floor((L-.6)/(heavy?3.2:b.id===282549739?3.45:b.id===113989518?4.15:2.86)));fs=[(.34+(L-.68)*(Math.floor(n/2)+.5)/n)/L]}
   for(const f of fs){
    const door=[q[0]+dx*f,q[1]+dy*f],nx=-dy/L,ny=dx/L
    const sign=pointIn([door[0]+nx*.22,door[1]+ny*.22],ring)?-1:1
    const normal=[nx*sign,ny*sign],d=r+.18
    result.push({id:'door:'+b.id+':'+j+':'+f,door,p:[door[0]+normal[0]*d,door[1]+normal[1]*d],normal})
   }
  }
 }
 return result
}
