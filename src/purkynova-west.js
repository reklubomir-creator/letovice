// Reviewed on the north verge from Jevíčská to the junction of P. Františka Krchňáka.
const localX=lon=>(lon-16.574317)*72360
export const purkynovaWest={road:26438564,stub:1561877793,walk:1285450838,
 start:localX(16.577545),walkStart:localX(16.577555),end:localX(16.580118)}
// Crop paint only; preserve the underlying route, width and connections.
export function purkynovaPaintSpan(points,lo,hi=Infinity){
 const out=[]
 for(let i=1;i<points.length;i++){
  const p=points[i-1],q=points[i],dx=q[0]-p[0]
  if(dx===0){if(p[0]>=lo&&p[0]<=hi){if(!out.length)out.push(p);out.push(q)}continue}
  const a=Math.max(0,Math.min((lo-p[0])/dx,(hi-p[0])/dx))
  const b=Math.min(1,Math.max((lo-p[0])/dx,(hi-p[0])/dx))
  if(a>=b)continue
  const at=t=>[p[0]+t*dx,p[1]+t*(q[1]-p[1])]
  if(!out.length)out.push(at(a))
  out.push(at(b))
 }
 return out
}
function atX(points,x){
 const i=points.findIndex(p=>p[0]>=x)
 if(i<1)return i===0?points[0][1]:points.at(-1)[1]
 const [[a,b],[c,d]]=points.slice(i-1,i+1)
 return b+(d-b)*(x-a)/(c-a)
}
export function purkynovaWalkPaint(line,road){
 if(line.id!==purkynovaWest.walk||road?.id!==purkynovaWest.road)return []
 const span=purkynovaPaintSpan(line.pts,purkynovaWest.walkStart,purkynovaWest.end)
 if(span.length<2)return []
 const xs=[...new Set([...span,...road.pts.filter(([x])=>x>span[0][0]&&x<span.at(-1)[0])].map(p=>p[0]))].sort((a,b)=>a-b)
 const gap=(road.w+line.w)/2
 // The old axis crowds the curb in the shallow bend. Align paint, not the walking graph.
 return xs.map(x=>[x,Math.min(atX(span,x),atX(road.pts,x)-gap)])
}
export function purkynovaCenterPaint(line){
 if(line.id===purkynovaWest.stub)return []
 return line.id===purkynovaWest.road?[]:null
}

// ČÚZK centre of the north paving after the side street, ending at the Příční corner.
export const purkynovaEastWalk={width:1.55,pts:[
 [423.92, -1221.82], [429.44, -1223.81], [445.68, -1229.79], [463.55, -1236.52], [474.91, -1240.76],
 [486.28, -1245.0], [497.65, -1248.98], [513.08, -1254.47], [526.89, -1259.7], [539.07, -1263.94],
 [552.06, -1268.43], [566.19, -1273.91], [579.02, -1278.64], [590.22, -1282.63], [603.22, -1287.37],
 [614.59, -1291.36], [627.58, -1296.59], [640.57, -1302.07], [651.94, -1305.81], [657.62, -1308.06],
 [660.22, -1310.05], [662.33, -1312.79], [662.33, -1315.28], [660.38, -1317.28], [657.3, -1318.03],
]}
