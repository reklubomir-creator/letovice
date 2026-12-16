import {UP} from './geo.js'
import {railLift} from './bridge.js'
import {railPoint} from './rail.js'
// Same sampled elevation and projected transverse width as the visible rail.
export function railDepthFaces(l,a){
 if(l.k!=='rail'||!(l.pts?.length>1))return []
 // Map data normally supplies chainage; derive it for incomplete geometry.
 if(!Number.isFinite(l.len)||l.len<=0||l.d?.length!==l.pts.length){
  const d=[0]
  for(let i=1;i<l.pts.length;i++)d.push(d[i-1]+Math.hypot(l.pts[i][0]-l.pts[i-1][0],l.pts[i][1]-l.pts[i-1][1]))
  const len=d.at(-1)
  if(!Number.isFinite(len)||len<=0)return []
  l={...l,d,len}
 }
 const faces=[],half=(l.w||3)/2+.35,n=Math.max(1,Math.ceil(l.len/2))
 const v=(d,side)=>{const [x,y,z]=railPoint(l,d,side,a.cam.height);return [...a.point(x,y,z,329),z*a.s*UP]}
 for(let i=0;i<n;i++){
  const A=l.len*i/n,B=l.len*(i+1)/n,[x,y,z]=railPoint(l,(A+B)/2,0,a.cam.height)
  if(railLift(x,y)<.1||!a.visible(...a.point(x,y,z,329),5*a.s))continue
  faces.push([v(A,-half),v(B,-half),v(B,half),v(A,half)])
 }
 return faces
}
