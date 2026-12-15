import test from 'node:test'
import assert from 'node:assert/strict'
import {parkingOccupancy,stationParkingRows,depotBuses} from '../src/vehicle-life.js'
import {pedestrianClearance} from '../src/pedestrian-space.js'
test('station and residential parking have opposite daily occupancy',()=>{
 const estate={occupancy:.90,residentialParking:true},station={occupancy:.90,stationParking:true}
 assert.equal(parkingOccupancy(estate,22),true)
 assert.equal(parkingOccupancy(estate,12),false)
 assert.equal(parkingOccupancy(station,12),true)
 assert.equal(parkingOccupancy(station,22),false)
 assert.equal(stationParkingRows.length,4)
 assert.equal(depotBuses({buildings:[]}).length,3)
})
test('forest trunks and walls outside the square are collision obstacles',()=>{
 const c=pedestrianClearance({forestPoints:[[700,700]],lines:[{k:'wall',pts:[[800,800],[820,800]]}]})
 assert.equal(c.safe([700,700],.48),false)
 assert.equal(c.safe([810,800],.48),false)
 assert.equal(c.safe([710,710],.48),true)
})
