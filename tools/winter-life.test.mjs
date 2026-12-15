import test from 'node:test'
import assert from 'node:assert/strict'
import {distancePath,bounds,cityData} from '../src/geo.js'
import {winterSites,skaterPose,skaterRoute,winterLife} from '../src/winter-life.js'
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

test('Komenského cycleway extends continuously from Průchodní to J. Haška',()=>{
 const original=[12147,2671,7899,3148]
 const data=cityData({zones:[],buildings:[],lines:[[1450109699,'cycleway','',0,original]],tracks:[],trees:[]},{})
 const l=skaterRoute(data)
 assert.deepEqual(l.pts.slice(0,2),[[1214.7,267.1],[789.9,314.8]])
 assert.deepEqual(l.pts.at(-1),[554.7,344.5])
 assert.ok(l.len-distancePath(l.pts.slice(0,2)).len>235)
 const p=skaterPose(l,(l.len-4)/3.8)
 assert.ok(p.x<560)
})


test('Permanent skater is drawn at every zoom, without snow, and keeps moving',()=>{
 const l={id:1450109699,k:'cycleway',...distancePath([[0,0],[100,0],[100,100]])}
 const M={data:{lines:[l],zones:[],buildings:[],trees:[]},height:()=>340,config:{snow:false},z:.22,w:1000,h:1000,screen:(x,y,h=0)=>[x+300,y+300-h],obscured:()=>false}
 const draw=winterLife(M)
 for(const zoom of [.22,.5,1.37,1.38,4,22]){
  M.z=zoom
  assert.equal(draw(0).length,1)
  assert.equal(draw(1).length,1)
  assert.ok(Math.hypot(draw(0)[0].p[0]-draw(1)[0].p[0],draw(0)[0].p[1]-draw(1)[0].p[1])>3.7)
 }
 assert.deepEqual(draw(0)[0].p,[100,86])
 M.obscured=()=>true
 assert.equal(draw(1).length,0)
})
