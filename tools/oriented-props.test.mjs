import test from 'node:test'
import assert from 'node:assert/strict'
import {camera,geo,distancePath,bounds} from '../src/geo.js'
import {panel,faceView,approachNormal} from '../src/oriented-props.js'
import {transportDetails} from '../src/topology.js'
test('Opposite approaches have opposite normals and reverse only visibility as camera turns',()=>{
 const n=approachNormal(.81,1),m=approachNormal(.81,-1)
 assert.ok(Math.abs(n[0]+m[0])<1e-12)
 for(let q=0;q<4;q++){
  const cam=camera(()=>329,q),opposite=camera(()=>329,q+2)
  assert.ok(Math.abs(faceView(cam,...n)+faceView(opposite,...n))<1e-12)
  assert.ok(Math.abs(faceView(cam,...n)+faceView(cam,...m))<1e-12)
 }
})
test('Panel invokes only the correct side; edge shows neither face',()=>{
 const c={beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},save(){},restore(){},transform(){}}
 for(const [C,S,expected] of [[0,-1,'front'],[0,1,'back'],[1,0,'']]){
  let result=''
  const cam={C,S}
  panel(c,(x,y,z)=>[C*x+S*y,-S*x+C*y-z],cam,0,0,2,1,0,1,1,.1,()=>result+='front',()=>result+='back')
  assert.equal(result,expected)
 }
})
test('Official crossing numbers are assigned only near their known location',()=>{
 const [x,y]=geo([16+34/60+35.95286/3600,49+32/60+8.82415/3600])
 const line=(id,k,w,pts)=>({id,k,w,b:bounds(pts),...distancePath(pts)})
 const d=transportDetails([line(1,'residential',5,[[x-30,y],[x+30,y]]),line(2,'rail',3,[[x,y-30],[x,y+30]])])
 assert.equal(d.crossings[0].number,'P6814')
})
