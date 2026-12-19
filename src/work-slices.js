// Keep large background preparations out of the paint callback. Safari
// versions without requestIdleCallback still yield to other tasks.
const idle=fn=>typeof globalThis.requestIdleCallback==='function'
 ?globalThis.requestIdleCallback(fn,{timeout:80}):setTimeout(fn,16)
export function runSlices(iterator,done,{enqueue=idle,now=()=>performance.now(),limit=5}={}){
 let missed=0
 function slice(deadline){
  const budget=Math.min(limit,deadline&&!deadline.didTimeout?deadline.timeRemaining():limit)
  if(budget<1&&++missed<3){enqueue(slice);return}
  // When the browser offers only tiny idle slots, finish one atomic step.
  missed=0
  const end=now()+budget
  do{
   const next=iterator.next()
   if(next.done){done(next.value);return}
  }while(now()<end)
  enqueue(slice)
 }
 enqueue(slice)
}
