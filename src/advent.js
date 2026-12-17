export {windows} from './advent-windows.js'
const fileName=/^[-_a-z0-9]+\.(jpg|webp|png)$/i
export const adventPublic=(now=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)>='2026-12-24'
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
