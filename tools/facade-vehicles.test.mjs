import test from 'node:test'
import assert from 'node:assert/strict'
import {apartmentFacadeLayout} from '../src/buildings.js'
import {livery} from '../src/livery.js'
test('long apartment walls share entrance axes and cover their full length',()=>{
 const b={id:123456,rings:[[[0,0],[51,0],[51,12],[0,12]]],profile:{subtype:'slab'}}
 const a=apartmentFacadeLayout(b,0),c=apartmentFacadeLayout(b,2)
 assert.equal(a.doors.length,3);assert.equal(c.doors.length,3)
 assert.ok(a.doors.every((x,i)=>Math.abs(x+c.doors[i]-1)<1e-8))
 assert.equal(a.windows.length,c.windows.length)
 assert.ok(a.windows.length>=18&&a.windows[0]<.05&&a.windows.at(-1)>.95)
 for(const j of [1,3]){const end=apartmentFacadeLayout(b,j);assert.ok(end.blank);assert.deepEqual(end.windows,[])}
})
test('segmented slab wall keeps common grid and does not invent extra doors',()=>{
 const b={id:123456,rings:[[[0,0],[20,0],[51,0],[51,12],[0,12]]],profile:{subtype:'slab'}}
 const a=apartmentFacadeLayout(b,0),c=apartmentFacadeLayout(b,1),d=apartmentFacadeLayout(b,3)
 assert.equal(a.doors.length+c.doors.length,d.doors.length)
})
test('S2 Moravia has red front and doors, R19 keeps blue scheme',()=>{
 assert.equal(livery({line:'S2'}).nose,'#c9283c')
 assert.equal(livery({line:'S2'}).door,'#cb243a')
 assert.equal(livery({line:'R19'}).stripe,'#1767a8')
})

test('mapped slab ends are windowless even with a long gable and known entrances',()=>{
 const b={id:849119749,rings:[[[0,0],[60,0],[60,20],[0,20]]],profile:{subtype:'slab'}}
 for(const j of [1,3]){const e=apartmentFacadeLayout(b,j);assert.equal(e.blank,true);assert.deepEqual(e.windows,[])}
})
