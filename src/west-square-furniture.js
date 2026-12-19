import {mix} from './palette.js'
import {westTriangle,westShopsParking,westDelikasRail,karlovPlanters,viaductBenchPoint,viaductOneWay,bednarStep,bednarPoint,delikasSeating,delikasPlanters,delikasBusBay,delikasBusBayDash,westBalisets,pivniceBankRail,pivniceWalk} from './west-square-layout.js'

export function westSquareLamp(a,x,y,H,type){
 const {line,glow,t,P}=a
 const steel=mix('#879297',P.shade,.25+.25*t),dark=mix('#3d474e',P.shadow,.17),Y=y-H
 line([[x,y],[x,Y+H*.09]],steel,H*.030)
 for(const dir of type==='double'?[-1,1]:[1]){
  const X=x+dir*H*.20
  line([[x,Y+H*.117],[x+dir*H*.08,Y+H*.039],[X,Y+H*.01]],steel,H*.029)
  line([[X-dir*H*.025,Y+H*.015],[X+dir*H*.053,Y+H*.012]],dark,H*.036)
  if(t>.18)glow(X,Y,H*.26,'#eadab3',.17*t)
 }
}

export function paintWestBayMarkings(a){
 const {s,point,line,P}=a
 if(s<1.1||!a.visible(...point(-110,-23),72*s))return
 const paint=mix(P.pave,P.snow,.66)
 for(const lot of [westTriangle,westShopsParking])for(const row of lot.rows){
  for(const [x,y,a0] of row){
   const dx=Math.cos(a0),dy=Math.sin(a0)
   const at=(u,v)=>point(x+dx*u-dy*v,y+dy*u+dx*v)
   for(const v of [-1.33,1.33])line([at(-2.51,v),at(2.51,v)],paint,.085*s)
  }
  if(lot.id===westTriangle.id){
   for(const [bay,dir] of [[row[0],-1],[row.at(-1),1]]){
    const [x,y,a0]=bay,dx=Math.cos(a0),dy=Math.sin(a0)
    const at=(u,v)=>point(x+dx*u-dy*v,y+dy*u+dx*v)
    for(let i=0;i<5;i++){
     const along=-1.68+.72*i
     line([at(along,dir*1.65),at(along+.67,dir*2.52)],paint,.084*s)
    }
   }
  }
 }
}

export function paintDelikasBay(a){
 const {s,point,line,poly,P}=a
 if(!a.visible(...point(-163,-44),33*s))return
 const p=xy=>point(...xy)
 poly(delikasBusBay.map(p),P.road)
 line(delikasBusBayDash.map(p),mix(P.bright,P.road,.30),Math.max(.5,.10*s),[1.10*s,.82*s])
 // Planters on the painted line, not a continuous raised concrete curb.
 line(delikasPlanters.map(p),mix(P.bright,P.pave,.25),Math.max(.5,.13*s))
}

export function westDelikasTerrace(a){
 const {s,point,line,poly,add,P}=a
 if(s<.9||!a.visible(...point(-144,-50),16*s))return
 const post=mix('#dedcd0',P.snow,.53),slat=mix('#f6f1e7',P.snow,.30)
 for(const [[x,y],[X,Y]] of westDelikasRail){
  const at=(u,z)=>point(x+(X-x)*u,y+(Y-y)*u,z)
  const panels=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/2.75))
  for(let i=0;i<panels;i++){
   const L=i/panels,R=(i+1)/panels
   add(at((L+R)/2,0)[1],()=>{
    for(const z of [.19,.61])line([at(L,z),at(R,z)],post,.073*s)
    const n=Math.max(8,Math.round(Math.hypot(X-x,Y-y)/(panels*.16)))
    for(let j=1;j<n;j++){
     const v=j/n,u=L+(R-L)*v,h=.85-.10*Math.sin(v*Math.PI)
     line([at(u,.055),at(u,h)],slat,Math.max(.7,.075*s))
    }
    line([at(L,0),at(L,.94)],post,.118*s)
    if(i===panels-1)line([at(R,0),at(R,.94)],post,.118*s)
   })
  }
 }
 for(const [j,[x,y]] of delikasPlanters.entries()){
 const at=(u,v,z)=>point(x+u,y+.18*u+v,z)
 add(at(0,.35,0)[1],()=>{
  const base=[[-.91,-.36],[.91,-.36],[.91,.36],[-.91,.36]]
  for(let i=0;i<4;i++){const A=base[i],B=base[(i+1)%4]
   poly([at(...A,0),at(...B,0),at(...B,.55),at(...A,.55)],mix('#c0ab91',P.shadow,.16+i*.06))
  }
  poly(base.map(p=>at(...p,.58)),mix('#c8b59b',P.snow,.48))
  for(let u=-.78;u<.87;u+=.255)line([at(u,.361,.06),at(u,.361,.50)],mix('#8f7a60',P.snow,.32),.040*s)
  poly([[-.84,-.23],[.84,-.23],[.84,.23],[-.84,.23]].map(p=>at(...p,.61)),mix('#514b3c',P.snow,.18))
  poly([[-.86,-.10],[-.65,-.28],[-.32,-.33],[.22,-.23],[.76,-.28],[.88,.04],[.65,.21],[.21,.26],[-.32,.21],[-.85,.23]].map(([u,v],i)=>at(u,v,.73+(i%3)*(.08+j*.022))),mix(j%2?P.spruce:'#57633c',P.snow,.31))
 })
 }
}

