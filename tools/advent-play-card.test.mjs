import test from 'node:test'
import assert from 'node:assert/strict'
import {cardSpots,cardNumbers,cardWidth,cardHeight,cardStore,cardKey,cleanCard,changeCard} from '../src/advent-play-card.js'

test('all 24 positions are distinct and in the original map bounds; 24 is fixed',()=>{
 assert.equal(cardSpots.length,24)
 assert.deepEqual(cardSpots.filter(p=>p.fixed).map(p=>p.fixed),[24])
 assert.equal(new Set(cardSpots.map(p=>p.id)).size,24)
 assert.equal(cardNumbers.length,23)
 for(const a of cardSpots){
  assert.ok(a.x0>=0&&a.x1<=cardWidth&&a.y0>=0&&a.y1<=cardHeight)
  assert.ok(a.x1>a.x0&&a.y1>a.y0)
  assert.ok(!cardSpots.some(b=>a!==b&&a.x0<b.x1&&a.x1>b.x0&&a.y0<b.y1&&a.y1>b.y0))
 }
})
test('only handwritten numbers can be moved, deleted, or replaced, never duplicated',()=>{
 assert.deepEqual(cleanCard({1:23,2:23,3:-1,4:'8',9:12,73:5}),{1:23})
 const a=changeCard({},'1',4)
 assert.deepEqual(changeCard(a,'5',4),a)
 assert.deepEqual(changeCard(a,'9',5),a)
 assert.deepEqual(changeCard(a,'1',24),a)
 assert.deepEqual(changeCard(a,'1',6),{1:6})
 assert.deepEqual(changeCard(a,'1',null),{})
})
test('the card round-trips, resets only its own key, and handles denied local storage',()=>{
 const mem=new Map([['another-feature','keep']])
 const provide=()=>({setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)??null,removeItem:k=>mem.delete(k)})
 const first=cardStore(provide);first.update('1',3)
 assert.deepEqual(cardStore(provide).state,{1:3})
 assert.equal(mem.get(cardKey),'{"1":3}')
 first.clear()
 assert.deepEqual(cardStore(provide).state,{})
 assert.equal(mem.get('another-feature'),'keep')
 const blocked=cardStore(()=>{throw Error('disabled')});blocked.update('2',10)
 assert.equal(blocked.available,false)
 assert.deepEqual(blocked.state,{2:10})
})

test('verified clues use publication numbers and preserve separate verses',async()=>{
 const {cardClues,clueSource}=await import('../src/advent-play-clues.js')
 const days=Object.keys(cardClues).map(Number)
 assert.equal(days.length,24)
 assert.deepEqual(days,Array.from({length:days.length},(_,i)=>i+1))
 assert.ok(Object.values(cardClues).every(text=>typeof text==='string'&&text.includes('\n')))
 assert.match(cardClues[1],/budova má strany čtyři/)
 assert.match(cardClues[16],/ze strany severní/)
 assert.match(cardClues[19],/Na straně opačné/)
 assert.match(cardClues[20],/Litomyšli[\s\S]*\n\nS písní na rtu/)
 assert.equal(clueSource,'https://www.facebook.com/letovicky.adventni.kalendar')
})

test('recorded numbers remain marked and their published clues stay readable after reload',async()=>{
 const {cardClueSlots}=await import('../src/advent-play-card.js')
 const memory=new Map()
 const io=()=>({getItem:key=>memory.get(key),setItem:(key,value)=>memory.set(key,value),removeItem:key=>memory.delete(key)})
 const card=cardStore(io)
 const id=cardSpots.find(p=>!p.fixed).id
 const view=store=>cardClueSlots(store.state,Date.UTC(2026,11,19))
 const original=view(card)[7]
 assert.equal(original.recorded,false)
 assert.equal(original.status,'ready')
 assert.ok(original.text)
 card.update(id,8)
 assert.equal(view(card).filter(entry=>entry.status==='ready').length,19)
 assert.deepEqual(view(cardStore(io))[7],{...original,recorded:true})
 card.update(id,19)
 assert.deepEqual(view(card)[7],original)
 assert.equal(view(card)[18].recorded,true)
 assert.equal(view(card)[18].status,'ready')
 card.update(id,null)
 assert.ok(view(card).every(entry=>!entry.recorded))
})

