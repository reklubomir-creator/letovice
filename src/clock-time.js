// All clocks depict the real time in Letovice, independent of the viewer's locale.
const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
export function clockHands(epochMinute=Math.floor(Date.now()/60000)){
 const parts=formatter.formatToParts(new Date(epochMinute*60000))
 const hour=Number(parts.find(p=>p.type==='hour').value),minute=Number(parts.find(p=>p.type==='minute').value)
 const h=(hour%12+minute/60)*Math.PI/6,m=minute*Math.PI/30
 return {hour,minute,short:[Math.sin(h)*.47,Math.cos(h)*.47],long:[Math.sin(m)*.69,Math.cos(m)*.69]}
}
