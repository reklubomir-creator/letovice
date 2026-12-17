import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {correctedAddresses} from '../src/address-corrections.js'
import {cityData,camera,pointIn} from '../src/geo.js'
import {makeSearch} from '../src/places.js'
const json=name=>JSON.parse(readFileSync('data/'+name+'.json','utf8'))
test('Družstevní swaps entrance points 4 and 8 only, never swaps full identities',()=>{
 const index=json('search'),original=index.addresses,corrected=correctedAddresses(original)
 assert.deepEqual(correctedAddresses(corrected),corrected)
 const a=original.filter((r,i)=>r!==corrected[i]);assert.equal(a.length,2)
 const city=cityData(json('city'),json('square')),search=makeSearch(city,index)
 const building=city.buildings.find(b=>b.id===282549742)
 for(const [number,x,y] of [[4,795.3,161.1],[6,780.4,162.9],[8,766.3,165.5]]){
  const name='Družstevní 865/'+number,p=search.addrs.find(p=>p.name===name)
  assert.deepEqual([p.x,p.y],[x,y])
  assert.ok(pointIn([x,y],building.rings[0]))
  assert.equal(search.lookup(building.id,x,y,14).name,name)
  assert.equal(search.search(name)[0].name,name)
  for(let q=0;q<4;q+=1/18){const cam=camera(()=>329,q),uv=cam.proj(x,y);const [X,Y]=cam.inverse(...uv);assert.ok(Math.hypot(X-x,Y-y)<.01)}
 }
 assert.deepEqual(original.find(r=>r[0]==='Družstevní'&&r[1]==='865/8').slice(3),[7953,1611])
})