test('24 clue tiles respect the Czech midnight boundary and missing source content',async()=>{
 const {cardClueSlots}=await import('../src/advent-play-card.js')
 const before=Date.UTC(2026,11,19,22,59,59,999),midnight=before+1
 assert.equal(cardClueSlots({},before).length,24)
 assert.equal(cardClueSlots({},before)[18].status,'ready')
 assert.equal(cardClueSlots({},before)[19].status,'locked')
 assert.equal(cardClueSlots({},midnight)[19].status,'ready')
 assert.equal(cardClueSlots({},midnight)[23].status,'locked')
 const example={20:'Testovací text, nikoli zveřejněná nápověda.'}
 assert.equal(cardClueSlots({},before,example)[19].text,null)
 assert.equal(cardClueSlots({},midnight,example)[19].text,example[20])
 assert.deepEqual(cardClueSlots({1:20},before,example)[19],{number:20,status:'locked',recorded:true,text:null})
 assert.deepEqual(cardClueSlots({1:20},midnight,example)[19],{number:20,status:'ready',recorded:true,text:example[20]})
 assert.deepEqual(cardClueSlots({1:20},midnight,{})[19],{number:20,status:'missing',recorded:true,text:null})
 const twentyFirst=Date.UTC(2026,11,20,23)
 assert.equal(cardClueSlots({},twentyFirst-1)[20].status,'locked')
 assert.equal(cardClueSlots({},twentyFirst)[20].text,'Na stejné ulici zůstaň co včera,\ni dnes tam hledej světlo za večera.')
 const twentySecond=Date.UTC(2026,11,21,23)
 assert.equal(cardClueSlots({},twentySecond-1)[21].status,'locked')
 assert.equal(cardClueSlots({},twentySecond)[21].text,'Na klondajku zůstaň, nikam neutíkej,\nv jeho bočních ulicích dobře se dívej.')
 const twentyThird=Date.UTC(2026,11,22,23)
 assert.equal(cardClueSlots({},twentyThird-1)[22].status,'locked')
 assert.equal(cardClueSlots({},twentyThird)[22].text,'Z klondajku směrem dolů cesta vede,\npo místním novináři jméno nese.\n\nKdyž z kopce ke kruháči půjdeš,\npak předposlední číslo najdeš.')
 const christmasMidnight=Date.UTC(2026,11,23,23),fixture={24:'Testovací text, bez skutečné nápovědy.'}
 assert.equal(cardClueSlots({},christmasMidnight-1)[23].status,'locked')
 assert.equal(cardClueSlots({},christmasMidnight)[23].status,'ready')
 assert.match(cardClueSlots({},christmasMidnight)[23].text,/V poledne pravé, pod vánoční strom/)
 assert.equal(cardClueSlots({},christmasMidnight-1,fixture)[23].status,'locked')
 assert.equal(cardClueSlots({},christmasMidnight,fixture)[23].text,fixture[24])
 assert.equal(cardClueSlots({},christmasMidnight,{})[23].status,'missing')
 assert.equal(cardClueSlots({},Date.UTC(2026,11,24,7)).filter(x=>x.status==='ready').length,24)
 assert.equal(cardClueSlots({},Date.UTC(2027,0,1))[0].status,'ready')
})

test('the public Jiráskova correction keeps the same writable position ID and does not overlap its neighbor',async()=>{
 const {cardMove}=await import('../src/advent-play-card.js')
 const spot=cardSpots.find(p=>p.id===cardMove.id),neighbor=cardSpots.find(p=>p.id==='21')
 assert.deepEqual([spot.x0,spot.y0,spot.x1,spot.y1],cardMove.next)
 assert.deepEqual([(spot.x0+spot.x1)/2,(spot.y0+spot.y1)/2],[819,828])
 assert.ok(spot.y0>neighbor.y1)
 assert.deepEqual(cleanCard({22:15,21:6}),{22:15,21:6})
 assert.ok(!cardSpots.some(p=>p.x0===cardMove.previous[0]&&p.y0===cardMove.previous[1]))
})

test('the first map view fits all 24 corners in short and tall viewports',async()=>{
 const {fitCardMap}=await import('../src/advent-play-card.js')
 for(const [w,h] of [[288,130],[360,280],[630,510],[120,400],[1300,85]]){
  const {boardWidth,scrollTop}=fitCardMap(w,h),scale=boardWidth/cardWidth
  assert.ok(boardWidth<=w)
  for(const p of cardSpots){
   assert.ok(p.y0*scale>=scrollTop)
   assert.ok(p.y1*scale<=scrollTop+h)
  }
 }
})

test('number entry follows the same clue availability as the hint calendar',async()=>{
 const {cardClueStatus,cardPickDelay}=await import('../src/advent-play-card.js')
 const e=Date.UTC(2026,11,19,23),clues={20:'Published on the morning of day 20.'}
 assert.equal(cardClueStatus(20,e-1,clues),'locked')
 assert.equal(cardClueStatus(20,e,clues),'ready')
 assert.equal(cardClueStatus(20,e),'ready')
 assert.equal(cardClueStatus(19,e),'ready')
 assert.equal(cardClueStatus(20,e,{20:'  '}),'missing')
 assert.ok(cardPickDelay>=350&&cardPickDelay<=600)
 assert.deepEqual(cleanCard({1:23}),{1:23}) // Never erase a previous user's marks.
})
