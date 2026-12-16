import test from 'node:test'
import assert from 'node:assert/strict'
import {compactPlaces} from './osm-places-data.mjs'
import {prepareOsmPlaces,safeWebsite,formatHours} from '../src/osm-places.js'
import {makeSearch} from '../src/places.js'
import {wgs,bounds} from '../src/geo.js'
test('extract public named establishments and exclude unrelated features',()=>{
 const node={1:{coord:wgs([100,100]),tags:{shop:'bakery',name:'Pekárna Test',opening_hours:'Mo-Fr 07:00-17:00',website:'https://example.org',phone:'123'}},2:{coord:wgs([101,100]),tags:{amenity:'bench',name:'Lavička'}},3:{coord:wgs([102,100]),tags:{shop:'vacant',name:'Uzavřeno'}},4:{coord:wgs([103,100]),tags:{office:'company',name:'Private',access:'private'}}}
 const out=compactPlaces({node})
 assert.equal(out.length,1);assert.equal(out[0].tags.opening_hours,'Mo-Fr 07:00-17:00')
 assert.equal(out[0].tags.phone,undefined)
 assert.equal(out[0].id,'osm-node-1')
})
test('links allow only ordinary web URLs',()=>{
 assert.equal(safeWebsite('javascript:alert(1)'),null)
 assert.equal(safeWebsite('https://user:pass@example.org'),null)
 assert.equal(safeWebsite('https://example.org;https://other.org'),null)
 assert.equal(safeWebsite('www.example.org'),'https://www.example.org/')
 assert.equal(safeWebsite('https://example.org/path'),'https://example.org/path')
})
test('manual geometry and multiple businesses in the same building',()=>{
 const ring=[[100,100],[120,100],[120,120],[100,120]]
 const data={lines:[],zones:[],buildings:[{id:42,rings:[ring],b:bounds(ring)}]}
 const source=[{id:'osm-node-1',kind:'shop',category:'bakery',coord:wgs([105,105]),tags:{name:'Pekárna Test',opening_hours:'24/7'}},{id:'osm-node-2',kind:'amenity',category:'cafe',coord:wgs([110,110]),tags:{name:'Kavárna Test',website:'https://example.org'}}]
 const manual=[{id:'manual',name:'Pekárna Test',x:101,y:101,ids:[42],text:'ruční popis'}]
 const catalog=prepareOsmPlaces(data,source,manual)
 assert.equal(catalog.all.length,2)
 assert.equal(catalog.all[0].x,101);assert.equal(catalog.all[0].text,'ruční popis')
 assert.equal(catalog.all[0].osm.hours,'24/7')
 assert.equal(catalog.byBuilding.get(42).length,2)
 const search=makeSearch(data,{addresses:[],villages:[]},source)
 assert.equal(search.search('Kavárna Test')[0].id,'osm-node-2')
 assert.equal(search.lookup(42,105,105,8).related.length,2)
 assert.equal(search.catalog.byId.get('osm-node-1').osm.hours,'24/7')
})

test('opening hours are displayed without inventing live status',()=>{
 assert.equal(formatHours('Mo-Fr 07:00-17:00; PH off'),'Po-Pá 07:00-17:00; PH off')
 assert.equal(formatHours('24/7'),'Nonstop (24/7)')
 assert.equal(formatHours(null),'V OSM není uvedena.')
})
