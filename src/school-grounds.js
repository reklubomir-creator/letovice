import {geo,RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {pitchMarkings} from './pitch-markings.js'

// Buildings and paths are unchanged. Garden outlines are visually interpreted
// from ČÚZK orthophotos; the metres and equipment placement are approximate.
export const schoolGardens=[
 {id:'ms-tyrsova',outline:[[-210,42],[-185,39],[-184,53],[-189,83],[-192,91],[-213,88]],
  pieces:[['wood',-193,49,-.25],['beds',-199,58,.12],['balance',-204,68,1.34]]},
 {id:'ms-komenskeho',outline:[[640,249],[652,242],[665,238],[680,237],[692,234],[688,257],[642,262]],
  path:[[640,254],[648,247],[655,244],[665,241],[684,239],[691,236]],
  pieces:[['shed',652,253,-.12],['sand',670,250,-.16],['hill',680,246,-.15],['swing',683,244,-.1],['beds',683,253,-.16]]},
 {id:'ms-capkova',outline:[[-66,111],[-42,113],[-41,131],[-17,132],[-9,132],[-11,154],[-31,156],[-46,158],[-61,151]],
  path:[[-44,114],[-45,126],[-45,136],[-46,143]],
  pieces:[['play',-53,124,.05],['sand',-40,140,.18],['wood',-43,146,.22]]},
 {id:'ms-trebetinska',outline:[[907,-1409],[922,-1411],[939,-1412],[944,-1396],[942,-1389],[933,-1388],[930,-1392],[916,-1396],[909,-1392]],
  path:[[914,-1392],[916,-1404],[926,-1405],[937,-1407]],
  pieces:[['sand',936,-1394,-.17],['wood',927,-1399,-.15],['beds',930,-1406,-.12]]},
 {id:'stredni-zahrada',outline:[[-236,163],[-219,160],[-211,163],[-211,173],[-217,180],[-232,181]],pieces:[]}
]

const fromGps=([lat,lon])=>geo([lon,lat])
export const schoolBears={
 id:-170307,position:fromGps([49.54385855645566,16.58199514094042]),
 height:2.1,width:3.25,depth:.76,angle:-.13,
 source:'https://sochyamesta.cz/zaznam/4621'
}
// Planting island and surrounding paths, not a fully paved square.
export const schoolPlaza={
 bed:[[49.5438807,16.5818307],[49.5439055,16.5821024],[49.5438154,16.5821288],[49.5437968,16.5818385]].map(fromGps),
 diagonal:[[49.5437471,16.5818882],[49.5438046,16.5821164]].map(fromGps)
}
const inView=(a,p,r)=>a.visible(...a.point(...p),r*a.s)
const track={id:282549819,center:[373.2,311],angle:-.09}

export function drawSchoolGround(a,data){
 const {s,P,point,poly,line}=a, project=p=>point(...p)
 // Snow cover is part of the winter basemap, not the falling-snow setting.
 const cover=(col,amount=.78)=>mix(col,P.snow,amount)
 const cleared=cover(P.pave,.42),mark=cover(P.shade,.72)
 const ground=(ring,c,edge,width=.14)=>poly(ring.map(project),c,edge,Math.max(.4,s*width))
 for(const site of schoolGardens){
  if(!inView(a,site.outline[0],64)||s<.42)continue
  ground(site.outline,cover(P.field,.82),cover(P.edge,.78))
  if(site.path)line(site.path.map(project),cleared,Math.max(.65,s*.95))
 }
 if(inView(a,schoolBears.position,26)&&s>.6){
  const [A,B,C,D]=schoolPlaza.bed
  ground([A,B,[B[0]+1.5,B[1]+1.7],[C[0]+1.4,C[1]+1.8],[D[0]-1.5,D[1]+1.7],[A[0]-1.5,A[1]-1.2]],cleared,cover(P.edge,.50))
  ground(schoolPlaza.bed,cover(P.park,.85),cover(P.edge,.73))
  line([D,C].map(project),cleared,Math.max(.5,s*1.25))
  line(schoolPlaza.diagonal.map(project),cleared,Math.max(.5,s*1.45))
  if(s>1.3)for(const [u,v] of [[.13,.34],[.18,.74],[.24,.43],[.31,.82],[.38,.73],[.46,.2],[.51,.24],[.56,.74],[.69,.55],[.74,.34],[.84,.77],[.9,.45],[.94,.76]]){
   const f=(i)=>(A[i]*(1-u)+B[i]*u)*(1-v)+(D[i]*(1-u)+C[i]*u)*v
   const [x,y]=point(f(0),f(1))
   a.ellipse(x,y,Math.max(.6,s*.68),Math.max(.45,s*.36),cover(P.shade,.62))
   for(let j=-1;j<=1;j++)line([[x+j*s*.12,y],[x+j*s*.23,y-(.46+.14*(1-Math.abs(j)))*s]],cover(P.stone,.52),Math.max(.5,s*.06))
  }
 }
 const small=inView(a,[431,261],28)&&data.zones.find(z=>z.id===437497915)
 if(small){
  ground(small.rings[0],cover(P.park,.80),cover(P.edge,.60))
  const f=s>.9&&pitchMarkings('football',small.rings[0])
  if(f){
   const chalk=Math.max(.56,s*.11)
   line(f.halfway.map(project),mark,chalk)
   line(f.circle.map(project),mark,chalk)
   for(const dir of [-1,1]){
   const u=dir*(f.length/2-1),v=Math.min(8.9,f.width*.34)
   const arc=Array.from({length:25},(_,i)=>{const a=Math.PI*(i/24-.5);return f.at(u-dir*v*.64*Math.cos(a),v*Math.sin(a))})
    line(arc.map(project),mark,chalk)
   }
  }
 }
 if(!inView(a,track.center,48))return
 const zone=data.zones.find(z=>z.id===track.id)
 if(!zone)return
 const [outer,inner]=zone.rings
 ground(outer,cover(mix('#a65748',P.stone,.48),.82),cover(P.edge,.69))
 if(inner)ground(inner,cover(P.field,.90))
 if(s>.85&&inner){
  const ring=inner.map(([x,y])=>[track.center[0]+(x-track.center[0])*1.06,track.center[1]+(y-track.center[1])*1.06])
  line(ring.concat([ring[0]]).map(project),cover(P.stone,.68),Math.max(.54,s*.10))
  const cs=Math.cos(track.angle),sn=Math.sin(track.angle)
  const frame=(u,v)=>[track.center[0]+cs*u-sn*v,track.center[1]+sn*u+cs*v]
  const within=[frame(-24,-9),frame(24,-9),frame(24,9),frame(-24,9),frame(-24,-9)]
  line(within.map(project),mark,Math.max(.5,s*.1))
  line([frame(0,-9),frame(0,9)].map(project),mark,Math.max(.5,s*.1))
 }
}

function mesh(a,{x,y,angle=0,id=0}){
 const {cam,point,s,t,P,poly,add,zbuf}=a, h=cam.height(x,y)
 const cs=Math.cos(angle),sn=Math.sin(angle)
 const at=([u,v,z])=>[...point(x+cs*u-sn*v,y+sn*u+cs*v,z,h),((h-329)*RELIEF+z*UP)*s]
 const faces=[]
 const face=(local,color)=>{
  const pts=local.map(at)
  faces.push({pts,color,key:zbuf?.face(id,pts),sort:pts.reduce((sum,p)=>sum+p[1]+p[2],0)/pts.length})
 }
 const prism=(local,depth,color,edge)=>{
  const back=local.map(([x,y,z])=>[x,y-depth/2,z]),front=local.map(([x,y,z])=>[x,y+depth/2,z])
  face(back,color);face(front,color)
  for(let i=0;i<local.length;i++){const j=(i+1)%local.length;face([back[i],back[j],front[j],front[i]],edge)}
 }
 const plate=(u,v,w,d,z,col)=>face([[u-w/2,v-d/2,z],[u+w/2,v-d/2,z],[u+w/2,v+d/2,z],[u-w/2,v+d/2,z]],col)
 const cap=(u,v,w,d,z)=>plate(u,v,w,d,z+.015,P.snow)
 const gableSnow=(w,d,base,ridge)=>{
  const left=[[-w,-d,base],[0,-d,ridge],[0,d,ridge],[-w,d,base]]
  const right=[[0,-d,ridge],[w,-d,base],[w,d,base],[0,d,ridge]]
  face(left,P.snow);face(right,mix(P.snow,P.shade,.14))
 }
 const cube=(u,v,w,d,h,col,z=0)=>prism([[u-w/2,v,z],[u+w/2,v,z],[u+w/2,v,z+h],[u-w/2,v,z+h]],d,col,mix(col,'#28332a',.26))
 const bar=(A,B,col,w=.14)=>{
  const [dx,dy,dz]=B.map((q,i)=>q-A[i]),d=Math.hypot(dx,dy,dz)
  if(d<.001)return
  const p=Math.abs(dz/d)<.9?[-dy,dx,0]:[dz,0,-dx]
  const f=w/2/Math.hypot(...p),offset=p.map(q=>q*f)
  const n=[dy*offset[2]-dz*offset[1],dz*offset[0]-dx*offset[2],dx*offset[1]-dy*offset[0]].map(q=>q/d)
  const side=C=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>C.map((q,k)=>q+i*offset[k]+j*n[k]))
  const q=side(A),r=side(B)
  for(let k=0;k<4;k++){const l=(k+1)%4;face([q[k],q[l],r[l],r[k]],k%2?col:mix(col,'#293228',.22))}
  face(r,col)
 }
 const finish=()=>{
  const [px,py]=at([0,0,0])
  faces.sort((u,v)=>u.sort-v.sort)
  add(py,()=>{
   for(const f of faces){
    a.paint(f.key,()=>poly(f.pts,mix(f.color,P.shadow,t*.23),undefined,0))
   }
   if(id&&!zbuf)a.hits.push([id,[[px-2*s,py],[px-2*s,py-2*s],[px+2*s,py-2*s],[px+2*s,py]],py])
  })
 }
 return {face,cube,bar,prism,cap,gableSnow,finish}
}

