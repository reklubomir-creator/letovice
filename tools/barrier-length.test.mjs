import test from 'node:test'
import assert from 'node:assert/strict'
import {gateGeometry} from '../src/topology.js'

const crossing=()=>({x:0,y:0,angle:0,w:6,points:[[0,0]],approaches:{1:{u:5,v:-4,arm:4.15,roadWidth:6,roadCenter:0},'-1':{u:-5,v:4,arm:4.15,roadWidth:6,roadCenter:0}}})
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b)
test('default half-width geometry stays unchanged',()=>{
 const z=crossing()
 for(const sign of [-1,1])near(gateGeometry(z,sign,1).tip[1],sign*.15)
})
test('full-width barrier reaches opposite road edge',()=>{
 const z=crossing();z.barrierConfig={1:{coverage:'full'},'-1':{coverage:'full'}}
 for(const sign of [-1,1])near(gateGeometry(z,sign,1).tip[1],sign*3)
})
test('explicit length wins and stays constant during animation',()=>{
 const z=crossing();z.barrierConfig={1:{coverage:'full',length:8}}
 for(const phase of [0,.5,1]){
  const g=gateGeometry(z,1,phase)
  near(Math.hypot(...g.tip.map((v,i)=>v-g.hinge[i])),8)
 }
})
test('invalid length falls back to default',()=>{
 const z=crossing();z.barrierConfig={1:{length:-1}}
 near(gateGeometry(z,1,1).tip[1],.15)
})
