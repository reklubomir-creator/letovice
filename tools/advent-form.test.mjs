import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkAdventForm, checkAdventPhotos, indexAdventAddresses, searchAdventAddresses} from './advent-form/model.js';

const {addresses: rows} = JSON.parse(readFileSync(new URL('../data/search.json', import.meta.url)));
const addresses = indexAdventAddresses(rows);
const exact = searchAdventAddresses(addresses, 'druzstevni 865 /8')[0];

test('finds the existing Družstevní address first, with or without diacritics', () => {
  assert.equal(exact.name, 'Družstevní 865/8');
  assert.equal(exact.sub, 'Letovice');
  assert.equal(searchAdventAddresses(addresses, 'Družstevní 865/8')[0].id, exact.id);
  assert.deepEqual(searchAdventAddresses(addresses, ''), []);
  assert.equal(searchAdventAddresses(addresses, 'Letovice', 5).length, 5);
});

test('maps address from the selected ID and applies existing draft validation', () => {
  assert.deepEqual(checkAdventForm({day:'16', addressId:exact.id, alt:' Hvězda '}, addresses),
    {ok:true, draft:{day:16, address:'Družstevní 865/8', part:'Letovice', alt:'Hvězda'}});
  const invalid = checkAdventForm({day:'0', addressId:'?', alt:''}, addresses);
  assert.deepEqual(Object.keys(invalid.errors), ['day','address','alt']);
});

test('parts use the same labels as the map, including places without a street', () => {
  assert.deepEqual(indexAdventAddresses([['', '12', 'Kochov', 0, 0]]).map(({name,sub}) => ({name,sub})),
    [{name:'Kochov 12',sub:'Letovice · Kochov'}]);
});

test('photos are optional and only accepted in supported formats and sizes', () => {
  const valid = {type:'image/jpeg', size:10_000_000};
  assert.equal(checkAdventPhotos([]), '');
  assert.equal(checkAdventPhotos([valid, {...valid,type:'image/png'}, {...valid,type:'image/webp'},valid]), '');
  for (const files of [[{type:'image/gif',size:1}], Array(5).fill(valid),
    [{...valid,size:0}],[{...valid,size:10_000_001}]]) assert.ok(checkAdventPhotos(files));
});
