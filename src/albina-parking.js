// Orthophoto-based parking axes: preserve actual parallel/perpendicular rows;
// these are observed positions, not a claim about legal parking restrictions.
const row=(a,b,step,offset=0)=>{
 const d=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/d,dy=(b[1]-a[1])/d
 return Array.from({length:Math.floor(d/step)+1},(_,i)=>[a[0]+dx*i*step,a[1]+dy*i*step,Math.atan2(dy,dx)+offset])
}
const coopLaneRow=(from,to,side)=>{
 const a=[502.2,211.3],b=[546.1,195.3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L
 const p=d=>[a[0]+dx*d-dy*side,a[1]+dy*d+dx*side]
 return row(p(from),p(to),5.6)
}
export const albinaParkingBays=new Map([
 // Monastery courtyard: the row is turned perpendicular to the eastern edge.
 [282549822,[[352.2,236.7,-.36]]],
 [283442021,[[338.7,275.1,.83],[342.1,272.3,.83],[345.7,269.1,.85],[348.3,266.7,.93],[351,265.1,1.05],[353.7,263.8,1.05],[356.4,262.5,1.05],[359.1,261.2,1.05],[361.9,259.8,1.05]]],
 [283442019,row([374.0,254.4],[408.8,240.8],2.85,Math.PI/2)],
 // School-side lot: one perpendicular row at its west edge, not two facing rows.
 [437497916,row([464.3,242],[467.4,264.5],2.9,Math.PI/2)],
 // COOP long strip: parallel parking alongside the existing aisle.
 [437497917,[...coopLaneRow(4.5,42,-3.3),...coopLaneRow(24,41,3.3)]],
 // Two short perpendicular rows, facing the existing service lane.
 [437497918,[[537.7,221.3,.05],[538.1,224.2,.05],[547.1,220.3,.05],[547.5,223.2,.05]]],
])
function observedRow(id,a,b,step){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],v=[-u[1],u[0]]
 const point=(d,n)=>[a[0]+u[0]*d+v[0]*n,a[1]+u[1]*d+v[1]*n]
 return {id,ring:[point(-2.55,-1.35),point(L+2.55,-1.35),point(L+2.55,1.35),point(-2.55,1.35)],bays:row(a,b,step)}
}
export const albinaObservedParking=[
 observedRow(-173186,[599.8,151.0],[617.3,141.8],5.6),
 observedRow(-173187,[651.8,124.3],[674.2,112.5],5.65),
 observedRow(-173188,[715.1,84.5],[731.9,76.6],5.6)
]
