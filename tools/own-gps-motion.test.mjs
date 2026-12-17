import test from 'node:test'
import assert from 'node:assert/strict'
import {ownGpsMotion,modeHysteresis,ownVisualOpacity} from '../src/own-gps-motion.js'
test('car mode survives multiple low-speed observations, then sustained walking changes it',()=>{
 const modes=modeHysteresis('vehicle'),fix={accuracy:5,time:0}
 for(let i=0;i<10;i++)assert.equal(modes.update('walk',{...fix,time:i*1000}),'vehicle')
 assert.equal(modes.update('vehicle',{...fix,time:10000}),'vehicle')
 for(let i=0;i<15;i++)assert.equal(modes.update('walk',{...fix,time:11000+i*1000}),'vehicle')
 assert.equal(modes.update('walk',{...fix,time:26000}),'walk')
})
test('GPS interpolation is continuous, stops at last fix, rejects uncertain jump and preserves heading',()=>{
 const m=ownGpsMotion(),f={inside:true,xy:[0,0],time:1000,accuracy:5,speed:10,heading:90}
 assert.equal(m.push(f,1000),true)
 assert.equal(m.push({...f,xy:[10,0],time:2000},2000),true)
 assert.deepEqual(m.at(2000).xy,[0,0])
 assert.deepEqual(m.at(2000,false).xy,[10,0])
 assert.deepEqual(m.at(2500).xy,[5,0])
 assert.deepEqual(m.at(4000).xy,[10,0])
 assert.equal(m.push({...f,xy:[500,0],time:3000,accuracy:80},3000),false)
 assert.equal(m.push({...f,xy:[500,0],time:3000},3000),false)
 assert.equal(m.push({...f,time:1900},3001),false)
 assert.deepEqual(m.at(15000).xy,[10,0])
 assert.equal(m.at(15000).heading,Math.PI/2)
 assert.equal(m.at(15000).age,13000)
})

test('visual conflict fades only nearby simulated cars with precise fresh own GPS',()=>{
 const own={xy:[0,0],heading:Math.PI/2,accuracy:5,age:10,mode:'vehicle',headingKnown:true}
 const pose={x:0,y:0,dx:1,dy:0,half:2,width:1}
 assert.equal(ownVisualOpacity(pose,own),0)
 assert.equal(ownVisualOpacity(pose,{...own,accuracy:40}),1)
 assert.equal(ownVisualOpacity(pose,{...own,age:5000}),1)
 assert.equal(ownVisualOpacity({...pose,x:20},own),1)
 assert.ok(ownVisualOpacity({...pose,x:5},own)>0&&ownVisualOpacity({...pose,x:5},own)<1)
})
