import {UP,RELIEF} from './geo.js'
import {railLift} from './bridge.js'
// Register the actual raised track bed in the same depth buffer as walls.
// The third coordinate is projected elevation, not screen y. World-space
// width is invariant under rotation; no camera-facing strip or house trim.
export function railDepthFaces(l,a){
 if(l.k!=='rail'||!l.pts?.length)return []
 const pts=l.profile?.length>1?l.profile:l.pts.map(([x,y])=>[x,y,(a.cam.height(x,y)-329)*RELIEF/UP+railLift(x,y)])
 const faces=[],half=(l.w||3)/2+.35
 for(let i=1;i<pts.length;i++){
  const A=pts[i-1],B=pts[i],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
  if(L<.001)continue
  // Only the raised viaduct and its approaches need this additional surface.
  if(Math.min(A[0],B[0])>-185||Math.max(A[0],B[0])<-245||Math.min(A[1],B[1])>25||Math.max(A[1],B[1])<-140)continue
  const n=Math.max(1,Math.ceil(L/2))
  const v=(t,side)=>{
   const x=A[0]+dx*t-dy/L*side,y=A[1]+dy*t+dx/L*side
   const z=A[2]+(B[2]-A[2])*t
   return [...a.point(x,y,z,329),z*a.s*UP]
  }
  for(let j=0;j<n;j++){
   const t=j/n,u=(j+1)/n,m=(t+u)/2,x=A[0]+dx*m,y=A[1]+dy*m
   if(railLift(x,y)<.1||!a.visible(...a.point(x,y,A[2]+(B[2]-A[2])*m,329),5*a.s))continue
   faces.push([v(t,-half),v(u,-half),v(u,half),v(t,half)])
  }
 }
 return faces
}
