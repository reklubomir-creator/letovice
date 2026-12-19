export const square1065={id:113989184,north:1,west:10,bevel:0,clear:2.96,photo:'https://www.veselavinoteka.cz/vinoteka-letovice/'}
const at=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)

// Ring order follows the original OSM building outline. Only the ground floor
// is recessed; the outline and height of the upper floors do not move.
export function square1065Arcade(ring){
 const [nw,n,e]=ring,w=ring.at(-1),start=at(e,n,.29)
 const jamb=[start[0],22.66],corner=[57.61,23.12],end=[56.16,43.06]
 const floor=[start,n,nw,w,end,corner,jamb]
 const solid=[start,...ring.slice(2),end,corner,jamb]
 const piers=[{p:[55.62,21.82],r:.28,metal:true},...([.24,.49,.73,.975].map(t=>({p:at(nw,w,t),r:.25,metal:false})))]
 return {floor,solid,piers,walls:[[jamb,corner],[corner,end]],door:at(corner,end,1.5/12)}
}

export function square1065Opening(j,L,h,s,up){
 if(![0,1,10].includes(j))return null
 const first=j===1?.29:0,H=s*up
 // The photographed arcade is not a blank wall, and its soffit is slightly
 // arched along the west bays. No opaque face may go all the way to grade.
 const profile=[[first*L,0]],segments=j===10?[0,.24,.49,.73,1]:[first,1]
 for(let i=1;i<segments.length;i++)for(let n=0;n<=6;n++){
  const t=n/6
  profile.push([L*(segments[i-1]+(segments[i]-segments[i-1])*t),-(square1065.clear+(j===10?.23:.07)*4*t*(1-t))*H])
 }
 profile.push([L,0],[L,-h],[0,-h])
 if(first>0)profile.unshift([0,0])
 return profile
}

export const square1065Walk={id:-106511,w:1.04,pts:[[51.3,21.8],[54.8,24.5],[56.55,27],[56.0,33],[55.6,38.2],[55.35,40.5],[52.35,41],[49.48,42.23],[49.5,45]]}

// Orthophoto shows a longitudinal row. Leave the corner and access open;
// these are illustrative positions, not an assertion about parking rules.
export const square1065Parking={id:-1065111,ring:[[46.84,26.35],[49.61,26.35],[50.02,38.85],[47.03,38.85]],bays:[[48.18,29.3,1.538],[48.42,35.6,1.538]]}
