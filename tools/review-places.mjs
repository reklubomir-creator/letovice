// Run after a build. No network requests. Resolve each issue manually, retain tombstones.
import {readFileSync as read} from 'node:fs'
import {cityData} from '../src/geo.js'
import {prepareOsmPlaces} from '../src/osm-places.js'
import {places} from '../src/places.js'
import {register} from '../src/place-register.js'
const load=f=>JSON.parse(read('dist/data/'+f+'.json'))
const {all,businesses}=prepareOsmPlaces(cityData(load('city'),load('square')),load('building-attributes').places,places,register)
const entries=all.flatMap(p=>p.registry?[p.registry]:[]).concat(register.filter(r=>['moved','closed'].includes(r.status)))
const pending=entries.filter(r=>r.status==='unverified'||r.status==='confirmed'&&Date.now()-Date.parse(r.checked)>90*86400000).map(r=>r.id)
console.log(JSON.stringify({businesses,pending,entries},null,2))
