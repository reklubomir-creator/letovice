import {mix} from './palette.js'
import {westTriangle,westShopsParking,westDelikasRail,karlovPlanters} from './west-square-layout.js'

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

export function westDelikasTerrace(a){
 const {s,point,line,poly,add,P}=a
 if(s<.9||!a.visible(...point(-144,-50),16*s))return
 const col=mix('#babdb7',P.snow,.5)
 for(const [[x,y],[X,Y]] of westDelikasRail){
  const at=(u,z)=>point(x+(X-x)*u,y+(Y-y)*u,z)
  add(at(.5,0)[1],()=>{
   for(const z of [.23,.78])line([at(0,z),at(1,z)],col,.087*s)
   for(let i=0;i<=7;i++)line([at(i/7,0),at(i/7,.8)],col,.072*s)
  })
 }
 for(const [x,y] of [westDelikasRail[0][0],westDelikasRail[1][1]]){
  const at=(u,v,z)=>point(x+u,y+v,z)
  add(at(0,0,0)[1],()=>{
   for(const j of [-.36,.36]){
    poly([at(-.52,j,0),at(.52,j,0),at(.52,j,.52),at(-.52,j,.52)],mix('#8d8c86',P.shade,.24))
   }
   poly([at(-.52,-.36,.52),at(.52,-.36,.52),at(.52,.36,.52),at(-.52,.36,.52)],mix('#b3b0a7',P.snow,.48))
   poly([at(-.41,-.25,.54),at(.41,-.25,.54),at(.41,.25,.54),at(-.41,.25,.54)],mix('#514942',P.snow,.46))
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
