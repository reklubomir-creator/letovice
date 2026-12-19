import test from 'node:test'
import assert from 'node:assert/strict'
import {flagCloth,animatedTownHallFlags,euStars} from '../src/town-hall-cloth.js'
import {townHallFlags} from '../src/town-row-front.js'
import {townRow} from '../src/town-row-layout.js'
import {camera,groundDepthY} from '../src/geo.js'

const id=113989407,ring=[[-9,40],[-40.6,18.2],[-9.3,22.6],[-9,44]],H=townRow.get(id).H
test('flag cloth moves only away from the pole, stops with motion off, and keeps the half-length wedge',()=>{
 for(const {sample,outline} of townHallFlags(ring,H)){
  for(const z of [0,.8,1.6])assert.deepEqual(sample(0,z,0,.25),sample(0,z,1.8,.25))
  assert.deepEqual(sample(0,0,1,.25),outline[0])
  assert.notDeepEqual(sample(2.4,.8,0,.25),sample(2.4,.8,1.8,.25))
  assert.deepEqual(flagCloth(sample,0,0),flagCloth(sample,1.8,0))
  const strips=flagCloth(sample,.3,.25)
  assert.equal(strips.length,8)
  for(const [i,p] of strips.entries()){
   assert.equal(p.bands.length,i<4?3:2)
   if(i<7)assert.ok(Math.hypot(...p.outline[1].map((o,j)=>o-strips[i+1].outline[0][j]))<1e-10)
  }
  assert.deepEqual(strips[3].bands[2][1],strips[3].bands[2][2])
 }
})
test('flutter uses the small effects layer and submits depth only while the hall is within view',()=>{
 const b={id,rings:[ring],x:-25,y:27},cam=camera(()=>329,.22),[u,v]=cam.proj(b.x,b.y)
 const strokes=[],clips=[]
 const M={cam,u,v,w:430,h:840,z:10,config:{motion:true},t:0,depthY:(x,y)=>groundDepthY(M.cam,x,y,M.z,M.h/2-M.v*M.z),
  view:{depth:[1]},clipStatic:(...a)=>clips.push(a),
  c:{save(){},restore(){},beginPath(){},closePath(){},moveTo(x,y){strokes.push([x,y])},lineTo(x,y){strokes.push([x,y])},fill(){}}}
 const draw=animatedTownHallFlags(M,b)
 draw(.2)
 assert.equal(clips.length,16)
 assert.ok(clips.some(a=>typeof a[5]==='function'))
 assert.ok(clips.every(a=>a[3]-a[1]<40&&a[4]-a[2]<40))
 const moving=JSON.stringify(strokes)
 strokes.length=0;draw(.55);assert.notEqual(JSON.stringify(strokes),moving)
 M.config.motion=false;strokes.length=0;draw(.2);const still=JSON.stringify(strokes)
 strokes.length=0;draw(.55);assert.equal(JSON.stringify(strokes),still)
 M.u+=1000;clips.length=0;draw(.2);assert.equal(clips.length,0)
})

test('the EU flag has twelve gold, upright five-pointed stars in a circle',()=>{
 assert.equal(euStars.length,12)
 for(const star of euStars){
  assert.equal(star.length,10)
  const [u,v]=star.reduce(([a,b],[x,y])=>[a+x/10,b+y/10],[0,0])
  assert.ok(Math.abs(Math.hypot(u-1.2,v-.8)-1.6/3)<1e-10)
  assert.ok(Math.abs(star[0][0]-u)<1e-10&&Math.abs(v-star[0][1]-1.6/18)<1e-10)
 }
 const {sample}=townHallFlags(ring,H)[1],pieces=flagCloth(sample,.3,.25,'eu')
 assert.equal(pieces.length,8)
 assert.ok(pieces.reduce((n,f)=>n+f.bands.length-1,0)>=12)
})
