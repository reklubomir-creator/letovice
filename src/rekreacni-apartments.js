import {mix} from './palette.js'

// Address points + ČÚZK footprint matching (all six are apartment buildings).
// The six-address 186/209 complex has four registered storeys, but the August
// 2026 street view proves three visible bands: garage/service + two dwellings.
export const rekreacniBlocks=new Map([
 [394959521,{address:'186/16,18,20;209/20a,22,24',registryLevels:4,levels:3,H:8.8,color:'#d6c6ab',roofColor:'#666971',dwellings:20}],
 [394959520,{address:'183/11;184/13;185/15',registryLevels:3,levels:3,H:9.2,color:'#c4b8a7',roofColor:'#656970',dwellings:12}],
 [394959487,{address:'191/26,28',registryLevels:2,levels:2,H:6.4,color:'#c5bbac',roofColor:'#54555a',dwellings:8}],
 [640382222,{address:'192/30',registryLevels:3,levels:3,H:8.8,color:'#d1c8b7',roofColor:'#55585e',dwellings:4}],
 [394959846,{address:'99/32',registryLevels:5,levels:5,H:14.9,color:'#d8d0bc',roofColor:'#a6a6a1',dwellings:12}],
 [394959889,{address:'198/21;199/23',registryLevels:6,levels:6,H:17.75,color:'#d8d8cf',roofColor:'#b3b3af',dwellings:24}],
])
export const rekreacniProfile=id=>{const r=rekreacniBlocks.get(id);return r?{...r,kind:'apartments',subtype:'slab',flat:true,multiWing:id===394959521||id===394959520}:null}
export const rekreacniStreetView='https://www.google.com/maps/@?api=1&map_action=pano&pano=37UGuHUZDPOHz9fNkMXzgg&heading=136.3'
export const rekreacniRegistry='https://vdp.cuzk.gov.cz/vdp/ruian/stavebniobjekty/24774456'
// The two wings of the 186/209 block have separate front runs. Garage and
// balcony colors differ; small stair projections are not generic house fronts.
export const rekreacniFronts=new Map([[0,'#aa4030'],[4,'#aa4030'],[30,'#c7a55c'],[34,'#c7a55c']])
const stairEdges=new Set([2,6,12,13,21,22,26,32])
export function paintRekreacniFacade(a,b,f,{L,h,shade}){
 if(b.id!==394959521)return false
 const {s,box,path,c,P}=a,col=k=>mix(k,P.shadow,shade),n=f.len
 c.save();path(f.outline);c.clip();const hh=h/3
 const R=(u,v,w,d,k)=>{if(w>0&&d>0)box(L*u,h*v,L*w,h*d,col(k))}
 R(0,-1,1,.04,'#b3afa1');R(0,-.333,1,.333,'#825d4d')
 const win=(u,v,w,d)=>{R(u,v,w,d,'#eee8df');R(u+.008,v+.014,w-.016,d-.028,'#617480');if(w>.1)R(u+w*.48,v,.012,d,'#eee8df')}
 if(stairEdges.has(f.j)){
  R(.08,-.92,.84,.59,'#975b50');for(let k=0;k<4;k++)win(.21,-.89+k*.145,.58,.11)
 }else if(rekreacniFronts.has(f.j)){
  const garage=rekreacniFronts.get(f.j),count=Math.max(2,Math.round(n/3.65))
  for(let j=0;j<count;j++){let u=(j+.13)/count;R(u,-.28,.74/count,.27,garage);R(u+.36/count,-.27,.015,.25,'#83725f')}
  for(let k=0;k<2;k++)for(let j=0;j<3;j++){
   let u=(j+.14)/3,v=-.9+k*.335
   if(j===0||j===2){win(u,v,.23,.22);R(u-.012,v+.135,.254,.085,'#576262');R(u-.004,v+.144,.238,.063,'#a8b8b8');R(u-.013,v+.223,.26,.025,'#ac6b51');if(k===0)R(u-.005,v-.027,.24,.025,'#eee7d2')}
   else win(u,v+.026,.23,.17)
  }
 }else if(n>=8){const count=Math.max(2,Math.round(n/3.8));for(let k=0;k<2;k++)for(let j=0;j<count;j++)win((j+.18)/count,-.87+k*.33,.64/count,.18);for(let j=0;j<count;j++)win((j+.32)/count,-.2,.36/count,.11)}
 c.restore();return true
}
