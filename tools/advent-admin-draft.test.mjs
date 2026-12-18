import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateAdventDraft} from '../src/advent-admin-draft.js';
const addresses=[{name:'Družstevní 865/8',sub:'Letovice'}];
const draft={day:'16',address:' Družstevní 865/8 ',alt:'Okénko'};
test('normalizes a valid draft',()=>assert.deepEqual(validateAdventDraft(draft,addresses),{ok:true,draft:{day:16,address:'Družstevní 865/8',part:'Letovice',alt:'Okénko'}}));
test('rejects invalid day, address and description',()=>assert.equal(validateAdventDraft({day:25,address:'?',alt:''},addresses).ok,false));
test('rejects ambiguous address',()=>assert.equal(validateAdventDraft(draft,[...addresses,{name:'Družstevní 865/8',sub:'Other'}]).ok,false));
