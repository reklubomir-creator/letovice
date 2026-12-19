// Dotknout se vody, 2011. Photo-based approximation in local metres.
// The east bank between the road bridge and the small pedestrian/cycle bridge.
import {clamp,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {makeDepth} from './depth.js'
import {squareRoadBridge,squareBridgePoint} from './square-bridge-layout.js'

export const riverTerraceId=-170365
export const terrace={north:-17.3,south:1.55,width:5.2,steps:4,stairStart:-16.9,stairEnd:-14.4,smallSteps:12}
// The platform tapers towards the footbridge. Coordinates are traced from
// the ČÚZK orthophoto; the vertical dimensions are illustrative.
// Keep the wall on the abutment plane, not over the downstream bridge rail.
const {p:bridgeP,q:bridgeQ}=squareRoadBridge
const northToe=bridgeQ[0]-(terrace.north-bridgeQ[1])*(bridgeQ[1]-bridgeP[1])/(bridgeQ[0]-bridgeP[0])
const bank=[[terrace.north,-56.6,northToe],[-10,-58.1,-63.05],[-5,-59.95,-63.71],[0,-62.26,-64.35],[1.55,-63.0,-64.50]]
function shore(y){
 const j=bank.findIndex(([t])=>t>=y),i=j<=0?(j===0?0:bank.length-2):j-1
 const [a,x,w]=bank[i],[b,X,W]=bank[i+1],f=clamp((y-a)/(b-a),0,1)
 return [x+(X-x)*f,w+(W-w)*f]
}
export const bankX=y=>shore(y)[0]
export function terracePoint(u,y){
 const [east,west]=shore(y)
 return [u<0?east-u:east+(west-east)*u/terrace.width,y]
}
export const terraceContains=([x,y])=>y>=terrace.north&&y<=terrace.south&&x>=shore(y)[1]&&x<=bankX(y)
export const terracePlace=terracePoint(2.5,-8.1)
export function terraceLevel(height,u,y){
 const [e,w]=shore(y),top=height(e+.72,y),water=height(w-2.8,y)
 return top-Math.max(1.95,Math.min(3.0,top-water-.12))*clamp(u/terrace.width,0,1)
}
export function terraceLift(height,u,y){
 const p=terracePoint(u,y)
 return (terraceLevel(height,u,y)-height(...p))*RELIEF/UP
}
const sectionSteps=y=>y>=terrace.stairStart&&y<terrace.stairEnd?terrace.smallSteps:terrace.steps
export function terraceFaces(height){
 const f=[],{north,south,stairStart,stairEnd,width,steps,smallSteps}=terrace
 const at=(u,y,levelU=u)=>[...terracePoint(u,y),terraceLevel(height,levelU,y)]
 const section=(lo,hi,n)=>{
  const bands=[lo,...bank.map(k=>k[0]).filter(y=>y>lo&&y<hi),hi],w=width/n
  for(let k=1;k<bands.length;k++){
   const a=bands[k-1],b=bands[k]
   for(let i=0;i<n;i++){
    const u=i*w,v=(i+1)*w,trim=Math.min(.09,.16*w)
    f.push({kind:'tread',vertices:[at(u,a,v),at(u,b,v),at(v-trim,b,v),at(v-trim,a,v)]})
    f.push({kind:'nos',vertices:[at(v-trim,a,v),at(v-trim,b,v),at(v,b,v),at(v,a,v)]})
    f.push({kind:'riser',vertices:[at(u,a,u),at(u,b,u),at(u,b,v),at(u,a,v)]})
   }
  }
  for(const [y,other] of [[lo,lo===north?0:lo===stairStart?steps:smallSteps],[hi,hi===south?0:hi===stairEnd?steps:smallSteps]]){
   // The bridge join already owns the north end wall. Two coplanar
   // faces would speckle and mask the recessed lights at this angle.
   if(y===north||other&&n<other)continue
   // A difference in slope leaves a small cheek at the fine stairs.
   const breakStep=width/Math.max(n,other)
   for(let i=0;i<Math.max(n,other);i++){
    const u=i*breakStep,v=(i+1)*breakStep
    const level=w*(Math.floor((u+.000001)/w)+1)
    const high=other?(width/other)*(Math.floor((u+.000001)/(width/other))+1):0
    if(Math.abs(level-high)<1e-6)continue
    f.push({kind:'riser',vertices:[at(u,y,high),at(v,y,high),at(v,y,level),at(u,y,level)]})
   }
  }
 }
 section(north,stairStart,steps);section(stairStart,stairEnd,smallSteps);section(stairEnd,south,steps)
 return f
}
// A paved shoulder and solid retaining wall physically join the land
// side of the road bridge to the north end of the steps, as in the photo.
export function terraceBridgeJoin(height){
 const upper=terrace.north
 const water=squareBridgePoint(squareRoadBridge,1,squareRoadBridge.half)
 const span=squareRoadBridge
 const length=Math.hypot(span.q[0]-span.p[0],span.q[1]-span.p[1])
 // Follow the outer edge east off the bridge, then meet the plaza at grade.
 const land=squareBridgePoint(span,1+5.30/length,span.half)
 const A=[...water,height(...squareRoadBridge.q)],B=[...land,height(...land)]
 const C=[...terracePoint(0,upper),terraceLevel(height,0,upper)]
 const D=[...terracePoint(terrace.width,upper),Math.min(A[2],C[2])]
 const d=[D[0],D[1],terraceLevel(height,terrace.width,upper)-.24]
 const a=[A[0],A[1],Math.min(d[2],A[2]-1.20)]
 const along=(u,h)=>[A[0]+(D[0]-A[0])*u,A[1]+(D[1]-A[1])*u,A[2]+(D[2]-A[2])*u+h*UP/RELIEF]
 const bars=[.34,.83].map(h=>({kind:'bankRail',vertices:[along(0,h-.039),along(1,h-.039),along(1,h+.039),along(0,h+.039)]}))
 for(const u of [.035,.49,.965])bars.push({kind:'bankRail',vertices:[along(u-.014,0),along(u+.014,0),along(u+.014,.85),along(u-.014,.85)]})
 return {
  guard:[A,D],
  // Four recessed warm fixtures, level across the stair-facing wall.
  endLights:[.13,.37,.61,.85].map(u=>[D[0]+(C[0]-D[0])*u,upper,Math.min(C[2],D[2])-.72]),
  faces:[
   {kind:'bank',vertices:[A,B,C]},
   {kind:'bank',vertices:[A,C,D]},
   {kind:'bankWall',vertices:[A,D,d,a]},
   {kind:'bankEndWall',vertices:[D,C,[C[0],C[1],d[2]],d]},
   ...bars
  ]
 }
}
export const terraceLightLevel=t=>clamp((t-.21)/.57,0,1)

function terraceReflection(a,power){
 const {s,point,line}=a
 if(power<=0||s<1.6)return
 // Broken highlights on the channel near the stair wall, never on a tread.
 for(let i=0;i<9;i++){
  const y=terrace.north+1.25+i*.36,x=shore(y)[1]-.72-(i%3)*.17
  const w=.30+(i*7%5)*.11,color='#ffda8b'+Math.round(70*power*(1-i*.060)).toString(16).padStart(2,'0')
  line([point(x-w,y),point(x+w,y+.08)],color,Math.max(.5,s*.074))
 }
}

export function drawRiverTerrace(a){
 const {s,c,point,cam,poly,line,ellipse,visible,P,glow}=a
 if(!visible(...point(...terracePlace),35*s))return
 const {north,south,stairStart,stairEnd,width,steps}=terrace
 const colors={
  tread:mix('#d8d8d1',P.snow,.33+a.t*.22),
  nos:mix('#eae8df',P.snow,.49+a.t*.17),
  riser:mix('#859098',P.shade,.25+a.t*.36),
  bank:mix('#c8c8c1',P.snow,.47),
  bankWall:mix('#989d9a',P.shade,.40+a.t*.24),
  bankEndWall:mix('#989d9a',P.shade,.40+a.t*.24),
  bankRail:mix('#66747b',P.shade,a.t*.45)
 }
 const at=(u,y,levelU=u,extra=0)=>point(...terracePoint(u,y),extra,terraceLevel(cam.height,levelU,y))
 const v=([x,y,z])=>[...point(x,y,0,z),(z-329)*RELIEF*s]
 const join=terraceBridgeJoin(cam.height),power=terraceLightLevel(a.t)
 terraceReflection(a,power)
 const endLights=cam.C>.12?join.endLights.map(v):[]
 const wallLamps=(offsetX,offsetY)=>{
  for(const [x,y] of endLights){
   const X=x-offsetX,Y=y-offsetY
   if(power>0)glow(X,Y+.15*s,1.20*s,'#ffb85d',.56*power)
   ellipse(X,Y,Math.max(.46,.13*s),Math.max(.43,.11*s),mix('#5f6770','#fff0bf',power))
  }
 }
 const faces=[...terraceFaces(cam.height),...join.faces.filter(f=>s>=.7||f.kind!=='bankRail')].map(({kind,vertices})=>({
  kind,col:colors[kind],pick:!kind.startsWith('bank'),
  pts:vertices.map(v),depth:vertices.reduce((sum,[x,y])=>sum+a.depthY(x,y),0)/vertices.length
 }))
 // Confine exact depth sorting to the small waterfront bounding box.
 // Projected screen-Y sorting alone hid the risers as the camera turned.
 const flat=faces.flatMap(f=>f.pts),left=Math.max(0,Math.floor(Math.min(...flat.map(p=>p[0])))),
 top=Math.max(0,Math.floor(Math.min(...flat.map(p=>p[1])))),
 right=Math.min(a.w,Math.ceil(Math.max(...flat.map(p=>p[0])))),bottom=Math.min(a.h,Math.ceil(Math.max(...flat.map(p=>p[1]))))
 if(right<=left||bottom<=top)return
 if(s>=1.15&&typeof Path2D==='function'){
  const depth=makeDepth(right-left,bottom-top)
  const local=faces.map(f=>({...f,pts:f.pts.map(([x,y,z])=>[x-left,y-top,z])}))
  for(const f of local)f.key=depth.face(riverTerraceId,f.pts)
  // The bridge is already painted. Mask out its nearer deck/rail, instead
  // of painting the terrace in front of it simply because it renders later.
  for(const f of (a.roadBridgeOccluders??[]))depth.face(0,f.map(([x,y,z])=>[x-left,y-top,z]))
  depth.finish()
  c.save();c.translate(left,top)
  for(const f of local)depth.paint(c,f.key,()=>{
   poly(f.pts,f.col)
   if(f.kind==='bankEndWall')wallLamps(left,top)
   else if(f.pick&&power>0)for(const [x,y] of endLights){
    const X=x-left,Y=y-top+.78*s
    if(f.pts.some(([px,py])=>Math.abs(X-px)<3*s&&Math.abs(Y-py)<3*s))
     glow(X,Y,1.65*s,'#ffbc70',power*.20)
   }
  })
  c.restore()
  ;(a.surfacePicks??=[]).push({id:riverTerraceId,faces:faces.filter(f=>f.pick).map(f=>f.pts)})
  ;(a.staticDepthFaces??=[]).push(...faces.filter(f=>!f.pick).map(f=>f.pts))
 }else{
  faces.sort((u,v)=>u.depth-v.depth)
  for(const f of faces){
   poly(f.pts,f.col)
   if(s>=.85&&f.kind==='bankEndWall')wallLamps(0,0)
   if(s>=.62&&f.pick)a.hits.push([riverTerraceId,f.pts,Math.max(...f.pts.map(p=>p[1]))])
  }
 }
 if(s<.7)return
 const tread=width/steps
 for(let i=0;i<steps;i++){
  const u=i*tread,v=(i+1)*tread
  for(let y=stairEnd+1.6;y<south;y+=1.65)line([at(u+.035,y,v),at(v-.10,y,v)],mix(colors.tread,colors.riser,.27),.052*s)
 }
 const metal=mix('#66747b',P.shade,a.t*.45)
 const rail=(u,y)=>at(u,y,u,.84)
 function guard(lo,hi){
  for(let y=lo;y<hi;y+=1.42){
   const b=Math.min(hi,y+1.42)
   line([at(0,y),rail(0,y)],metal,.087*s)
   line([rail(0,y),rail(0,b)],metal,.10*s)
   line([at(0,y,0,.39),at(0,b,0,.39)],metal,.058*s)
   const [x,v]=at(0,y,.27,-.15)
   ellipse(x,v,Math.max(.63,s*.107),Math.max(.48,s*.083),mix('#636c70','#ffe9b7',power))
   if(power>0)glow(x,v+.12*s,Math.max(1,s*.75),'#ffce87',.39*power)
  }
  line([at(0,hi),rail(0,hi)],metal,.087*s)
 }
 guard(stairEnd,south)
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
 return {u:d,y,p:terracePoint(d,y),staying,seated:staying&&!throwing,throwing,phase,attract,water:[shore(seat)[1]-2.3,seat],t}
}
const width=terrace.width
export function visitLift(height,v){
 if(v.u<0)return 0
 // Match the narrow stair treads during entry, and the wide tread while seated.
 const n=sectionSteps(v.y)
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
