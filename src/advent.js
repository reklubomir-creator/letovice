export {windows} from './advent-windows.js'
const fileName=/^[-_a-z0-9]+\.(jpg|webp|png)$/i
// Christmas Eve noon in Europe/Prague (CET, UTC+01:00).
const publicAt=Date.parse('2026-12-24T12:00:00+01:00')
export const adventPublic=(now=new Date())=>now.getTime()>=publicAt
export const adventAccess=(password,now=new Date())=>adventPublic(now)||password==='2026'
export function calendar(entries,addresses){
 const days=new Map()
 for(const item of entries){
  const found=addresses.filter(p=>p.name===item.address&&(!item.part||item.part===p.sub))
  if(found.length!==1||!Number.isInteger(item.day)||item.day<1||item.day>24||days.has(item.day)||!fileName.test(item.photo)||(item.hint!=null&&!fileName.test(item.hint))||!item.alt)throw Error('Zkontroluj adventní okno '+item.day)
  days.set(item.day,{...item,house:found[0]})
 }
 return days
}
