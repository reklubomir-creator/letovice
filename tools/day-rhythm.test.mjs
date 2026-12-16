import test from 'node:test'
import assert from 'node:assert/strict'
import {activityTime,parkingRate,pickNightWindows,litWindow,windowRate} from '../src/day-rhythm.js'
import {parkingKind,parkingOccupancy,parkingCategory} from '../src/vehicle-life.js'
test('Prague time and manual preview are independent of device time zone',()=>{
 const minute=Date.parse('2026-12-16T04:30:00Z')/60000
 assert.equal(activityTime(minute).hour,5.5)
 assert.equal(activityTime(minute,'noc').hour,2)
 assert.equal(activityTime(minute,'den').hour,12)
 assert.equal(activityTime(minute,'vecer').hour,18)
})
test('Deep night has one to three stable apartment windows across the whole building',()=>{
 const keys=Array.from({length:80},(_,i)=>'0:'+i+':0')
 const night=pickNightWindows(55935885,keys)
 assert.ok(night.size>=1&&night.size<=3)
 assert.deepEqual(night,pickNightWindows(55935885,keys.slice().reverse()))
 const lit=keys.filter((k,i)=>litWindow(55935885,'apartments',0,i,0,{hour:2},1,night))
 assert.equal(lit.length,night.size)
 assert.ok(windowRate('house',2)<windowRate('house',19))
 assert.ok(windowRate('school',2)<windowRate('school',9))
})
test('Parking reflects use and changes gradually',()=>{
 assert.ok(parkingRate('residential',2)>.9)
 assert.ok(parkingRate('residential',12)<.5)
 assert.ok(parkingRate('station',9)>.9)
 assert.ok(parkingRate('station',2)<.15)
 assert.ok(parkingRate('retail',16)>.9)
 assert.ok(parkingRate('centre',17)>parkingRate('centre',8))
 assert.ok(Math.abs(parkingRate('station',8)-parkingRate('station',7+59/60))<.01)
 assert.ok(parkingRate('station',10,true)<parkingRate('station',10,false))
 assert.equal(parkingKind({lot:437497916}),'residential')
 assert.equal(parkingKind({x:34.6,y:-475.4}),'retail')
 assert.equal(parkingOccupancy({stationParking:true,occupancy:.8},10),true)
 assert.equal(parkingOccupancy({stationParking:true,occupancy:.8},2),false)
 assert.equal(parkingCategory({b:[400,400,410,410]},[{k:'house',b:[390,390,400,400]},{k:'residential',b:[420,400,430,410]}]),'residential')
})
