import {tyrsovaAxis,tyrsovaPaving,tyrsovaHedges,tyrsovaFences} from './tyrsova-centre.js'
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
 if(t>.18){
  glow(bx,by,s*1.72,'#455eff',t*.36)
  line(path(profile),'#4083ff',Math.max(1.05,.40*s))
  line(path(rim),'#5698ff',Math.max(.7,.19*s))
 }
 line(path(profile),t>.18?'#eeffff':'#e0e5e9',Math.max(.55,.18*s))
 line(path(rim),t>.18?'#c5ecff':'#a6bbce',Math.max(.38,.09*s))
}
const samples=(a,b)=>{const n=Math.max(1,Math.ceil((b-a)/4));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
const groundPath=(a,side,start,end,offset)=>samples(start,end).map(y=>a.point(...tyrsovaAxis(y,offset*side)))
function edging(a,r){
 const {s,point,visible,cam,P,t}=a,{a:start,b:end,side,offset}=r
 const mid=tyrsovaAxis((start+end)/2,offset*side)
 if(!visible(...point(...mid),s*((end-start)/2+4)))return
 const hedge=side===1,n=Math.max(1,Math.round((end-start)/3.2))
 for(let i=0;i<n;i++){
  const y=start+(end-start)*i/n,yn=start+(end-start)*(i+1)/n
  const p=(Y,z,shift=0)=>point(...tyrsovaAxis(Y,offset*side+shift),z)
  const center=tyrsovaAxis((y+yn)/2,offset*side),sort=point(...center)[1]
  const stone=mix('#928b7a',P.shadow,t*.26),metal=mix('#53565a',P.ink,.28)
  a.add(sort,()=>{
   a.line([p(y,.28),p(yn,.28)],stone,Math.max(1,.38*s))
   a.line([p(y,.49),p(yn,.49)],mix(stone,P.snow,.40),Math.max(.5,.10*s))
   if(hedge){
    a.poly([p(y,.45),p(yn,.45),p(yn,1.48),p(y,1.48)],mix(i%3?'#5e5d43':'#67664a',P.shadow,t*.29))
    a.poly([p(y,1.48),p(yn,1.48),p(yn,1.53,.39),p(y,1.53,.39)],mix('#89856a',P.snow,.32))
   }else if(s>1){
    a.line([p(y,.57),p(yn,.57)],metal,.09*s)
    a.line([p(y,1.31),p(yn,1.31)],metal,.10*s)
    for(let j=1;j<=7;j++){
     const Y=y+(yn-y)*j/8
     a.line([p(Y,.49),p(Y,1.43)],metal,Math.max(.42,.052*s))
    }
   }
   a.line([p(y,.05),p(y,hedge?1.52:1.55)],mix(stone,P.edge,.24),Math.max(1,.37*s))
   if(i===n-1)a.line([p(yn,.05),p(yn,hedge?1.52:1.55)],stone,Math.max(1,.36*s))
  })
  // Occlude walkers behind the solid base/hedge, not through the school railings.
  if(a.zbuf){
   const h=hedge?1.48:.47,loc=[[y,0],[yn,0],[yn,h],[y,h]]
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
 for(const r of [...tyrsovaHedges,...tyrsovaFences])edging(a,r)
}