export function paintKarlovPlanters(a){
 const {s,point,visible,add,poly,P}=a
 if(s<.75||!visible(...point(-187,-51),17*s))return
 for(const [x,y] of karlovPlanters){
  const at=(u,v,z)=>point(x+u,y+.14*u+v,z)
  add(at(0,.70,0)[1],()=>{
   const q=[[-.84,-.57],[.84,-.57],[.84,.57],[-.84,.57]]
   for(let i=0;i<4;i++){
    const [u,v]=q[i],[U,V]=q[(i+1)%4]
    poly([at(u*.93,v*.93,0),at(U*.93,V*.93,0),at(U,V,.57),at(u,v,.57)],mix('#ad9b7f',P.shadow,.15+.05*i))
   }
   poly(q.map(([u,v])=>at(u,v,.58)),mix('#c2b9a2',P.snow,.53))
   poly(q.map(([u,v])=>at(.85*u,.70*v,.59)),mix('#6a6659',P.snow,.44))
   poly([[-.72,.05],[-.28,-.43],[.38,-.50],[.72,-.06],[.55,.47],[-.25,.44]]
    .map(([u,v],i)=>at(u,v,.76+(i%3)*.10)),mix(P.spruce,P.snow,.20))
  })
 }
}

export function paintViaductFurniture(a){
 const {s,P,point,visible,add,poly,line}=a
 if(s<.75||!visible(...point(-209,-45),18*s))return
 const bench=(u,v,z)=>point(...viaductBenchPoint(u,-v),z)
 const wood=mix('#906044',P.snow,.17),frame=mix('#626c72',P.shadow,.26)
 add(bench(0,0,0)[1],()=>{
  for(const u of [-.90,.90]){
   line([bench(u,-.28,0),bench(u,-.32,.42),bench(u,.25,.48),bench(u,.35,.87)],frame,.09*s)
   line([bench(u,.24,0),bench(u,.25,.48)],frame,.09*s)
  }
  for(const v of [-.255,-.12,.02,.15]){
   const z=.42+Math.abs(v+.025)*.28
   poly([bench(-1.23,v,z),bench(1.23,v,z),bench(1.23,v+.12,z),bench(-1.23,v+.12,z)],wood)
  }
  for(const [i,z] of [.56,.65,.74,.83].entries())
   line([bench(-1.19,.25+i*.025,z),bench(1.19,.25+i*.025,z)],wood,.084*s)
 })
 const [X,Y]=viaductOneWay
 const p=(u,z)=>point(X+.34*u,Y+.94*u,z)
 add(p(0,0)[1],()=>{
  line([p(0,0),p(0,2.43)],frame,.081*s)
  const front=(p(.29,1.5)[0]-p(-.29,1.5)[0])>0
  poly([p(-.29,1.42),p(.29,1.42),p(.29,2.01),p(-.29,2.01)],front?'#315f9e':'#78808a',P.snow,.045*s)
  if(front)poly([p(-.034,1.53),p(.034,1.53),p(.034,1.78),p(.127,1.78),p(0,1.94),p(-.127,1.78),p(-.034,1.78)],'#f5f6ef')
 })
}

