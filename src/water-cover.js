import {along,bounds,clamp,distancePath,geo} from './geo.js'

// ZABAGED: 78/3507 confirmed rail culvert; 93/324892 confirmed underground stream.
// Endpoint projection is only onto the named OSM channel, never onto adjacent streams.
const surveyedSpans=new Map([
 [1282706904,{ends:[[16.532689504,49.601428466],[16.532468912,49.601453289]],surfaceIds:[-1800110011,-1800110012]}],
 [81926043,{ends:[[16.564679409,49.561353822],[16.569107242,49.561166431]],surfaceIds:[-1800110021,-1800110022]}]
])

function station(line,[x,y]){
 let nearest=Infinity,at=0
 for(let i=1;i<line.pts.length;i++){
  const [u,v]=line.pts[i-1],[a,b]=line.pts[i],dx=a-u,dy=b-v
  const f=clamp(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1),0,1)
  const d=Math.hypot(u+dx*f-x,v+dy*f-y)
  if(d<nearest){nearest=d;at=line.d[i-1]+f*(line.d[i]-line.d[i-1])}
 }
 return {at,nearest}
}

export function splitSurveyedWater(line){
 const span=surveyedSpans.get(line.id)
 if(!span||line.buried||line.k!=='stream')return [line]
 const ends=span.ends.map(p=>station(line,geo(p))).sort((a,b)=>a.at-b.at)
 const start=ends[0].at,end=ends[1].at
 if(ends.some(p=>p.nearest>5)||end-start<3)return [line]
 const piece=(a,b,id,buried)=>{
  const pts=[along(line,a).slice(0,2),...line.pts.filter((_,i)=>line.d[i]>a&&line.d[i]<b),along(line,b).slice(0,2)]
  return {...line,id,buried,...distancePath(pts),b:bounds(pts)}
 }
 return [
  ...(start>.02?[piece(0,start,span.surfaceIds[0],false)]:[]),
  piece(start,end,line.id,true),
  ...(line.len-end>.02?[piece(end,line.len,span.surfaceIds[1],false)]:[])
 ]
}
