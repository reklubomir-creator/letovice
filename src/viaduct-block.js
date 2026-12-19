import {mix} from './palette.js'

// Schematic local metres, traced against the dated Mapy.com reference and
// the georeferenced ČÚZK orthophoto. The occupied street frontage is unchanged.
export const viaductSolarId=686827988
export const viaductLowVolumes=[
 [113989851,['#d1c5b4','#b1aea7',1,3.54,'viaduct-low']],
 [113990101,['#c1ad94','#985b43',1,3.02,'viaduct-low']],
 [viaductSolarId,['#cbc5b7','#9ea6ad',1,3.55,'viaduct-solar']]
]
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function artsSchoolVolumes(r,roof){
 const dx=r[2][0]-r[3][0],dy=r[2][1]-r[3][1]
 const side=p=>(p[1]-r[2][1])*dx-(p[0]-r[2][0])*dy
 const split=blend(r[9],r[0],side(r[9])/(side(r[9])-side(r[0])))
 const [raw,faces]=roof
 const p=i=>raw.slice(3*i,3*i+3).map(v=>v/10),vertices=[],byPoint=new Map()
 const add=q=>{
  const deci=q.map(v=>Math.round(v*10)),key=deci.join(',')
  if(!byPoint.has(key)){byPoint.set(key,vertices.length/3);vertices.push(...deci)}
  return byPoint.get(key)
 }
 const clipped=faces.flatMap((face,index)=>{
  if(![0,1,2,9].includes(index))return [face.map(i=>add(p(i)))]
  const out=[]
  for(let i=0;i<face.length;i++){
   const a=p(face[i]),b=p(face[(i+1)%face.length]),da=side(a),db=side(b)
   if(da<=1e-6)out.push(add(a))
   if((da< -1e-6&&db>1e-6)||(da>1e-6&&db< -1e-6))out.push(add(blend(a,b,da/(da-db))))
  }
  return new Set(out).size>=3?[out]:[]
 })
 return {
  main:[split,...r.slice(2)],edges:[-1,2,3,4,5,6,7,8,9],
  lower:[r[0],r[1],r[2],split],
  roof:[vertices,clipped]
 }
}
export function artsCourtyardInfill(r){
 const east=blend(r[2],r[1],.72),west=blend(r[3],r[4],.66)
 return [r[3],r[2],east,west]
}
// Shallow paired planes and a lower transverse cap on the east/dwelling side.
export function viaductSolarRoof(r){
 const xyz=[...r.map(p=>[...p,0]),[...blend(r[1],r[7],.5),1.25],[...blend(r[0],r[8],.5),1.25]].flatMap(p=>p.map(v=>Math.round(v*10)))
 return [xyz,[[0,1,9,10],[7,8,10,9],[8,0,10],[1,7,9],[1,2,3,4,5,6,7]]]
}
export function solarPanelQuads(face){
 const [a,b,c,d]=face
 if(!d)return []
 const at=(u,v)=>blend(blend(a,b,u),blend(d,c,u),v)
 const rows=[]
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){
  const u=.62+i*.052,v=.07+j*.223
  rows.push([at(u,v),at(u+.045,v),at(u+.045,v+.198),at(u,v+.198)])
 }
 return rows
}
export function paintViaductSolar(a,ps){
 if(a.s<1.65)return
 for(const [i,q] of solarPanelQuads(ps).entries()){
  a.poly(q,mix(i%4===0?'#394f68':'#3e5a79',a.P.shade,.13+a.t*.22),'#899eaf',Math.max(.35,a.s*.045))
  if(a.s>=3){
   const b=blend(q[0],q[1],.5),c=blend(q[3],q[2],.5)
   a.line([b,c],'#8293a8',.027*a.s)
  }
 }
}
// Behind the shop row, east of the railway. No new public routes or stalls.
export const viaductYardSurfaces=[
 {id:-20141,k:'garden',ring:[[-217.0,1.8],[-209.9,-1.7],[-205.6,.2],[-204.4,17.1],[-206.5,29.8],[-209.6,43.25],[-219.0,40.5],[-221.6,20.0]]},
 {id:-20142,k:'garden',ring:[[-205.67,28.1],[-199.4,21.13],[-193.3,25.25],[-188.3,32.65],[-183.65,38.0],[-186.6,48],[-196.2,45.55],[-199.7,34.65]]},
 {id:-20143,k:'paved',ring:[[-200.9,17.0],[-197.7,17.15],[-199.0,30.05],[-203.4,36.4],[-207.0,35.8],[-202.4,27.05]]},
 {id:-20144,k:'garden',ring:[[-178.53,23.5],[-172.4,24.5],[-172.55,29.6],[-177.0,30.25],[-181.65,28.05]]},
]
export const viaductBlockTrees=[
 [-212.7,8.35,4.4,false],[-216.7,27.5,5.2,false],[-210.85,34.4,3.8,false],
 [-193.5,34.65,6.1,false],[-187.1,42.85,4.6,false],[-179.7,26.8,4.3,false]
]
export const havelBrickLinks=new Set([484615895,1454405234,1454405237])