export function drawPlayEquipment(a,pieces,{kralovce=false}={}){
 const {s,P}=a
 if(s<.75)return
 const wood='#a78556',roof='#795040',light='#dcc19b'
 for(const [type,x,y,angle] of pieces){
  if(!inView(a,[x,y],9))continue
  const m=mesh(a,{x,y,angle}),{face,cube,bar,prism,cap,gableSnow}=m
  switch(type){
   case 'sand':
    cube(0,0,4.0,3.2,.19,'#9b7955');cap(0,0,3.84,3.02,.206);break
   case 'beds':
    for(const d of [-.65,.65]){cube(0,d,2.05,.75,.32,'#967455');cap(0,d,1.86,.55,.336)}
    break
   case 'shed':
    cube(0,0,2.7,2.45,1.7,light)
    prism([[-1.52,0,1.7],[1.52,0,1.7],[0,0,2.43]],2.68,roof,'#915f47')
    gableSnow(1.47,1.30,1.76,2.46)
    cube(.3,1.23,.56,.035,1.11,roof);break
   case 'wood':
   case 'play':
    for(const u of [-.6,.6])for(const v of [-.55,.55])bar([u,v,0],[u,v,2.42],wood,.16)
    cube(0,0,1.47,1.25,.18,wood,1.13)
    prism([[-.83,0,2.36],[.83,0,2.36],[0,0,2.88]],1.47,type==='play'?'#ad5949':roof,roof)
    gableSnow(.79,.70,2.40,2.91)
    for(const dz of [-.29,.29])bar([.63,dz,1.28],[2.25,dz,.15],type==='play'?'#dca748':'#a79165',.18)
    face([[.63,-.31,1.25],[.63,.31,1.25],[2.25,.31,.16],[2.25,-.31,.16]],mix(type==='play'?'#dbae48':light,P.snow,.50));break
   case 'green-slide':
    for(const d of [-.32,.32]){
     bar([-.57,d,0],[.31,d,1.53],wood,.14)
     bar([.54,d,0],[.31,d,1.53],wood,.13)
     bar([.36,d,1.52],[2.46,d,.17],'#3e7950',.13)
    }
    for(let i=1;i<=5;i++)bar([-.57+i*.147,-.32,i*.255],[-.57+i*.147,.32,i*.255],wood,.09)
    face([[.31,-.34,1.48],[.31,.34,1.48],[2.46,.34,.15],[2.46,-.34,.15]],mix('#518351',P.snow,.27))
    break
   case 'balance':
    for(const u of [-1.4,0,1.4])bar([u,0,0],[u,0,.53],wood,.22)
    bar([-1.8,0,.48],[1.8,0,.68],wood,.27);break
   case 'swing':
    for(const u of [-1.15,1.15])for(const v of [-.68,.68])bar([u,v,0],[u,0,2.15],wood,.13)
    bar([-1.3,0,2.14],[1.3,0,2.14],wood,.14)
    for(const u of [-.62,.62]){for(const d of [-.18,.18])bar([u+d,0,2.1],[u+d,0,.59],'#6b6b5b',.055);cube(u,0,.48,.28,.09,wood,.52)}
    break
   case 'climb':
    for(const u of [-1.4,1.4])bar([u,0,0],[u,0,2.44],wood,.14)
    bar([-1.53,0,2.39],[1.53,0,2.39],wood,.15)
    for(const dx of [-.32,.32])bar([.64+dx,0,.2],[.64+dx,0,2.36],'#ba905b',.07)
    for(let i=1;i<=5;i++)bar([.32,0,i*.38],[.96,0,i*.38],'#ba905b',.07)
    bar([-.69,0,.22],[-.69,0,2.36],'#b89266',.08)
    break
   case 'rope':
   case 'rope-red': {
    const cord=type==='rope-red'?'#ad5949':'#b98146'
    if(type==='rope-red')bar([0,0,0],[0,0,3.16],'#ae4438',.16)
    for(const u of [-1,1])for(const v of [-1,1]){
     const top=[0,0,2.95],foot=[u*1.72,v*1.35,0]
     bar(foot,top,cord,.12)
     for(const f of [.24,.46,.68])for(const n of [0,1]){
      const a=[foot[0]*(1-f),foot[1]*(1-f),top[2]*f],b=[a[0]*(n?1:-1),a[1]*(n?-1:1),a[2]]
      bar(a,b,cord,.065)
     }
    }
    break
   }
   case 'rocker':
    if(kralovce){
     const coil='#d3ad3e'
     for(let i=0;i<8;i++){
      const a=i*Math.PI/2,b=(i+1)*Math.PI/2
      bar([.13*Math.cos(a),.13*Math.sin(a),.06+.044*i],[.13*Math.cos(b),.13*Math.sin(b),.104+.044*i],coil,.08)
     }
     cube(0,0,.56,.27,.12,'#325e82',.48)
     for(const v of [-.23,.23]){
      bar([-.30,v,.47],[-.26,v,.91],'#376a91',.075)
      bar([-.26,v,.91],[.32,v,.78],'#376a91',.075)
      bar([.32,v,.78],[.31,v,.47],'#d2ad48',.073)
     }
     bar([.32,-.23,.78],[.32,.23,.78],'#dbbb63',.073)
     break
    }
    bar([0,0,0],[0,0,.49],'#575f69',.19)
    cube(0,0,.93,.32,.30,'#c85b49',.54)
    bar([.13,0,.72],[.34,0,1.05],'#c99149',.15)
    break
   case 'seesaw':
    if(kralovce){
     bar([0,0,0],[0,0,.86],'#815238',.28)
     bar([-1.9,0,.71],[1.9,0,.86],'#895b43',.18)
     for(const u of [-1.65,1.65]){
      const z=u<0?.72:.85,v=u<0?u+.34:u-.34
      cube(u,0,.46,.39,.09,'#4e8d71',z)
      for(const w of [-.13,.13])bar([v,w,z],[v,w,z+.34],'#ad4e3a',.074)
      bar([v,-.13,z+.34],[v,.13,z+.34],'#ad4e3a',.075)
     }
     break
    }
    bar([0,0,0],[0,0,.83],'#536777',.21)
    bar([-1.72,0,.69],[1.72,0,1.02],'#cb9a51',.16)
    for(const u of [-1.25,1.25])cube(u,0,.43,.33,.10,'#bd6553',u<0?.69:.96)
    break
   case 'pingpong':
    for(const u of [-.84,.84])cube(u,0,.17,1.11,.75,kralovce?'#d9d7c8':'#87939d')
    cube(0,0,2.72,1.52,.11,kralovce?'#609480':'#5b8391',.75)
    if(kralovce)face([[-1.32,-.72,.87],[1.32,-.72,.87],[1.32,.72,.87],[-1.32,.72,.87]],mix('#609480',P.snow,.29))
    else cap(0,0,2.64,1.44,.86)
    bar([0,-.8,.91],[0,.8,.91],'#596977',.11)
    break
   case 'mini-goal':{
    const metal='#b7c3c4'
    for(const u of [-1.1,1.1]){
     bar([u,0,0],[u,0,1.27],metal,.083)
     bar([u,0,1.27],[u,.68,.07],metal,.068)
     bar([u,0,.07],[u,.68,.07],metal,.068)
    }
    bar([-1.1,0,1.27],[1.1,0,1.27],metal,.083)
    bar([-1.1,.68,.07],[1.1,.68,.07],metal,.068)
    break
   }
   case 'merry':{
    const R=1.22,n=10,vertices=Array.from({length:n},(_,i)=>[R*Math.cos(i*2*Math.PI/n),R*Math.sin(i*2*Math.PI/n),.28])
    face(vertices,mix('#bd6352',P.snow,.5))
    for(const i of [0,3,6,9]){
     const [u,v]=vertices[i]
     bar([u*.8,v*.8,.25],[0,0,1.17],'#bf6254',.105)
    }
    break
   }
   case 'hill':
    prism([[-1.52,0,0],[-.65,0,1.05],[.45,0,1.18],[1.69,0,0]],2.07,mix(P.edge,P.snow,.56),P.snow)
    for(const d of [-.5,.5])face([[.36,d-.30,1.16],[.36,d+.30,1.16],[2.02,d+.3,.15],[2.02,d-.30,.15]],'#bed3d9')
    break
  }
  m.finish()
 }
}

