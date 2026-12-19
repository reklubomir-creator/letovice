import test from 'node:test'
import assert from 'node:assert/strict'
import {camera,UP,groundDepthY} from '../src/geo.js'
import {attachmentHeight,streetGarlands,drawStreetGarlands} from '../src/street-garlands.js'

test('World spans connect only consecutive nearby lamps on the same square road',()=>{
 const lamp=(id,x,y,name='Masarykovo náměstí')=>({id,p:[x,y],name})
 const lamps=[lamp(1,-10,0),lamp(3,5,5,'Pražská'),lamp(1,10,8),lamp(2,15,12),lamp(1,60,8)]
 const [span,...extra]=streetGarlands(lamps)
 assert.equal(extra.length,0)
 assert.deepEqual(span[0],[-10,0,attachmentHeight])
 assert.deepEqual(span.at(-1),[10,8,attachmentHeight])
 assert.ok(span.every(p=>p[2]>=5.5))
 assert.ok(Math.min(...span.map(p=>p[2]))<5.6)
 assert.equal(lamps[3].attachment,undefined)
})

test('Cable and bulb masks follow the projected suspended span through rotations and zooms',()=>{
 const span=streetGarlands([{id:1,name:'Masarykovo náměstí',p:[-12,-4]},{id:1,name:'Masarykovo náměstí',p:[12,3]}])[0]
 for(const q of [0,.5,1,1.5,2,2.5,3,3.5])for(const s of [1.2,4,12]){
  const cam=camera((x,y)=>329+.04*x+.07*y,q)
  const point=(...p)=>cam.proj(...p).map(v=>v*s+200)
  const bulbs=[],lines=[]
  const a={s,point,depthY:(x,y)=>groundDepthY(cam,x,y,s,200),visible:()=>true,P:{spruce:'#000'},add:(_,fn)=>fn(),line:ps=>lines.push(ps),spark:(x,y)=>bulbs.push([x,y])}
  drawStreetGarlands(a,[span])
  assert.equal(lines.length,span.length-1)
  assert.deepEqual(lines[0][0],point(...span[0]))
  for(const [j,p] of span.slice(1).entries()){
   const [u,v]=point(...p)
   assert.deepEqual(bulbs[j],[u,v])
   assert.ok(p[2]>4.2)
   assert.ok(Math.abs((point(...p.slice(0,2))[1]-v)/s-UP*p[2])<1e-8)
   const mask=a.garlandFaces[j*2+1]
   assert.ok(mask[0][0]<u&&mask[1][0]>u&&mask[0][1]<v&&mask[2][1]>v)
   for(const [,y,z] of mask)assert.ok(Math.abs(y+z-a.depthY(p[0],p[1]))<1e-8)
  }
 }
})
