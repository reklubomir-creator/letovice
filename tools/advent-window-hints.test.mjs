import test from 'node:test'
import assert from 'node:assert/strict'
import {accessSync,readFileSync} from 'node:fs'
import {windowHintImages,windowHintImage} from '../src/advent-window-hints.js'
test('released graphics belong only to the numbered Advent windows, not the play card',()=>{
 assert.equal(windowHintImage(20),'./card-clues/20.webp')
 assert.equal(windowHintImage(16,{hint:'16-napoveda.jpg'}),'./okna/16-napoveda.jpg')
 assert.equal(windowHintImage(21,{hintUrl:'https://example.test/21.jpg'}),'https://example.test/21.jpg')
 assert.equal(windowHintImage(21),null)
 for(const day of [...Array.from({length:15},(_,i)=>i+1),17,18,19]){
  assert.equal(windowHintImage(day),'./card-clues/'+day+'.webp')
 }
 for(const [day,url] of Object.entries(windowHintImages)){
  assert.equal(url,'./card-clues/'+day+'.webp')
  accessSync(new URL('../src/'+url,import.meta.url))
 }
 assert.doesNotMatch(readFileSync('src/advent-play-card.js','utf8'),/cardClueImages|windowHintImage|card-clues\//)
})
