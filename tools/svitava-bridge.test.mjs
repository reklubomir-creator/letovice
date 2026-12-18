import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {terrain,cityData,camera} from '../src/geo.js'
import {axes} from '../src/bridge-axes.js'
import {alignment,fitRails,railPoint,coach} from '../src/rail.js'
import {railElevation,otherDecks} from '../src/bridge.js'

for(const [name,id] of [['Svitava',102310647],['Křetínka',113988902]])
test(name+' deck, fitted rails and both train paths share a level through the abutments',()=>{
 const g=axes.find(a=>a.ids.includes(id))
 const bin=n=>new Uint8Array(read('data/'+n+'.bin')).buffer
 const json=n=>JSON.parse(read('data/'+n+'.json'))
 const height=terrain(bin('relief'),bin('valley'))
 const data=cityData(json('city'),json('square'))
 const tracks=data.tracks.map(t=>alignment(t,height))
 fitRails(data.lines,tracks)
 const target=railElevation(g.x,g.y,height)
 const local=([x,y])=>[(x-g.x)*g.C+(y-g.y)*g.S,(y-g.y)*g.C-(x-g.x)*g.S]
 for(const id of g.ids){
  const line=data.lines.find(l=>l.id===id)
  assert.ok(line.profile)
  for(let i=0;i<=40;i++)for(const side of [-.72,.72]){
   const p=railPoint(line,i*line.len/40,side,height)
   assert.ok(Math.abs(local(p)[0])<g.w)
   assert.ok(Math.abs(p[2]-target)<.01,'Rail stays on the deck')
  }
 }
 for(const track of tracks){
  let count=0
  for(const [i,p] of track.pts.entries()){
   const [u,v]=local(p)
   if(Math.abs(u)>g.w||Math.abs(v)>g.b+10)continue
   count++
   const car=coach(track,track.d[i])
   for(const end of [-6.6,6.6]){
    const axle=car.point(end)
    if(Math.abs(local(axle)[1])<=g.b)assert.ok(Math.abs(axle[2]-target)<.01)
   }
   assert.ok(Math.abs(track.grades[i]-track.grades[i-1])<.08,'No step at deck ends')
  }
  assert.ok(count>=Math.floor(g.b+9))
 }
 for(let q=0;q<4;q++){
  const cam=camera(height,q),caps=[]
  otherDecks({cam,s:5,P:{},visible:(x,y)=>Math.hypot(x-g.x,y-g.y)<1,
   point:(x,y,z=0,base=height(x,y))=>[x,y,z+(base-329)*.68/.89],line:()=>{},
   poly:ps=>{if(ps.every(p=>Math.abs(p[2]-target)<.001)&&ps.some(p=>local(p)[1]<-g.b+.01)&&ps.some(p=>local(p)[1]>g.b-.01))caps.push(ps)}})
  assert.equal(caps.length,1)
  assert.ok(caps[0].every(p=>cam.proj(...p,329).every(Number.isFinite)))
 }
})