export function paintBednarSteps(a){
 const {s,P,point,visible,poly,line}=a
 if(s<.75||!visible(...point(...bednarStep.door),8*s))return
 const at=(u,v,z)=>point(...bednarPoint(u,v),z)
 for(let i=0;i<3;i++){
  const front=(3-i)*.24,back=front-.24,h=(i+1)*.12,w=.94-i*.057
  const side=[at(-w,front,h),at(w,front,h)]
  poly([at(-w,front,h-.12),at(w,front,h-.12),...side.slice().reverse()],mix('#a28f82',P.shade,.25))
  poly([...side,at(w,back,h),at(-w,back,h)],mix('#c3b0a4',P.snow,.53))
  line(side,mix('#c5b8ad',P.snow,.58),.045*s)
 }
}
export function paintDelikasSeating(a){
 const {s,P,point,visible,poly,line,ellipse,add}=a
 if(s<.9||!visible(...point(-144,-52),16*s))return
 for(const {p:[x,y],umbrella,canvas='#eedec1'} of delikasSeating){
  const at=(u,v,z)=>point(x+u,y+.08*u+v,z)
  const iron=mix('#5f524c',P.shadow,.2),seat=mix('#976b51',P.shade,.23),snow=mix('#e6e2d4',P.snow,.68)
  add(at(0,.27,0)[1],()=>{
   for(const u of [-.70,.70]){
    for(const v of [-.19,.19])line([at(u,v,0),at(u,v,.44)],iron,.064*s)
    poly([at(u-.22,-.20,.46),at(u+.22,-.20,.46),at(u+.22,.20,.46),at(u-.22,.20,.46)],seat)
    line([at(u,-.19,.46),at(u,-.19,.87),at(u,.19,.87),at(u,.19,.46)],iron,.068*s)
   }
   line([at(0,0,.04),at(0,0,.75)],iron,.092*s)
   ellipse(...at(0,0,.76),.44*s,.25*s,snow)
   if(umbrella){
    line([at(0,0,.74),at(0,0,2.25)],iron,.078*s)
    const ring=[[-1.85,-1.47],[1.85,-1.47],[1.85,1.47],[-1.85,1.47]],tip=at(0,0,2.76)
    for(let i=0;i<4;i++){const A=ring[i],B=ring[(i+1)%4],z=2.15
     poly([at(...A,z),at(...B,z),tip],mix(canvas,P.snow,.38+i*.09))
     poly([at(...A,z-.16),at(...B,z-.16),at(...B,z),at(...A,z)],mix('#d6c9b2',P.snow,.4+i*.06))
    }
   }
  })
 }
}

export function paintWestBalisets(a){
 const {s,point,visible,add,ellipse,line,P}=a
 if(s<.58||!visible(...point(-104,-29),31*s))return
 const green=mix('#397a50',P.shadow,.16),reflective=mix('#f4f4e3',P.snow,.23)
 const w=Math.max(.85,.18*s)
 for(const [x,y] of westBalisets){
  const at=z=>point(x,y,z),p=at(0)
  add(p[1],()=>{
   ellipse(...p,.16*s,.10*s,mix(green,P.edge,.25))
   line([p,at(.72)],green,w)
   for(const z of [.43,.61])line([at(z),at(z+.075)],reflective,w)
   ellipse(...at(.72),w*.45,w*.35,green)
  })
 }
}

export function paintPivniceBankRail(a){
 const {s,point,visible,add,line,poly,P}=a
 if(s<.6||!visible(...point(-74,-62),17*s))return
 poly(pivniceWalk.map(([x,y])=>point(x,y,.025)),mix(P.pave,P.shade,.25))
 const steel=mix('#879092',P.snow,.23)
 for(let i=1;i<pivniceBankRail.length;i++){
  const [x,y]=pivniceBankRail[i-1],[X,Y]=pivniceBankRail[i]
  const n=Math.ceil(Math.hypot(X-x,Y-y)/1.33)
  const at=(u,z)=>point(x+(X-x)*u,y+(Y-y)*u,z)
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n
   add(at((u+v)/2,0)[1],()=>{
    for(const z of [.47,.95])line([at(u,z),at(v,z)],steel,.067*s)
    line([at(u,0),at(u,.95)],steel,.078*s)
    if(i===pivniceBankRail.length-1&&j===n-1)line([at(v,0),at(v,.95)],steel,.078*s)
   })
  }
 }
}
