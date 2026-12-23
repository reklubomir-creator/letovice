import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {cityData} from '../src/geo.js';import {buildingProfile,roofGeometry,manualBuildingProfile} from '../src/building-types.js';
import {rekreacniBlocks,rekreacniFronts,paintRekreacniFacade} from '../src/rekreacni-apartments.js';
const raw=JSON.parse(fs.readFileSync('data/city.json'));const c=cityData(raw,JSON.parse(fs.readFileSync('data/square.json')));
test('Six address-matched structures are apartment blocks, retaining actual footprint and horizontal roof',()=>{
 assert.equal(rekreacniBlocks.size,6);for(const [id,r] of rekreacniBlocks){const b=c.buildings.find(o=>o.id===id);assert.ok(b);assert.ok(manualBuildingProfile(id));const p=buildingProfile(b);assert.equal(p.kind,'apartments');assert.equal(p.levels,r.levels);assert.deepEqual(roofGeometry({...b,osm:{}}),[]);assert.deepEqual(b.rings[0].flat(),raw.buildings.find(o=>o[0]===id)[3][0].map(v=>v/10))}
 assert.equal(rekreacniBlocks.get(394959521).registryLevels,4);assert.equal(rekreacniBlocks.get(394959521).levels,3);assert.equal(rekreacniBlocks.get(394959487).levels,2)
});
test('186/209 garage level and two balcony levels use matching western wing faces',()=>{
 const b=c.buildings.find(o=>o.id===394959521);const r=b.rings[0];for(const [j,color] of rekreacniFronts){assert.ok(r[j][1]>r[(j+1)%r.length][1]);const boxes=[];let ctx={s:2,P:{shadow:'#232326'},box(...args){boxes.push(args)},c:{save(){},clip(){},restore(){}},path(){}};assert.equal(paintRekreacniFacade(ctx,b,{j,len:15,outline:[]},{L:30,h:20,shade:0}),true);assert.ok(boxes.length>35);assert.ok(boxes.every(([x,y,w,d])=>x>=0&&x+w<=30.001&&y>=-20.001&&y+d<=.001));assert.ok(boxes.some(z=>z[4]===color))}
});
