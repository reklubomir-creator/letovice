import test from 'node:test'
import assert from 'node:assert/strict'
import {newTown50Review,latestMainTownReview,streetPatchSections,straniReview,northIndustrialReview,westGapReview,prazskaStredReview} from '../src/trebetin-review.js'
import {tylexHeatingStack} from '../src/strani-potucky-review.js'
import {byId} from '../src/places.js'
test('four independent five-section main-town review batches total twenty new distinct sections',()=>{
 for(const a of [straniReview,northIndustrialReview,westGapReview,prazskaStredReview])assert.equal(a.length,5)
 assert.equal(latestMainTownReview.length,20)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)).map(s=>s.name)).size,260)
 assert.equal(new Set(latestMainTownReview.map(s=>s.name)).size,20)
})
test('Tylex chimney preserves the single existing place ID and verified 82 metre height',()=>{
 assert.equal(tylexHeatingStack.id,11540140264);assert.equal(tylexHeatingStack.height,82)
 assert.deepEqual(byId.komin.ids,[tylexHeatingStack.id])
 assert.match(byId.komin.text,/82 metrů/)
})
