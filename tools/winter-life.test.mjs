import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath,bounds} from '../src/geo.js'
import {winterSites,skaterPose,skaterRoute} from '../src/winter-life.js'
const zone=(id,k,r)=>({id,k,rings:[r],b:bounds(r)})
const field=zone(1,'meadow',[[-70,-70],[70,-70],[70,70],[-70,70]])
const data={zones:[field],buildings:[],lines:[],trees:[]}
test('Sled runs follow the DEM downhill and stay in the mapped open field',()=>{
 const h=(x,y)=>340+x*.15
 const s=winterSites(data,h).slopes
 assert.ok(s.length>0)
 for(const p of s){assert.ok(p.dx<0);assert.ok(h(p.x,p.y)>h(p.x+p.dx*p.length,p.y+p.dy*p.length))}
})
test('No sled runs on flat ground or inside airport exclusion',()=>{
 assert.equal(winterSites(data,()=>340).slopes.length,0)
 assert.equal(winterSites(data,(x)=>340+x*.15,{x:0,y:0}).slopes.length,0)
})
test('Skater follows exact cycleway and reverses without teleporting',()=>{
 const l={id:1450109699,k:'cycleway',...distancePath([[0,0],[100,0],[100,100]])}
 assert.equal(skaterRoute({lines:[l]}),l)
 for(let t=0;t<220;t+=.1){const p=skaterPose(l,t),q=skaterPose(l,t+.1);assert.ok(p.d>=2&&p.d<=198);assert.ok(Math.hypot(p.x-q.x,p.y-q.y)<.381);assert.ok(p.y===0||p.x===100)}
})
