import test from 'node:test'
import assert from 'node:assert/strict'
import {flowTracks,flowPoint,flowMarks,rippleSites,waterMask,waterVisible} from '../src/water-life.js'
import {distancePath} from '../src/geo.js'
const a={s:2,point:(x,y)=>[x,y],visible:()=>true,bounds:[-50,-50,100,100]}
test('flow follows mapped bends and advances downstream in metres',()=>{
 const l={id:123,k:'river',w:8,...distancePath([[0,0],[20,0],[20,20]])}
 const tracks=flowTracks(l,a)
 assert.equal(tracks.length,2)
 const t=tracks[0]
 const x=flowPoint(t,8),y=flowPoint(t,10),z=flowPoint(t,32)
 assert.ok(y[0]>x[0]);assert.ok(z[1]>10)
 const m=flowMarks(t,0),n=flowMarks(t,1)
 assert.ok(m.length&&n.length)
 assert.notDeepEqual(m,n)
})
test('stream animation does not continue through lake polygons',()=>{
 const l={id:1,k:'stream',w:2,...distancePath([[0,0],[40,0]])}
 const lake={b:[10,-5,30,5],rings:[[[10,-5],[30,-5],[30,5],[10,5]]]}
 const tracks=flowTracks(l,a,[lake])
 assert.equal(tracks.length,2)
 assert.ok(tracks.every(t=>t.pts.every(p=>p[1]<10||p[1]>30)))
})
test('lake ripple sites remain on the mapped surface',()=>{
 const z={b:[0,0,50,50],rings:[[[0,0],[50,0],[50,50],[0,50]]]}
 const sites=rippleSites(z,a)
 assert.ok(sites.length)
 assert.ok(sites.every(r=>{const x=(r.a[0]+r.b[0])/2,y=(r.a[1]+r.b[1])/2;return x>=0&&x<=50&&y>=0&&y<=50}))
})
test('baked mask excludes a road crossing the water',()=>{
 const P={water:'#4a95c2',water2:'#86c6dc',deep:'#26537a'}
 const data=new Uint8ClampedArray(8*4*4)
 for(let y=0;y<4;y++)for(let x=0;x<8;x++)data.set(x>=2&&x<6?[158,172,191,255]:[74,149,194,255],(y*8+x)*4)
 const mask=waterMask({width:8,height:4,data},P)
 assert.equal(waterVisible(mask,0,1),true)
 assert.equal(waterVisible(mask,3,1),false)
 assert.equal(waterVisible(mask,7,1),true)
 assert.equal(waterVisible(mask,8,1),false)
})
