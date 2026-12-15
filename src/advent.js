// Zveřejnit až po souhlasu s publikací fotografie i polohy domu.
// Každá položka má day (1–24), address (přesný název), photo (soubor), alt.
export const windows=[]
export function calendar(entries,addresses){
 const days=new Map()
 for(const item of entries){
  const found=addresses.filter(p=>p.name===item.address&&(!item.part||item.part===p.sub))
  if(found.length!==1||!Number.isInteger(item.day)||item.day<1||item.day>24||days.has(item.day)||!/^[-_a-z0-9]+\.(jpg|webp|png)$/i.test(item.photo)||!item.alt)throw Error('Zkontroluj adventní okno '+item.day)
  days.set(item.day,{...item,house:found[0]})
 }
 return days
}
