import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {pivniceUpperBay as ring} from './west-square-layout.js'

export function drawPivniceBay(a,b){
 const {s,point,zbuf,poly,line,c,P}=a
 const p=(pt,z)=>[...point(...pt,z,b.base),((b.base-329)*RELIEF+z*UP)*s]
 const foot=3.10,top=6.9
 const surfaces=[]
 for(let i=0;i<ring.length;i++){
  const A=ring[i],B=ring[(i+1)%ring.length],u=p(B,foot),v=p(A,foot)
  if(v[0]-u[0]<.16)continue
  const pts=[u,v,p(A,top),p(B,top)]
  const sign=i===1?{u,v,len:Math.hypot(B[0]-A[0],B[1]-A[1])}:null
  surfaces.push({pts,col:mix(i===1?'#d4c3b3':'#e4d8c8',P.shade,.18),sign})
 }
 const [L,R,V,U]=ring,M=[(L[0]+R[0])/2,L[1]],N=[(U[0]+V[0])/2,U[1]]
 const roofA=[p(L,top),p(U,top),p(N,top+.72),p(M,top+.72)]
 const roofB=[p(M,top+.72),p(N,top+.72),p(V,top),p(R,top)]
 surfaces.push({pts:[p(L,top),p(M,top+.72),p(R,top)],col:'#b58a78'},
  {pts:[p(U,top),p(N,top+.72),p(V,top)],col:'#bd9684'},
  {pts:roofA,col:mix('#885f50',P.snow,.56),roof:true},{pts:roofB,col:mix('#8d665a',P.snow,.72),roof:true})
 const stage=surfaces.map(o=>({...o,key:zbuf?.face(b.id,o.pts)}))
 return ()=>{for(const {pts,col,key,roof,sign} of stage)a.paint(key,()=>{
  poly(pts,col)
  if(roof)line(pts.slice(0,2),mix('#674c41',P.shade,.18),.13*s)
  if(sign){
   const {u,v,len}=sign,dx=(v[0]-u[0])/len,dy=(v[1]-u[1])/len
   if(dx<.10*s)return
   c.save();c.transform(dx,dy,0,1,(u[0]+v[0])/2,(u[1]+v[1])/2)
   a.box(-.97,-1.69*s,1.94,1.21*s,mix('#303033',P.shade,.18))
   c.font='bold '+(.37*s)+'px sans-serif';c.textAlign='center';c.fillStyle='#eee4d2'
   c.fillText('PIVNICE',0,-1.18*s,1.75);c.fillText('U ŘEKY',0,-.72*s,1.75)
   c.restore()
  }
 })}
}
