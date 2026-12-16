// MŠMT: https://msmt.gov.cz/organizace-skolniho-roku
// https://msmt.gov.cz/vzdelavani/organizace-roku/organizace-skolniho-roku-2027-2028-v-zs-ss-zus-a-konzervatorich
// Czech public holidays: Act 245/2000 Sb. School district: Blansko.
// Dates verified for the 2026/27 and 2027/28 school years only.
const breaks=[
 ['2026-10-29','2026-10-30','podzimní'],
 ['2026-12-23','2027-01-03','vánoční'],
 ['2027-01-29','2027-01-29','pololetní'],
 ['2027-02-22','2027-02-28','jarní'],
 ['2027-03-25','2027-03-25','velikonoční'],
 ['2027-07-01','2027-08-31','letní'],
 ['2027-10-27','2027-10-29','podzimní'],
 ['2027-12-23','2028-01-02','vánoční'],
 ['2028-02-04','2028-02-04','pololetní'],
 ['2028-03-06','2028-03-12','jarní'],
 ['2028-04-13','2028-04-13','velikonoční'],
 ['2028-07-01','2028-09-03','letní']
]
const holidays=new Set(['01-01','05-01','05-08','07-05','07-06','09-28','10-28','11-17','12-24','12-25','12-26'])
const iso=d=>d.toISOString().slice(0,10)
export function easterSunday(y){
 const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114
 return new Date(Date.UTC(y,Math.floor(n/31)-1,n%31+1))
}
export function schoolDay(date){
 const d=new Date(date+'T00:00:00Z'),weekday=d.getUTCDay(),weekend=weekday===0||weekday===6
 const easter=easterSunday(d.getUTCFullYear()).getTime(),delta=(d-easter)/86400000
 const holiday=holidays.has(date.slice(5))||delta===-2||delta===1
 const known=date>='2026-09-01'&&date<='2028-09-03'
 const vacation=breaks.find(([a,b])=>date>=a&&date<=b)?.[2]||(!known&&['07','08'].includes(date.slice(5,7))?'letní':null)
 return {date,weekend,holiday,vacation,known,schoolOpen:!weekend&&!holiday&&!vacation,preschoolOpen:!weekend&&!holiday}
}
export const schoolIds=new Set([55935891,113989492,113988941,113988539])
export const preschoolIds=new Set([113989454,55935890,113989971,394959882])
export function schoolPlace(p){
 if(p.id==='zus')return 'arts'
 if(String(p.id).startsWith('ms-'))return 'preschool'
 if(['skola','stredni','skola-tyrsova'].includes(p.id))return 'school'
 return null
}
export function schoolNodeKind(n){
 const id=Number(/^door:(\d+):/.exec(n.entrance?.id||'')?.[1])
 if(id===113988539||n.goal==='zus')return 'arts'
 if(preschoolIds.has(id)||String(n.goal).startsWith('ms-'))return 'preschool'
 if(schoolIds.has(id)||['skola','stredni','skola-tyrsova'].includes(n.goal))return 'school'
 return null
}
