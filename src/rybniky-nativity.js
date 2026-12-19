import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Placement was marked on the map by a local viewer. The miniature is
// interpretive: the real cabinet, dimensions and mechanism are not surveyed.
export const rybnikyNativity={id:-170330,p:[-554.4,-178.2],height:2.55}
const half=1.65,d=.62,front=.64,nx=.382683,ny=-.923880
export const rybnikyPoint=(u,v)=>[rybnikyNativity.p[0]-ny*u+nx*v,rybnikyNativity.p[1]+nx*u+ny*v]
export const rybnikyFacesCamera=cam=>-cam.S*nx+cam.C*ny>.18
const panel=[[-1.40,front,.71],[1.40,front,.71],[1.40,front,1.90],[-1.40,front,1.90]]
export function drawRybnikyNativity(a){
 const {id,p}=rybnikyNativity,{cam,s,P,visible,poly,line,spark}=a
 const base=cam.height(...p),pt=([u,v,z=0])=>a.point(...rybnikyPoint(u,v),z,base)
 const origin=pt([0,0])
 if(s<.7||!visible(...origin,7*s))return
 const ink='#362a24',wood=mix('#8f5b3b',P.shadow,.16+a.t*.22)
 const facing=rybnikyFacesCamera(cam)
 a.shadow(...origin,1.70*s,.60*s)
 a.add(origin[1],()=>{
  const pick=[],relief=(base-329)*RELIEF
  const face=(vertices,color)=>{
   const ps=vertices.map(q=>[...pt(q),(relief+(q[2]||0)*UP)*s])
   poly(ps,color,ink,.11*s)
   ;(a.staticDepthFaces??=[]).push(ps)
   pick.push(ps)
  }
  const corner=[[-half,-d],[half,-d],[half,front],[-half,front]]
  for(let i=0;i<4;i++){
   const j=(i+1)%4,[u,v]=corner[i],[x,y]=corner[j]
   if(pt([x,y])[0]<pt([u,v])[0])continue
   face([[u,v,0],[x,y,0],[x,y,.64],[u,v,.64]],mix(wood,P.shadow,.32))
   face([[u,v,.64],[x,y,.64],[x,y,1.99],[u,v,1.99]],i===2&&facing?'#d29651':wood)
   if(i!==2)for(const h of [.88,1.16,1.44,1.72])line([pt([u,v,h]),pt([x,y,h])],mix(wood,ink,.45),.047*s)
  }
  if(facing){
   poly(panel.map(pt),mix('#4c3730','#815836',.3-a.t*.18),ink,.095*s)
   for(const u of [-1.22,-.62,0,.62,1.22])spark(...pt([u,front,1.86]),Math.max(.5,s*.06),'#ffdf91',false)
  }
  for(const z of [-1,1].sort((a,b)=>pt([0,a*d])[1]-pt([0,b*d])[1])){
   const edge=z*.79
   face([[-1.78,edge,2.0],[1.78,edge,2.0],[1.78,0,2.55],[-1.78,0,2.55]],mix('#655047',P.snow,z>0?.81:.61))
  }
  ;(a.surfacePicks??=[]).push({id,faces:pick})
  for(const f of pick)a.hits.push([id,f,origin[1]])
 })
}

export function rybnikyFigures(time,motion){
 const t=motion?time:0
 return [
  {u:-.91+Math.sin(t*.62)*.29,color:'#b65340',bow:Math.sin(t*1.24)*.09},
  {u:-.12,color:'#99553e',bow:0},
  {u:.26,color:'#426477',bow:Math.sin(t*1.24+2)*.08},
  {u:.93+Math.sin(t*.62+1.9)*.26,color:'#466047',bow:Math.sin(t*1.24+1)*.08},
 ]
}
export function paintRybnikyFigures(M,time){
 const {w,h,c,cam,z,config}=M
 if(config.future||z<1.4||!rybnikyFacesCamera(cam))return
 const p=rybnikyNativity.p,[x,y]=M.screen(...p)
 if(x< -4*z||x>w+4*z||y< -4*z||y>h+4*z)return
 const base=cam.height(...p)
 const pt=([u,v,l])=>{
  const q=rybnikyPoint(u,v)
  return M.screen(...q,l+(base-cam.height(...q))*RELIEF/UP)
 }
 const fill=(vertices,col)=>{
  c.beginPath()
  vertices.forEach((q,i)=>i?c.lineTo(...pt(q)):c.moveTo(...pt(q)))
  c.closePath();c.fillStyle=col;c.fill()
 }
 c.save();c.beginPath()
 panel.forEach((q,i)=>i?c.lineTo(...pt(q)):c.moveTo(...pt(q)))
 c.closePath();c.clip()
 const shape=(list,col)=>fill(list.map(([u,height])=>[u,front,height]),col)
 shape([[-1.39,.72],[1.39,.72],[1.39,.82],[-1.39,.82]],'#ae865b')
 // The manger stays fixed while the flanking miniatures rock and travel.
 shape([[-.20,.88],[.19,.88],[.26,1.03],[-.25,1.03]],'#c1955c')
 shape([[-.17,1.04],[.18,1.04],[.12,1.10],[-.11,1.10]],'#ffe6bf')
 for(const {u,color,bow} of rybnikyFigures(time,config.motion)){
  const high=Math.abs(u)<.4?1.31:1.43
  shape([[u-.13,.82],[u+.13,.82],[u+.09+bow,high],[u-.09+bow,high]],color)
  const [X,Y]=pt([u+bow,front,high+.11])
  c.beginPath();c.arc(X,Y,Math.max(1,.105*z),0,Math.PI*2);c.fillStyle='#edc398';c.fill()
 }
 c.restore()
}
