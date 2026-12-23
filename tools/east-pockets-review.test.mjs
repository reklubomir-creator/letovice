import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {cityData,pointIn} from '../src/geo.js';import {eastPocketReview} from '../src/east-pockets-review.js';import {reviewFlatRoofs,streetPatchSections} from '../src/trebetin-review.js';import {westStreetAuditRoofs} from '../src/west-street-audit.js';
const raw=JSON.parse(fs.readFileSync('data/city.json')),city=cityData(raw,JSON.parse(fs.readFileSync('data/square.json')));
const dist=(p,a,b)=>{let dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
test('Ten east-town gaps are separate and use only existing road axes',()=>{
 assert.equal(eastPocketReview.length,10);assert.equal(new Set(eastPocketReview.map(s=>s.name)).size,10);
 assert.equal(streetPatchSections.filter(s=>eastPocketReview.includes(s)).length,10);
 for(let s of eastPocketReview){assert.ok(s.roofTones.length>0&&s.trees.length>0);for(let id of s.roadIds){const l=city.lines.find(l=>l.id===id);assert.ok(l,id);assert.deepEqual(l.pts.flat(),raw.lines.find(r=>r[0]===id)[4].map(v=>v/10))}for(const z of s.surfaces)assert.ok(city.zones.find(q=>q.id===z.id)?.noAutoParking,z.id)}
});
test('New roof styles are unique, mapped, and western Na čtvrtkách row remains flat',()=>{
 const roofs=eastPocketReview.flatMap(s=>s.roofTones);assert.equal(new Set(roofs.map(([id])=>id)).size,roofs.length);
 for(const [id,tone] of roofs){assert.ok(city.buildings.some(b=>b.id===id));assert.equal(westStreetAuditRoofs.get(id),tone)}
 assert.deepEqual(eastPocketReview.flatMap(s=>s.flatRoofs??[]),[394959660,394959555,394959559,394959566]);for(const id of eastPocketReview.flatMap(s=>s.flatRoofs??[]))assert.ok(reviewFlatRoofs.has(id));
});
test('Observed crowns do not overlap an existing building or a mapped travel line',()=>{
 for(const [x,y,h] of eastPocketReview.flatMap(s=>s.trees)){const p=[x,y];assert.ok(!city.buildings.some(b=>x>b.b[0]&&x<b.b[2]&&y>b.b[1]&&y<b.b[3]&&pointIn(p,b.rings[0])),`${x},${y}`);assert.ok(!city.lines.some(l=>x>l.b[0]-15&&x<l.b[2]+15&&y>l.b[1]-15&&y<l.b[3]+15&&l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+h*.38)),`${x},${y}`)}
});

import {ctvrtkyWestRows,ctvrtkyRowSpecs,paintCtvrtkyWestRow} from '../src/na-ctvrtkach.js';
test('Street View confirms the four two-level red and salmon terraced fronts, with matching front edges',()=>{
 assert.equal(ctvrtkyWestRows.size,4);for(const [id,r] of ctvrtkyWestRows){assert.equal(ctvrtkyRowSpecs.get(id)[2],2);assert.equal(ctvrtkyRowSpecs.get(id)[0],r.wall);const b=city.buildings.find(o=>o.id===id);const a=b.rings[0][r.edge],q=b.rings[0][(r.edge+1)%b.rings[0].length];assert.ok((a[1]+q[1])/2>Math.max(...b.rings[0].map(p=>p[1]))-2);const boxes=[];let ctx={s:2,P:{shadow:'#232326'},box(...args){boxes.push(args)},c:{save(){},clip(){},restore(){}},path(){}};assert.equal(paintCtvrtkyWestRow(ctx,{id},{j:r.edge,outline:[]},{L:15,h:10,shade:.1}),true);assert.ok(boxes.length>16);assert.ok(boxes.every(([x,y,w,d])=>x>=0&&x+w<=15.001&&y<=0&&y+d<=.001));}
});
