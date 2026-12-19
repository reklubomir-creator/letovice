import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {coords,distancePath} from '../src/geo.js'
import {laneMatcher,laneOffset,roadOverlap,roadPose} from '../src/road-collision.js'
import {prepareCity,transportDetails} from '../src/topology.js'

const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)))

test('The I/43 zebra south of the split retains both heavy-vehicle lanes when a traffic path skips the surveyed join',()=>{
 const city=prepareCity(data('city'),data('square'))
 const details=transportDetails(city.lines,city.props,city.buildings,city.zones)
 const zebra=details.zebras.find(({x,y})=>Math.hypot(x-161.9,y-141.8)<.2)
 assert.ok(zebra)
 const traffic=data('traffic')
 const match=laneMatcher(city.lines,details.roads)
 function approach(id){
  const route=distancePath(coords(traffic.paths[id]))
  match(route)
  let distance=Infinity,at=-1
  for(let i=1;i<route.pts.length;i++){
   const [x,y]=route.pts[i-1],[u,v]=route.pts[i]
   const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)
   if(!len)continue
   const t=Math.max(0,Math.min(1,((zebra.x-x)*dx+(zebra.y-y)*dy)/(len*len)))
   const d=Math.hypot(x+dx*t-zebra.x,y+dy*t-zebra.y)
   if(d<distance){distance=d;at=route.d[i-1]+t*len}
  }
  assert.ok(distance<.3)
  assert.ok(laneOffset(route,at)>1.9)
  return [route,at]
 }
 const [north,atN]=approach(579),[south,atS]=approach(732)
 for(let da=-9;da<=9;da++)for(let db=-9;db<=9;db++){
  const articulated=roadPose(north,atN+da,8.1,1.21),truck=roadPose(south,atS+db,4.05,1.21)
  assert.equal(roadOverlap(articulated,truck),false,'relative distances '+[da,db])
 }
})
