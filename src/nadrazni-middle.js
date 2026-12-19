// Reviewed, east side only. Local metres; the route from the
// keramička joins the existing east station pavement without entering the road.
export const nadrazniMiddleId=-170435
export const nadrazniPinchId=-170436
export const nadrazniWalkIds=[-170435,-170436,-170437,-170438,-170439]
const roadIds=[283082965,290081653,1195914989]
const stationWalkId=1132297003
export function nadrazniMiddleWalks(lines,start){
 const east=lines.find(l=>l.id===stationWalkId)
 const streets=roadIds.map(id=>lines.find(l=>l.id===id))
 if(!east||streets.some(l=>!l))return null
 const [south,north,forecourt]=streets
 // Join where the mapped pavement has settled on its own east-side alignment.
 // The former southern branch of that OSM line ran into a vehicle junction.
 const join=east.pts.findIndex(([,y])=>y<=-1055)
 if(join<1)return null
 const endpoint=east.pts[join]
 const axes=[...south.pts,...north.pts,...forecourt.pts].filter(([,y])=>y<start[1]&&y>endpoint[1])
 const evalAt=(y,dist)=>{
  const candidates=streets.flatMap(l=>l.pts.slice(1).flatMap((q,i)=>{
   const p=l.pts[i],dy=q[1]-p[1],dx=q[0]-p[0]
   if(!dy||y<Math.min(p[1],q[1])||y>Math.max(p[1],q[1]))return []
   const t=(y-p[1])/dy
   return [p[0]+t*dx+dist*Math.hypot(1,dx/dy)]
  }))
  return [Math.max(...candidates),y]
 }
 const ys=Array.from(new Set([...axes.map(p=>p[1]),-277,-321,-329,-343,-347,-355,-1028,-1048])).sort((a,b)=>b-a)
 // At the close shed wall the pavement is really narrow. Leading and
 // trailing segments overlap by a shared node rather than a gap.
 const narrowBegin=-321,narrowFrom=-329,narrowTo=-355
 const at=y=>evalAt(y,y<=narrowFrom&&y>=-347?3.77:(y<=-1028?4.30:4.08))
 const pts=ys.filter(y=>y<start[1]&&y>-1038).map(at)
 const shedSouth=at(-1038),shedNorth=at(-1046)
 // Narrow path in the gap between the curb and the riverside shed,
 // without moving its walls or the outside edge of the road.
 const aroundShed=[shedSouth,[-208.35,-1039.8],[-209.12,-1044.45],shedNorth]
 return {
  east,rest:east.pts.slice(join),walks:[
   {id:nadrazniMiddleId,w:1.55,pts:[start,...pts.filter(([,y])=>y>narrowBegin),at(narrowBegin)]},
   {id:nadrazniPinchId,w:.92,pts:pts.filter(([,y])=>y<=narrowBegin&&y>=narrowTo)},
   {id:nadrazniWalkIds[2],w:1.55,pts:[at(narrowTo),...pts.filter(([,y])=>y<narrowTo),shedSouth]},
   {id:nadrazniWalkIds[3],w:1.02,pts:aroundShed},
   {id:nadrazniWalkIds[4],w:1.48,pts:[shedNorth,at(-1048),endpoint]},
  ]
 }
}
