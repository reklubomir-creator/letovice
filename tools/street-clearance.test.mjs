import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {intersects,pointIn,camera,terrain,terrainRing} from '../src/geo.js'
import {prepareCity,segmentCross,transportDetails,isRoad} from '../src/topology.js'
import {slopeOutline} from '../src/buildings.js'
import {terminalStandOf} from '../src/square-stops.js'

const data=prepareCity(JSON.parse(read('data/city.json')),JSON.parse(read('data/square.json')))
const byId=id=>data.lines.find(l=>l.id===id)
const house=id=>data.buildings.find(b=>b.id===id)
const roads=data.lines.filter(l=>isRoad(l)||['rail','platform','busway'].includes(l.k))
const dist=([x,y],[a,b],[c,d])=>{
 const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)))
 return Math.hypot(x-a-t*u,y-b-t*v)
}
function gap(ring,l,closed=true){
 let min=Infinity
 for(let j=1;j<l.pts.length;j++)for(let i=0;i<ring.length-(closed?0:1);i++){
  const p=ring[i],q=ring[(i+1)%ring.length],a=l.pts[j-1],b=l.pts[j]
  if(segmentCross(p,q,a,b))return -l.w/2
  min=Math.min(min,dist(p,a,b),dist(q,a,b),dist(a,p,q),dist(b,p,q))
 }
 return min-l.w/2
}
test('Nádražní 167/6 retains a clear frontage and the full 6.4 m carriageway',()=>{
 const b=house(113988580),l=byId(283082965)
 assert.ok(pointIn([-138.8,-179.6],b.rings[0]))
 assert.ok(gap(b.rings[0],l)>5.5)
 const [p,q]=l.pts.slice(-2),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)
 for(let t=1;t<=30;t+=.25)for(const d of [-3.19,3.19]){
  const pt=[p[0]+(t*dx+d*dy)/L,p[1]+(t*dy-d*dx)/L]
  assert.ok(pointIn(pt,l.pavement[0][0])&&!pointIn(pt,b.rings[0]))
 }
})
test('Projected foundations follow the relief across every rotation',()=>{
 const height=terrain(read('data/relief.bin').buffer,read('data/valley.bin').buffer)
 const ring=house(113988580).rings[0],a=ring[4],b=ring[5]
 const base=Math.max(...ring.map(p=>height(...p)))
 const outline=slopeOutline(a,b,base,height,7,1).slice(0,-2)
 assert.ok(outline.length>5)
 for(let q=0;q<4;q+=.125){
  const cam=camera(height,q),u=cam.proj(...a,0,base),v=cam.proj(...b,0,base)
  for(const [x,y] of outline){
   const t=x/outline.at(-1)[0],p=a.map((n,i)=>n+t*(b[i]-n))
   assert.ok(Math.abs((u[1]+t*(v[1]-u[1])+y)-cam.proj(...p)[1])<1e-6)
  }
 }
 const edge=terrainRing(byId(283082965).pavement[0][0])
 assert.ok(edge.every((p,i)=>Math.hypot(p[0]-edge[(i+1)%edge.length][0],p[1]-edge[(i+1)%edge.length][1])<=4.001))
})
test('Walls clear road, rail and walking corridors, including side entrances',()=>{
 const walls=data.lines.filter(l=>l.k==='wall')
 assert.ok(walls.length>=66)
 for(const w of walls){
  const [x,y,X,Y]=w.b
  for(const l of roads)if(intersects([x-8,y-8,X+8,Y+8],l.b))
   assert.ok(gap(w.pts,l,false)>.5,'wall '+w.id+' by '+l.id)
 }
 for(const [building,access] of [[113989789,-113989790],[394959716,1049820432],[394959507,1049820432],[260571503,871719196]])
  assert.ok(gap(house(building).rings[0],byId(access))>.16)
 assert.ok(!byId(-55935891).cutouts)
 assert.ok(byId(1287059506).cutouts.some(b=>b.id===849119751))
})
test('Albína Krejčího garage doors stay clear of traffic and lamps',()=>{
 const lamps=transportDetails(data.lines,data.props,data.buildings,data.zones).lamps
 const row=data.buildings.filter(b=>b.x>640&&b.x<690&&b.y>110&&b.y<150&&b.k==='garage')
 assert.ok(row.length>=12)
 for(const b of row){
  assert.ok(gap(b.rings[0],byId(36932445))>1.3)
  for(const {p} of lamps)if(Math.hypot(b.x-p[0],b.y-p[1])<12)
   for(const [i,a] of b.rings[0].entries())assert.ok(dist(p,a,b.rings[0][(i+1)%b.rings[0].length])>=4)
 }
})
test('Terminal posts, shelters and boarding sides match the station layout',()=>{
 const posts=data.props.filter(p=>p[0]==='bus_stop'&&p[4]>=101).sort((a,b)=>a[4]-b[4])
 assert.equal(posts.length,12)
 const [ten,eleven,twelve]=posts.slice(9)
 assert.ok(ten[1]>-205&&ten[2]<-1110)
 assert.ok(eleven[1]>-218&&Math.abs(eleven[2]+1080)<1)
 assert.ok(twelve[1]<-214&&Math.abs(twelve[2]+1018)<1)
 for(const [,x,y] of posts)for(const l of roads)if(intersects([x-8,y-8,x+8,y+8],l.b))
  assert.ok(gap([[x,y]],l)>.2)
 for(const {roof} of data.terminalShelters)for(const id of [985142067,985142069,985142070])
  assert.ok(gap(roof,byId(id))>0)
 assert.equal(terminalStandOf('U12736Z4'),111)
 assert.equal(terminalStandOf('U12736Z14'),112)
 assert.equal(terminalStandOf('U12736Z50'),undefined)
})
