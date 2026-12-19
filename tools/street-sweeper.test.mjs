import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from '../src/topology.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
import {sweeperDaylight,sweeperFrame,sweeperProfile,sweeperRoutes} from '../src/street-sweeper.js'

test('one higher-vis municipal sweeper uses surveyed public paths, stops to sweep and never walks through parked cars or roads',()=>{
 const d=n=>JSON.parse(read('data/'+n+'.json')),m=prepareCity(d('city'),d('square'))
 m.transport=transportDetails(m.lines,m.props,m.buildings,m.zones)
 const clear=pedestrianClearance(m),routes=sweeperRoutes(clear)
 assert.ok(routes.length>=3)
 assert.ok(routes.some(r=>r.pts[0][0]<-125))
 assert.ok(sweeperProfile.height>1.08&&sweeperProfile.streetSweeper)
 assert.ok(sweeperDaylight(12)&&!sweeperDaylight(7)&&!sweeperDaylight(18))
 let seenWalking=false,seenSweeping=false,seenRest=false
 for(let t=0;t<routes.length*85;t+=.20){
  const o=sweeperFrame(routes,t)
  if(!o){seenRest=true;continue}
  assert.ok(clear.safe(o.p,o.r)&&!clear.inRoad(o.p))
  if(o.sweeping){assert.equal(o.walking,false);seenSweeping=true}
  else if(o.walking)seenWalking=true
 }
 assert.ok(seenWalking&&seenSweeping&&seenRest)
})
