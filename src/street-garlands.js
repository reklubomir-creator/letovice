// Design dimensions in metres. The installation has not been surveyed.
export const attachmentHeight=6.4
const sag=.85

export function streetGarlands(lamps){
 const previous=new Map(),spans=[]
 for(const lamp of lamps){
  if(lamp.name!=='Masarykovo náměstí')continue
  const last=previous.get(lamp.id)
  previous.set(lamp.id,lamp)
  if(!last)continue
  const [x,y]=lamp.p,dx=x-last.p[0],dy=y-last.p[1],length=Math.hypot(dx,dy)
  if(length<=0||length>=40)continue
  last.attachment=lamp.attachment=attachmentHeight
  const count=Math.ceil(length/.95),points=[]
  for(let i=0;i<=count;i++){
   const t=i/count
   points.push([last.p[0]+dx*t,last.p[1]+dy*t,attachmentHeight-4*sag*t*(1-t)])
  }
  spans.push(points)
 }
 return spans
}

export function drawStreetGarlands(a,spans){
 const {point,s}=a
 for(const span of spans){
  const mid=span[Math.floor(span.length/2)]
  if(!a.visible(...point(...mid),25*s+2))continue
  let prev=null
  for(const [i,p] of span.entries()){
   const [x,y,z]=p,screen=point(x,y,z),foot=point(x,y)[1],ground=a.depthY(x,y)
   if(prev){
    const from=prev.screen,depth=(prev.foot+foot)/2
    const radius=Math.max(.55,.14*s)
    a.add(depth,()=>{
     a.line([from,screen],a.P.spruce,2*radius)
     a.spark(...screen,Math.max(.75,s*.20),i%4?'#ffcd56':'#fffbc1',false)
    })
    // Only the solid cable and lamp pixels take part in vehicle clipping.
    const dx=screen[0]-from[0],dy=screen[1]-from[1],len=Math.hypot(dx,dy)||1
    const nx=-dy/len*radius,ny=dx/len*radius
    const v=(p,ground,k)=>[p[0]+nx*k,p[1]+ny*k,ground-p[1]-ny*k]
    const faces=(a.garlandFaces??=[])
    faces.push([v(from,prev.ground,1),v(screen,ground,1),v(screen,ground,-1),v(from,prev.ground,-1)])
    const r=Math.max(.5,s*.16)
    faces.push([[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>[screen[0]+u,screen[1]+v,ground-screen[1]-v]))
   }
   prev={screen,foot,ground}
  }
 }
}
