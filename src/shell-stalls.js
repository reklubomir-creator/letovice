import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// White roofs north of the Shell exit. Footprints from ČÚZK, appearance
// from September 2026 Street View; the displays are stylised.
export const shellStalls=[
 {kind:'kite-and-wicker',ring:[[-158.61,-1826.51],[-149.92,-1832.27],[-144.59,-1824.03],[-153.63,-1818.08]],height:2.55,ridge:1.04},
 {kind:'wicker-shelter',ring:[[-147.11,-1830.04],[-137.91,-1835.30],[-134.23,-1829.59],[-143.37,-1823.88]],height:2.5,ridge:.9},
]
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function drawShellStalls(a){
 const {point,cam,s,P,t,zbuf,poly,line,add,visible,c}=a
 for(const {kind,ring,height:h,ridge} of shellStalls){
  const center=lerp(lerp(ring[0],ring[2],.5),lerp(ring[1],ring[3],.5),.5)
  if(!visible(...point(...center),15*s))continue
  const base=cam.height(...center),e=(base-329)*RELIEF*s
  const w=Math.hypot(ring[1][0]-ring[0][0],ring[1][1]-ring[0][1]),d=Math.hypot(ring[3][0]-ring[0][0],ring[3][1]-ring[0][1])
  const at=(u,v)=>lerp(lerp(ring[0],ring[1],u/w),lerp(ring[3],ring[2],u/w),v/d)
  const p=([u,v,z])=>[...point(...at(u,v),z,base),e+z*UP*s]
  const timber=mix('#684639',P.shadow,t*.27),brown=mix('#9e6335',P.shadow,t*.22),wicker=mix('#c78b4b',P.shadow,t*.25)
  const faces=[]
  const face=(coords,fill,detail)=>{
   const ps=coords.map(p),depth=ps.reduce((a,q)=>a+q[1]+q[2],0)/ps.length
   faces.push({ps,fill,depth,key:zbuf?.face(0,ps),detail})
  }
  const rect=(u,v,x,y,z)=>[[u,v,z],[x,v,z],[x,y,z],[u,y,z]]
  const block=(u,v,x,y,z,H,fill)=>{
   const lo=rect(u,v,x,y,z),hi=rect(u,v,x,y,z+H)
   for(let i=0;i<4;i++)face([lo[i],lo[(i+1)%4],hi[(i+1)%4],hi[i]],fill)
   face(hi,fill)
  }
  face(rect(.12,.12,w-.12,d-.12,.04),mix(P.pave,P.snow,.24))
  for(const u of [.28,w*.5,w-.28])for(const v of [.34,d-.30])block(u-.10,v-.105,u+.10,v+.105,.04,h-.04,timber)
  face([[.3,.32,.08],[w-.3,.32,.08],[w-.3,.32,h],[.3,.32,h]],mix('#a8a095',P.shade,t*.30))
  for(const u of [.28,w-.28])face([[u,.34,h],[u,d-.30,h],[u,d*.5,h+ridge]],mix('#d1d1cb',P.shade,t*.35))
  for(const [v,z,Z] of [[0,h,h+ridge],[d*.5,h+ridge,h]]){
   const V=v+d*.5
   face([[0,v,z],[w,v,z],[w,V,Z],[0,V,Z]],mix(v?'#eeeae3':'#d6d8d8',P.snow,.54),()=>{
    if(s<2)return
    for(let i=1;i<12;i++){
     const u=w*i/12
     line([p([u,v,z+.01]),p([u,V,Z+.01])],mix('#aaadb0',P.snow,.50),.06*s)
    }
   })
  }
  for(const v of [.035,d-.035])face([[0,v,h-.10],[w,v,h-.10],[w,v,h],[0,v,h]],mix('#9a9386',P.shade,t*.23))
  for(const [i,u] of [w*.22,w*.56,w*.77].entries()){
   const v=d-.72-i*.16
   block(u-.58,v-.3,u+.58,v+.32,.05,.79,timber)
   block(u-.65,v-.34,u+.65,v+.37,.84,.075,brown)
   for(const [j,l] of [u-.31,u+.28].entries()){
    const H=.38+j*.13-i*.035, R=.24+j*.045
    for(const dv of [-.20,.12])face([[l-R*.79,v+dv,.92],[l+R*.79,v+dv,.92],[l+R,v+dv,.92+H],[l-R,v+dv,.92+H]],j?wicker:brown)
    face(rect(l-R,v-.20,l+R,v+.12,.92+H),mix(brown,P.ink,.32),()=>{
     if(s>2.8)line([p([l-R*.78,v,.99+H]),p([l,v,1.14+H]),p([l+R*.78,v,.99+H])],wicker,.092*s)
    })
   }
  }
  if(kind==='kite-and-wicker'){
   const kites=[[d*.41,1.86,.45,'#ebc738'],[d*.58,1.55,.37,'#df6556'],[d*.73,1.97,.41,'#5797c6']]
   for(const [v,z,r,col] of kites)face([[.23,v,z+r],[.23,v+r*.78,z],[.23,v,z-r*1.12],[.23,v-r*.78,z]],col,()=>{
    if(s<=2.5)return
    line([p([.22,v,z-r*1.1]),p([.22,v-.12,z-r-.27]),p([.22,v+.10,z-r-.52])],timber,.055*s)
   })
   const v=d-.28
   face([[w*.32,v,.18],[w*.67,v,.18],[w*.67,v,.77],[w*.32,v,.77]],'#f2e4ae',()=>{
    if(s<5)return
    const L=p([w*.36,v,.63]),R=p([w*.64,v,.63])
    if(R[0]<=L[0])return
    c.save();c.translate(L[0],L[1]);c.rotate(Math.atan2(R[1]-L[1],R[0]-L[0]))
    c.font='bold '+Math.max(.22*s,6)+'px sans-serif';c.fillStyle='#504135';c.fillText('PROUTĚNÉ ZBOŽÍ',0,0,Math.hypot(R[0]-L[0],R[1]-L[1]));c.restore()
   })
  }
  faces.sort((f,g)=>f.depth-g.depth)
  add(point(...center)[1],()=>{for(const f of faces)a.paint(f.key,()=>{poly(f.ps,f.fill);f.detail?.()})})
 }
}
