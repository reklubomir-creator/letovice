import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {northGap50Review as sections,northGap50Styles,northGapRoofLights,northGapRoofRing} from '../src/north-gap-50-review.js'
import {streetPatchSections,reviewSurfaces} from '../src/trebetin-review.js'
import {cityData,pointIn} from '../src/geo.js'
const raw=JSON.parse(fs.readFileSync('data/city.json')),c=cityData(raw,JSON.parse(fs.readFileSync('data/square.json')))
const gap=(p,a,b)=>{let [x,y]=p,dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
test('Ten distinct northern built-up areas preserve road axes and have verified roof records',()=>{
 assert.equal(sections.length,10)
 assert.equal(new Set(sections.map(s=>s.name)).size,10)
 const roofIds=sections.flatMap(s=>s.roofTones.map(([id])=>id)); assert.equal(new Set(roofIds).size,roofIds.length)
 for(const s of sections){assert.ok(streetPatchSections.includes(s));assert.ok(s.roofTones.length>=2);for(const id of s.roadIds){const l=c.lines.find(q=>q.id===id);assert.ok(l&&raw.lines.some(q=>q[0]===id)); assert.ok(!s.widths&&!s.roadAxes&&!s.lightRoadSpans)}for(const [id]of s.roofTones)assert.ok(c.buildings.some(b=>b.id===id));for(const p of s.surfaces){assert.ok(reviewSurfaces.some(q=>q.id===p.id));assert.ok(c.zones.find(q=>q.id===p.id)?.noAutoParking)}}
})
test('Reviewed trees have clear centers away from roads, railway and building envelopes',()=>{
 const roadKinds=['motorway','primary','secondary','tertiary','residential','service','unclassified','living_street','track','footway','path','rail','river','stream']
 for(const s of sections)for(const t of s.trees){const [x,y,h]=t;assert.ok(!c.buildings.some(b=>x>=b.b[0]&&x<=b.b[2]&&y>=b.b[1]&&y<=b.b[3]&&pointIn(t,b.rings[0])),t);assert.ok(!c.lines.filter(l=>roadKinds.includes(l.k)&&x>l.b[0]-15&&x<l.b[2]+15&&y>l.b[1]-15&&y<l.b[3]+15).some(l=>l.pts.slice(1).some((q,i)=>gap(t,l.pts[i],q)<l.w/2+h*.35)),t)}
})

test('Visible warehouse skylights stay entirely inside their roof outline',()=>{ for(const [id,lights]of northGapRoofLights){const footprint=c.buildings.find(o=>o.id===id).rings[0]; for(const r of lights)assert.ok(northGapRoofRing(r).every(p=>pointIn(p,footprint)),[id,r]);assert.ok(northGap50Styles.some(([i,s])=>i===id&&s[4]==='utility'))}})

test('Stavebniny SKB pallet stacks are outside traffic lanes and building footprints',async()=>{
 const {skbStacks,skbStackRing}=await import('../src/north-gap-50-review.js')
 assert.ok(skbStacks.length>=35)
 const roadKinds=['motorway','primary','secondary','tertiary','residential','service','unclassified','living_street','track','footway','path','rail']
 for(const o of skbStacks){const ring=skbStackRing(o);for(const q of ring){assert.ok(!c.buildings.some(b=>q[0]>=b.b[0]&&q[0]<=b.b[2]&&q[1]>=b.b[1]&&q[1]<=b.b[3]&&pointIn(q,b.rings[0])),JSON.stringify(o));assert.ok(!c.lines.filter(l=>roadKinds.includes(l.k)&&q[0]>l.b[0]-10&&q[0]<l.b[2]+10&&q[1]>l.b[1]-10&&q[1]<l.b[3]+10).some(l=>l.pts.slice(1).some((b,i)=>gap(q,l.pts[i],b)<l.w/2)),JSON.stringify(o))}}
})
