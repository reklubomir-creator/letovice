import {UP} from './geo.js'
import {mix} from './palette.js'

// Nádražní 1146/38. Edge numbers follow OSM way 432451779.
// The platform entry is east (2), and the labelled gable faces south (3).
export const busTerminal={id:432451779,entry:2,entryT:.57,signEdge:3,rise:3.25,
 spec:['#f0efec','#383d45',2,6.65,'bus-terminal'],
 source:'https://dopaz.cz/autobusova-linkova-doprava/'
}

export function busTerminalRoof(ring){
 const mid=(p,q)=>p.map((v,i)=>(v+q[i])/2)
 const eaves=ring.flatMap(([x,y])=>[x*10,y*10,0])
 const ridges=[mid(ring[3],ring[0]),mid(ring[1],ring[2])]
 return [[...eaves,...ridges.flatMap(([x,y])=>[x*10,y*10,busTerminal.rise*10])],
  [[0,1,5,4],[2,3,4,5],[2,1,5],[0,3,4]]]
}

export function drawBusTerminalFacade(a,L,h,j,shade){
 const {s,P,box}=a, tone=c=>mix(c,P.shadow,shade), f=m=>m*s*UP
 const frame=tone('#f4f3f0'), gray=tone('#737980'), glass=tone('#43545f')
 const band=(z,w,col=gray)=>box(0,-f(z+w),L,f(w),col)
 band(0,.35);band(2.77,.44);band(5.36,.41)
 if(j===2)box(0,-f(5.03),L,f(1.44),tone('#787d83'))
 if(j===3)box(L*.32,-f(5.03),L*.68,f(1.44),tone('#787d83'))
 const window=(t,z,w=1.35)=> {
  const x=L*t,Y=-f(z+1.23),W=s*w,H=f(1.23)
  box(x-W/2-.095*s,Y-.11*s,W+.19*s,H+.22*s,gray)
  box(x-W/2,Y,W,H,frame)
  box(x-W/2+.11*s,Y+.11*s,W-.22*s,H-.22*s,glass)
  if(w>1)box(x-.045*s,Y,.09*s,H,frame)
 }
 const windows={
  0:[[.16,.65,.76],[.38,.65,1.35],[.18,3.8,1.35],[.38,3.8,1.35]],
  1:[[.67,.65,1.17],[.72,3.8,1.17]],
  2:[[.10,.65,1.09],[.29,.65,1.40],[.86,.65,1.30],[.10,3.8,1.09],[.33,3.8,1.43],[.57,3.8,1.24],[.79,3.8,1.24]],
  3:[[.32,.65,1.33],[.55,.65,1.38],[.80,.65,1.33],[.24,3.8,1.26],[.55,3.8,1.25],[.86,3.8,1.28]]
 }
 for(const v of windows[j]||[])window(...v)
 if(j===0){
  const x=L*.72,W=1.03*s
  box(x-W/2,-f(2.14),W,f(2.14),tone('#9ea3a5'))
  for(let n=0;n<5;n++)box(x-.28*s,-f(1.94-.24*n),.56*s,f(.10),glass)
  box(L*.90,-f(.69),.51*s,f(.18),gray)
 }
 if(j===2){
  const X=L*busTerminal.entryT,W=2.2*s,D=f(2.17)
  box(X-W/2,-D,W,D,frame)
  box(X-W/2+.12*s,-D+.12*s,W-.24*s,D-.14*s,glass)
  box(X-.05*s,-D,.1*s,D,frame)
  box(X-W/2-.35*s,-D-.24*s,W+.7*s,.20*s,tone('#939797'))
 }
}

export function drawBusTerminalGable(a,b,ps,indices){
 const {poly,line,c,s,P}=a,[A,B,C]=ps,south=indices[0]===0
 const toward=(B[0]-A[0])/(s*10.3), lean=(B[1]-A[1])/(s*10.3)
 poly(ps,mix(b.color,P.shadow,.14+.32*a.t),b.roof,.12*s)
 line([A,C,B],mix(b.roof,P.ink,.24),.32*s)
 if(s<1.10||toward<.10)return
 c.save();c.clip()
 c.transform(toward,lean,0,1,A[0],A[1])
 const box=(x,y,w,h,col)=>a.box(x*s,y*s,w*s,h*s,col)
 const gray=mix('#676e77',P.shadow,.2+.32*a.t)
 const x=south?2.45:6.4
 box(x,-1.30,1.34,1.28,gray);box(x+.10,-1.20,1.14,1.08,'#e6e5df')
 box(x+.20,-1.10,.94,.87,'#43545f');box(x+.64,-1.10,.06,.87,'#e6e5df')
 if(south){
  box(4.01,-1.05,3.22,.96,mix('#214e8e',P.shadow,.2*a.t))
  c.fillStyle='#f7f8fb';c.font='bold '+(.33*s)+'px sans-serif';c.textAlign='left'
  c.fillText('LETOVICE',4.15*s,-.69*s,2.95*s)
  c.fillText('AUTOBUSOVÉ NÁDRAŽÍ',4.15*s,-.28*s,2.95*s)
 }
 c.restore()
}

export function drawBusTerminalSkylights(a,ps){
 const {s,poly,P}=a,[A,B,,D]=ps
 const at=(u,v)=>[A[0]+(B[0]-A[0])*u+(D[0]-A[0])*v,A[1]+(B[1]-A[1])*u+(D[1]-A[1])*v]
 for(const x of [.21,.47,.71]){
  poly([at(x-.045,.26),at(x+.045,.26),at(x+.045,.44),at(x-.045,.44)],'#566471',P.ink,.085*s)
  a.line([at(x-.037,.26),at(x+.037,.26)],P.snow,.08*s)
 }
}