export function drawSchoolObjects(a){
 if(a.s<.75)return
 for(const site of schoolGardens)drawPlayEquipment(a,site.pieces)
 const {id,position:[x,y],angle}=schoolBears
 if(!inView(a,[x,y],5))return
 const b=mesh(a,{x,y,angle,id}),steel='#30342d',edge='#4a4b41'
 b.cube(0,0,3.42,.97,.20,'#b4b2aa')
 b.cap(0,0,3.37,.91,.204)
 // The August 2026 street view shows two rounded dark lobes with an
 // opening toward the centre. Geometry below the planting is approximate.
 const lobe=(outline,v)=>b.prism(outline.map(([u,z])=>[u,v,z]),.18,steel,edge)
 lobe([[-.30,.24],[-.89,.25],[-1.28,.45],[-1.51,.85],[-1.60,1.14],[-1.53,1.47],[-1.33,1.77],[-1.02,1.97],[-.69,2.1],[-.41,2.03],[-.20,1.86],[-.08,1.60],[-.10,1.42],[-.36,1.54],[-.53,1.49],[-.64,1.33],[-.68,1.11],[-.62,.76],[-.46,.50]],-.25)
 lobe([[.37,.22],[.1,.38],[-.10,.59],[-.26,.84],[-.28,1.07],[-.12,.91],[.07,.91],[.25,1.03],[.36,1.25],[.38,1.55],[.35,2.01],[.62,2.02],[.91,1.91],[1.18,1.70],[1.38,1.44],[1.53,1.08],[1.58,.80],[1.52,.57],[1.34,.38],[.96,.28]],.23)
 b.finish()
}
