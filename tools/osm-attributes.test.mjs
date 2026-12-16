import test from 'node:test'
import {execFileSync} from 'node:child_process'
test('OSM attribute sidecar preserves source tags and relation topology',()=>{
 execFileSync(process.platform==='win32'?'python':'python3',['tools/test_osm_attributes.py'],{stdio:'pipe'})
})
