import {activityTime} from './day-rhythm.js'
// Fictional morning school crossing patrol; not operational police data.
export function schoolPatrolActive(epochMinute=Math.floor(Date.now()/60000)){
 const a=activityTime(epochMinute)
 return a.known&&a.schoolOpen&&a.hour>=7.5&&a.hour<8
}
const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
export function schoolPatrolLayout(data,parking,clearance){
 const school=data.buildings.find(b=>b.id===55935891)
 if(!school)return {officers:[],car:null}
 const [x,y,X,Y]=school.b
 const crossingDistance=z=>Math.hypot(Math.max(x-z.x,0,z.x-X),Math.max(y-z.y,0,z.y-Y))
 const zebras=(data.transport?.zebras||[]).filter(z=>crossingDistance(z)<=70)
 const officers=[]
 for(const z of zebras){
  const co=Math.cos(z.angle),si=Math.sin(z.angle)
  for(const side of [-1,1]){
   const candidates=[]
   // At the kerb, beside (not on) the zebra, with room for schoolchildren.
   for(const margin of [.8,1.2,1.7,2.2,2.8,3.5])for(const offset of [2.4,-2.4,3.4,-3.4,4.4,-4.4]){
    const across=side*(z.w/2+margin)
    const p=[z.x+co*offset-si*across,z.y+si*offset+co*across]
    if(clearance.inRoad(p)||!clearance.safe(p,.65))continue
    if(officers.some(o=>distance(o.p,p)<2))continue
    candidates.push({p,r:.5,heading:[z.x-p[0],z.y-p[1]]})
   }
   if(candidates.length)officers.push(candidates[0])
  }
 }
 if(!officers.length)return {officers,car:null}
 // Reserve a real, already clearance-checked mapped parking bay. Never
 // invent a spot on a school approach, cycleway or traffic lane.
 const available=parking.filter(p=>!p.depot&&!p.heavy&&!p.truckYard&&officers.every(o=>distance(o.p,[p.x,p.y])>7))
 const dist=p=>Math.min(...officers.map(o=>distance(o.p,[p.x,p.y])))
 const car=available.filter(p=>dist(p)<=180).sort((a,b)=>dist(a)-dist(b))[0]||null
 return {officers,car}
}
