// Approximate liveries, not a claim about a particular assigned vehicle.
const operators={
 '254':'ČSAD Tišnov / ZDAR','255':'ČSAD Tišnov / ZDAR','271':'ČSAD Tišnov / DOPAZ','272':'ČSAD Tišnov / DOPAZ','273':'ČSAD Tišnov','274':'ČSAD Tišnov','275':'ČSAD Tišnov / ZDAR','276':'ČSAD Tišnov','277':'ČSAD Tišnov'
}
export function livery(run,mode){
 const line=String(run?.line||''),operator=run?.operator||operators[line]||(['S2','S22','R19'].includes(line)?'České dráhy':'')
 // Regional IDS JMK bus paint, not a claim about a specific dispatched bus.
 // https://www.idsjmk.cz/a/novavozidla.html
 if(mode==='bus'&&(run?.scheduleSource==='IDS JMK'||operators[line]||!run)){
  return {base:'#f0f0ee',stripe:'#c9233b',lower:'#aeb6bd',roof:'#c9233b',upper:'#343e48',door:'#394653',nose:'#e8e9e9',mark:'#27568e',operator}
 }
 if(/regiojet/i.test(operator))return {base:'#f5cf25',stripe:'#24252b',lower:'#e3ae19',roof:'#dddddb',upper:'#30343d',operator}
 if(/leo express/i.test(operator))return {base:'#252930',stripe:'#c99235',lower:'#181c21',roof:'#33363a',upper:'#d9b469',operator}
 if(run?.category==='rj'&&/öbb|austrian/i.test(operator))return {base:'#c5303b',stripe:'#ecebe4',lower:'#631e29',roof:'#6f7376',upper:'#34383d',operator}
 if(run?.category==='rj'||['EC','IC','Ex','R'].includes(run?.category)&&run?.scheduleSource==='CZPTT')return {base:'#d6e5ec',stripe:'#1f6194',lower:'#2d4865',roof:'#a4abb2',upper:'#233a55',operator}
 if(/arriva/i.test(operator))return {base:'#f1f3eb',stripe:'#058c89',lower:'#087e80',roof:'#d2d9d7',upper:'#233a43',operator}
 if(line==='S2')return {base:'#f0f0eb',stripe:'#c91f32',lower:'#aeb6bd',roof:'#c8ced2',upper:'#303b45',door:'#cb243a',nose:'#c9283c',operator}
 if(line==='R19'||line==='S22')return {base:'#e8edf0',stripe:'#1767a8',lower:'#16487e',roof:'#b8c5ce',upper:'#244866',operator}
 return {base:'#f4f3ef',stripe:'#c91f32',lower:'#b9bec4',roof:'#c9263e',upper:'#323943',door:'#c9263e',nose:'#c9263e',operator}
}
