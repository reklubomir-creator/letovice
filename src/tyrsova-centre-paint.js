import {tyrsovaAxis,tyrsovaPaving,tyrsovaHedges} from './tyrsova-centre.js'
import {mix} from './palette.js'
const profile=[[-.69,.06],[-.65,.18],[-.45,.38],[-.34,.66],[-.30,.94],[-.23,1.12],[-.12,1.24],[0,1.29],[.12,1.24],[.23,1.12],[.30,.94],[.34,.66],[.45,.38],[.65,.18],[.69,.06],[.47,-.07],[.17,-.16],[.09,-.29],[0,-.33],[-.09,-.29],[-.17,-.16],[-.47,-.07],[-.69,.06]]
const rim=[[-.43,.17],[-.26,.04],[0,.01],[.26,.04],[.43,.17]]
export function tyrsovaBellLamp(a,x,y,H,side){
 const {cam,P,s,t,line,ellipse,glow}=a
 if(H<6)return
 // A short inward arm, with the bell mounted below it on the same pole.
 const inward=-side,projection=inward*(cam.C*.986+cam.S*.166)
 const swing=(Math.sign(projection)||1)*Math.max(Math.abs(projection),.61)
 const top=y-H*.94,head=x+1.00*s*swing
 line([[x,y],[x,top+.19*s],[head,top]],mix('#4c4648',P.ink,.48),Math.max(.67,.15*s))
 line([[x,y],[x,y-.45*s]],P.dark,Math.max(.8,.22*s))
 ellipse(head,top,.26*s,.13*s,t>.18?'#fff0c8':'#d7cdb5',P.ink,.06*s)
 if(t>.18)glow(head,top,2.1*s,'#ffb84c',t*.35)
 const bx=x+.87*s*swing,by=top+1.52*s
 line([[x,by-.46*s],[bx,by-.46*s],[x,by+.14*s]],mix(P.dark,P.stone,.30),Math.max(.35,.07*s))
 const path=ps=>ps.map(([u,v])=>[bx+u*s*swing,by-v*s*.81])
 // A dark outer contour separates the light tubes from snow and light walls.
 const night=t>.18
 if(night)glow(bx,by,s*1.35,'#3758dc',t*.21)
 line(path(profile),night?'#233b78':'#33496f',Math.max(1.02,.37*s))
 line(path(rim),night?'#233b78':'#33496f',Math.max(.69,.24*s))
 line(path(profile),night?'#3c7bff':'#506a9e',Math.max(.71,.24*s))
 line(path(rim),night?'#619bff':'#5e79ac',Math.max(.48,.15*s))
 line(path(profile),night?'#a6cbff':'#b8c5dd',Math.max(.38,.09*s))
 line(path(rim),night?'#a0caff':'#9aaed2',Math.max(.34,.06*s))
}
const samples=(a,b)=>{const n=Math.max(1,Math.ceil((b-a)/4));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
const groundPath=(a,side,start,end,offset)=>samples(start,end).map(y=>a.point(...tyrsovaAxis(y,offset*side)))
function edging(a,r){
 const {s,point,visible,cam,P,t}=a,{a:start,b:end,side,offset}=r
 const mid=tyrsovaAxis((start+end)/2,offset*side)
 if(!visible(...point(...mid),s*((end-start)/2+4)))return
 const n=Math.max(1,Math.round((end-start)/3.2))
 for(let i=0;i<n;i++){
  const y=start+(end-start)*i/n,yn=start+(end-start)*(i+1)/n
  const p=(Y,z,shift=0)=>point(...tyrsovaAxis(Y,offset*side+shift),z)
  const center=tyrsovaAxis((y+yn)/2,offset*side),sort=point(...center)[1]
  const stone=mix('#928b7a',P.shadow,t*.26)
  a.add(sort,()=>{
   a.line([p(y,.28),p(yn,.28)],stone,Math.max(1,.38*s))
   a.line([p(y,.49),p(yn,.49)],mix(stone,P.snow,.40),Math.max(.5,.10*s))
   a.poly([p(y,.45),p(yn,.45),p(yn,1.48),p(y,1.48)],mix(i%3?'#5e5d43':'#67664a',P.shadow,t*.29))
   a.poly([p(y,1.48),p(yn,1.48),p(yn,1.53,.39),p(y,1.53,.39)],mix('#89856a',P.snow,.32))
   a.line([p(y,.05),p(y,1.52)],mix(stone,P.edge,.24),Math.max(1,.37*s))
   if(i===n-1)a.line([p(yn,.05),p(yn,1.52)],stone,Math.max(1,.36*s))
  })
  // The opposite-side hedge remains a solid depth occluder.
  if(a.zbuf){
   const loc=[[y,0],[yn,0],[yn,1.48],[y,1.48]]
   const face=loc.map(([Y,z])=>{const [X,V]=p(Y,z),dep=a.depthY(...tyrsovaAxis(Y,side*offset));return [X,V,dep-V]})
   ;(a.staticDepthFaces??=[]).push(face)
  }
 }
}
export function drawTyrsovaCentre(a){
 const {s,P,point,visible,poly,line}=a
 if(s<.58||!visible(...point(-140,83),s*101))return
 const masarykLawn=[[-174.5,152.6],[-160.8,154.85],[-162.45,164.1],[-176.1,161.65]]
 poly(masarykLawn.map(p=>point(...p)),mix(P.park,P.snow,.66),mix(P.edge,P.snow,.62),.09*s)
 for(const {a:start,b:end,side} of tyrsovaPaving){
  const inner=groundPath(a,side,start,end,3.39),outer=groundPath(a,side,start,end,5.63)
  poly([...inner,...outer.reverse()],mix(P.pave,P.snow,.36))
  line(inner,mix(P.edge,P.snow,.31),Math.max(.42,.13*s))
  if(s>1.8)line(groundPath(a,side,start,end,4.5),mix(P.shade,P.snow,.54),.055*s,[.36*s,.15*s])
 }
 if(s>1)for(const side of [-1,1]){
  const p=(y,o)=>point(...tyrsovaAxis(y,side*o))
  poly([p(-1.16,3.53),p(.37,3.53),p(.37,5.44),p(-1.16,5.44)],mix('#ad654f',P.pave,.42))
 }
 for(const r of tyrsovaHedges)edging(a,r)
}
