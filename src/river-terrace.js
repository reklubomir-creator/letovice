// Dotknout se vody, 2011. Photo-based approximation in local metres.
// The east bank between the road bridge and the small pedestrian/cycle bridge.
import {clamp,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
export const terrace={north:-18,south:1.5,width:5.2,steps:4,stairEnd:-14.8}
export const bankX=y=>-58.6-.13*(y-terrace.north)
export function terracePoint(u,y){return [bankX(y)-u,y]}
export function terraceLevel(height,u,y){
 const top=height(bankX(y)+.7,y),water=height(bankX(y)-terrace.width-3.1,y)
 return top-(Math.max(1.35,Math.min(3.0,top-water-.12)))*clamp(u/terrace.width,0,1)
}
export function terraceLift(height,u,y){
 const p=terracePoint(u,y)
 return (terraceLevel(height,u,y)-height(...p))*RELIEF/UP
}
const tread=terrace.width/terrace.steps
export function drawRiverTerrace(a){
 const {s,point,cam,poly,line,ellipse,visible,P,glow}=a
 if(!visible(...point(-62,-8),35*s))return
 const {north,south,stairEnd,width,steps}=terrace
 const at=(u,y,levelU=u,extra=0)=>point(...terracePoint(u,y),extra,terraceLevel(cam.height,levelU,y))
 const top=mix('#d9d7d0',P.pave,.28+a.t*.42),face=mix('#a7a9a8',P.shade,.25+a.t*.45)
 const faces=[]
 const add=(pts,color)=>{faces.push({pts,color,depth:pts.reduce((sum,p)=>sum+p[1],0)/pts.length})}
 function section(y0,y1,n){
  const w=width/n
  for(let i=0;i<n;i++){
   const u=i*w,v=(i+1)*w
   add([at(u,y0,v),at(u,y1,v),at(v,y1,v),at(v,y0,v)],top)
   add([at(u,y0,u),at(u,y1,u),at(u,y1,v),at(u,y0,v)],face)
  }
  for(const y of [y0,y1])for(let i=0;i<n;i++){
   const u=i*w,v=(i+1)*w
   // End caps at the outer edges, not between adjacent sections.
   if(y!==north&&y!==south)continue
   add([at(u,y,u),at(v,y,v),at(u,y,v)],face)
  }
 }
 section(north,stairEnd,12);section(stairEnd,south,steps)
 // Paint from the far edge toward the viewer in world-space camera depth.
 faces.sort((a,b)=>a.depth-b.depth)
 for(const f of faces)poly(f.pts,f.color,mix(f.color,P.shade,.18),Math.max(.35,s*.045))
 if(s<.55)return
 for(let i=0;i<steps;i++){
  const u=i*tread,v=(i+1)*tread
  for(let y=stairEnd+1.6;y<south;y+=1.65)line([at(u,y,v),at(v,y,v)],mix(top,face,.40),Math.max(.4,s*.045))
 }
 const metal=mix('#82969b',P.shade,a.t*.45)
 const rail=(u,y)=>at(u,y,u,1.05)
 for(let y=stairEnd;y<south;y+=1.6){
  const b=Math.min(south,y+1.6)
  line([at(0,y),rail(0,y)],metal,.085*s)
  line([rail(0,y),rail(0,b)],metal,.10*s)
  line([at(0,y,0,.47),at(0,b,0,.47)],metal,.055*s)
  const [x,v]=at(0,y,.2,-.20)
  ellipse(x,v,Math.max(.7,s*.12),Math.max(.55,s*.10),a.t>.4?'#ffe9b7':'#636c70')
  if(a.t>.4)glow(x,v,Math.max(1,s*.6),'#ffdfaa',.32)
 }
 line([at(0,south),rail(0,south)],metal,.085*s)
}
const lerp=(a,b,f)=>a+(b-a)*f
// Same clock drives walking, throwing and the existing flock's response.
export function riverVisit(time,hour,motion=true,id=0){
 if(hour<8||hour>=18)return null
 const t=motion?((time+id*23)%76+76)%76:30
 if(t>=66)return null
 const enter=-16.4+id*.9,seat=-8.5+id*3.1
 const u=3.55
 const nodes=[[ -3,enter],[0,enter],[u,enter],[u,seat]]
 const at=t<12?t/4:t>54?(66-t)/4:3
 const i=Math.min(2,Math.floor(at)),f=clamp(at-i,0,1)
 const d=lerp(nodes[i][0],nodes[i+1][0],f),y=lerp(nodes[i][1],nodes[i+1][1],f)
 const staying=t>=12&&t<=54,throwing=staying&&motion&&t>=18&&t<48
 const phase=throwing?((t-18)%5)/5:0
 const attract=motion?clamp((t-15)/5,0,1)*clamp((55-t)/6,0,1):0
 return {u:d,y,p:terracePoint(d,y),staying,seated:staying&&!throwing,throwing,phase,attract,water:[bankX(seat)-width-2.3,seat],t}
}
const width=terrace.width
export function visitLift(height,v){
 if(v.u<0)return 0
 // Match the narrow stair treads during entry, and the wide tread while seated.
 const n=v.y<terrace.stairEnd?12:terrace.steps
 const level=Math.min(width,(Math.floor(v.u/(width/n))+1)*width/n)
 const p=v.p
 return (terraceLevel(height,level,v.y)-height(...p))*RELIEF/UP
}
export function feedParticles(M,v,time){
 if(!v.throwing||v.phase>.30)return
 const {c,z}=M,progress=v.phase/.30
 for(let i=0;i<5;i++){
  const f=clamp(progress-i*.035,0,1)
  if(f===0)continue
  const p=[lerp(v.p[0],v.water[0],f),lerp(v.p[1],v.water[1]+(i-2)*.28,f)]
  const lift=lerp(visitLift(M.height,v)+1.15,0,f)+Math.sin(Math.PI*f)*1.25
  const [x,y]=M.screen(...p,lift)
  c.fillStyle=f>.94?'#f4e3b4':'#caa86a'
  c.fillRect(Math.round(x),Math.round(y),Math.max(1,z*.13),Math.max(1,z*.13))
  if(f>.91){c.beginPath();c.ellipse(x,y,Math.max(1,z*.25),Math.max(.55,z*.11),0,0,Math.PI*2);c.strokeStyle='#d9f3f5a0';c.lineWidth=.7;c.stroke()}
 }
}
