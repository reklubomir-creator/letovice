// Zimní téma. Barevné přechody mají nezávislé odstíny pro sníh, zdivo i světla.
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]
export function mix(a,b,t){
 const [x,y,z]=rgb(a),[X,Y,Z]=rgb(b)
 return '#'+[x+(X-x)*t,y+(Y-y)*t,z+(Z-z)*t].map(c=>Math.round(c).toString(16).padStart(2,'0')).join('')
}
const winter={
 snow:['#f3f5ff','#ddd9fa','#9baedb'],ground:['#dfecfc','#b8bee6','#7288b6'],shade:['#aabde1','#828fc4','#424e7b'],
 bright:['#fffef7','#fff2ef','#d2ddff'],ice:['#b2d8e7','#82acdb','#577ab6'],shadow:['#566ca2','#423876','#1c234e'],
 field:['#dee6f7','#c5c6e7','#6978a5'],wood:['#9ab6d0','#788bb9','#394d76'],park:['#cde4ed','#a6b8d2','#6079a0'],
 road:['#9eacbf','#8388ad','#475777'],edge:['#7589a9','#636797','#303c65'],pave:['#d4d7e3','#b7aed3','#7282a4'],
 water:['#4a95c2','#3767a1','#153966'],water2:['#86c6dc','#729ecf','#345e99'],deep:['#26537a','#1c376d','#102444'],
 stone:['#a1959b','#877895','#474466'],wall:['#cabcb5','#b8959d','#756181'],bark:['#684039','#542f40','#37243e'],
 needle:['#285964','#234c59','#133147'],spruce:['#133942','#102d43','#071f36'],leaf:['#527972','#397372','#235367'],
 ink:['#43324a','#34223e','#191835'],dark:['#241d31','#21172e','#110e22'],gold:['#ffc348','#ffb438','#ffb041'],light:['#fff5b4','#fff4a8','#fff3ab']
}
export function palette(t){
 let o={t}
 for(let [k,[a,b,c]] of Object.entries(winter))o[k]=t<.5?mix(a,b,t*2):mix(b,c,t*2-1)
 return o
}
export function localLight(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',hourCycle:'h23',hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(now).map(x=>[x.type,+x.value]))
 const day=(Date.UTC(parts.year,parts.month-1,parts.day)-Date.UTC(parts.year,0,0))/86400000
 const angle=(day-81)*Math.PI*2/365,decl=.4091*Math.sin(angle),lat=.8648
 const eq=9.87*Math.sin(2*angle)-7.53*Math.cos(angle)-1.5*Math.sin(angle)
 const utcOfLocal=Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute)
 const offset=Math.round((utcOfLocal-now)/3600000)
 const hr=parts.hour+parts.minute/60-offset+(4*16.574+eq)/60
 const sinH=Math.sin(lat)*Math.sin(decl)+Math.cos(lat)*Math.cos(decl)*Math.cos((hr-12)*Math.PI/12)
 return Math.round(Math.max(0,Math.min(1,(.105-sinH)/.28))*40)/40
}
