import test from 'node:test'
import assert from 'node:assert/strict'
import {stateArmsSize,stateArmsPixels} from '../src/town-hall-state-arms.js'

test('the official greater Czech arms preserve the four historic fields and the shield outline',()=>{
 const [w,h]=stateArmsSize,data=stateArmsPixels(),rgba=(x,y)=>[...data.slice(4*(y*w+x),4*(y*w+x)+4)]
 assert.equal(data.length,w*h*4)
 const fieldColors=(x,y)=>{
  const out={red:0,blue:0,gold:0,black:0,white:0}
  for(let i=x;i<x+w/2;i++)for(let j=y;j<y+Math.floor(h/2);j++){
   const [r,g,b,a]=rgba(i,j);if(!a)continue
   if(r>g*1.65&&r>b*1.7)out.red++
   if(b>r*1.55&&b>g*1.20)out.blue++
   if(r>155&&g>110&&b<110)out.gold++
   if(Math.max(r,g,b)<74)out.black++
   if(Math.min(r,g,b)>184)out.white++
  }
  return out
 }
 const mid=Math.floor(h/2),TL=fieldColors(0,0),TR=fieldColors(w/2,0),BL=fieldColors(0,mid),BR=fieldColors(w/2,mid)
 assert.ok(TL.red>270&&TL.white>165)
 assert.ok(TR.blue>270&&TR.red>50&&TR.white>65)
 assert.ok(BL.gold>200&&BL.black>150)
 assert.ok(BR.red>225&&BR.white>115)
 assert.equal(rgba(0,h-1)[3],0)
 assert.equal(rgba(w-1,h-1)[3],0)
})
