// Letovice: two crossed black knotted branches on a golden shield (REKOS).
// The town hall relief is rendered in its weathered bronze and gold tones.
export function townHallCrest(a,x,y,w,h){
 const shield=[[.015,.02],[.985,.02],[.95,.57],[.84,.77],[.66,.91],[.50,.99],[.34,.91],[.16,.77],[.05,.57]]
 const p=([u,v])=>[x+(u-.5)*w,y+v*h]
 a.poly(shield.map(p),'#dcb670','#826743',Math.max(.4,w*.058))
 for(const m of [-1,1]){
  const branch=t=>[.5+m*(t-.5)*.59,.195+.60*t]
  a.line([branch(0),branch(1)].map(p),'#644c34',Math.max(.45,w*.095))
  for(let i=0;i<6;i++){
   const [u,v]=branch(.055+.174*i)
   a.line([p([u,v]),p([u-m*.126,v-.047])],'#644c34',Math.max(.3,w*.061))
  }
 }
}
