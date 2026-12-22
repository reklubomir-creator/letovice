// ČÚZK orthophoto and local-user correction, 22 Dec 2026.
// A surveyed, curved asphalt connection, not an extra route/parking area.
const quad=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{
 const t=i/n,u=1-t
 return [u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]
})
const join=(...parts)=>parts.flatMap((p,i)=>i?p.slice(1):p)
export const klasterBendId=-173185
export const klasterBendRoads=[27138362,282549728,282549732,282549770]
export const klasterBendInner=join(
 quad([321.8,384],[320.7,376.5],[324.7,369],9),
 quad([324.7,369],[329.2,363.4],[343.8,362.5],11)
)
export const klasterBendRing=[[314.3,384],[313.8,374],[313.3,362.5],[344,357.9],[343.8,362.5],...klasterBendInner.slice(0,-1).reverse()]
export const klasterBendMark=join(
 quad([317.9,382],[316.6,371.1],[323.4,365.5],10),
 quad([323.4,365.5],[329.6,361.5],[343.8,359.9],10)
)
// OSM 437497580 already connects the hillside to the I/43 footpath.
// Split each sloping flight into level tread faces, with vertical risers.
// The count is a terrain-based estimate, not a surveyed count of treads.
export const klasterStairsId=437497580
export function hillsideStairFaces(l,height){
 if(!l||l.id!==klasterStairsId||l.k!=='steps')return []
 const out=[]
 for(let i=1;i<l.pts.length;i++){
  const a=l.pts[i-1],b=l.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)
  if(L<.01)continue
  const za=height(...a),zb=height(...b),n=Math.max(1,Math.ceil(Math.abs(zb-za)/.18)),half=l.w/2
  const p=(j,side,z)=>[a[0]+dx*j/n-dy/L*side,a[1]+dy*j/n+dx/L*side,z]
  for(let j=0;j<n;j++){
   const h0=za+(zb-za)*j/n,h1=za+(zb-za)*(j+1)/n
   const z=(h0+h1)/2
   out.push({kind:'tread',vertices:[p(j,-half,z),p(j+1,-half,z),p(j+1,half,z),p(j,half,z)]})
   if(j<n-1){
    const next=z+(zb-za)/n
    out.push({kind:'riser',vertices:[p(j+1,-half,z),p(j+1,half,z),p(j+1,half,next),p(j+1,-half,next)]})
   }
  }
 }
 return out
}
