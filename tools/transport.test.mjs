import test from 'node:test'
import assert from 'node:assert/strict'
import {transportDetails,segmentCross,gateGeometry,crossingClosed} from '../src/topology.js'
import {publicFeed} from '../src/air.js'
const l=(k,pts,bridge=0,w=5)=>({k,pts,bridge,w})
test('Short connections and level crossings, not bridges',()=>{
 const roads=[l('residential',[[-20,0],[20,0]]),l('track',[[0,1],[0,9]]),l('service',[[20.5,0],[28,0]])]
 const rails=[l('rail',[[-5,-10],[-5,10]]),l('rail',[[-2,-10],[-2,10]]),l('rail',[[10,-10],[10,10]],1)]
 const rivers=[l('river',[[40,0],[60,0]],0,9),l('stream',[[50,1],[50,10]],0,2)]
 const d=transportDetails([...roads,...rails,...rivers],[['crossing',3,.5,0]])
 assert.equal(d.crossings.length,1);assert.equal(d.crossings[0].points.length,2)
 assert.ok(d.roadJoins.some(j=>j.l.k==='track'&&j.other.k==='residential'))
 assert.ok(d.waterJoins.some(j=>j.l.k==='stream'&&j.other.k==='river'))
 assert.equal(d.zebras[0].y,0);assert.equal(d.zebras[0].w,5)
 assert.deepEqual(segmentCross([-1,0],[1,0],[0,-1],[0,1]),[0,0])
})
test('Radar distinguishes fresh empty data from unavailable or stale data',()=>{
 const now=Date.now()
 assert.deepEqual(publicFeed({now,ac:[]},now).flights,[])
 assert.throws(()=>publicFeed({now:now-120000,ac:[]},now))
 assert.throws(()=>publicFeed({now},now))
})

test('Right-hand gates and pedestrian joins',()=>{
 const z={x:0,y:0,angle:0,w:6,points:[[-2,0],[2,0]]}
 const a=gateGeometry(z,-1,true),b=gateGeometry(z,1,true)
 assert.ok(a.base[0]<0&&a.base[1]>0&&b.base[0]>0&&b.base[1]<0)
 assert.ok(a.tip[1]<a.hinge[1]&&b.tip[1]>b.hinge[1]);assert.equal(a.tip[2],a.hinge[2]);assert.ok(crossingClosed(z,[[90,0]]));assert.ok(!crossingClosed(z,[[120,0]]))
 assert.equal(transportDetails([l('residential',[[-10,0],[10,0]]),l('footway',[[0,.5],[0,8]])]).roadJoins.length,0)
})
