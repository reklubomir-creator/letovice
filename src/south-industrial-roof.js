import {mix} from './palette.js'
// Approximate roof-mounted photovoltaic rows and roof-sheet divisions, all
// traced inside the existing roofs in ČÚZK. No extra volumes, signs or heights.
const xy=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const strip=(q,t,u)=>[xy(q[0],q[3],t),xy(q[1],q[2],t),xy(q[1],q[2],u),xy(q[0],q[3],u)]
// clockwise quads along the longer edge of actual roof sections
export const southSolarQuads=new Map([
 [113989026,[
 [[565.7,943.0],[583.2,948.4],[581.8,953.1],[565.5,946.4]],
 [[585.3,960.1],[602.4,965.0],[602.1,968.1],[584.7,962.7]],
 [[562.3,965.2],[579.3,970.4],[578.4,973.5],[561.3,968.3]],
 [[574.2,981.1],[603.9,990.2],[603.3,992.4],[573.5,983.4]],
 ]],
 [113988656,Array.from({length:15},(_,i)=>{
  const A=[357.6,1144.5],B=[375.4,1141.0],C=[385.3,1192.3],D=[367.5,1195.8];return strip([A,B,C,D],i/15,(i+.62)/15)
 })],
])
export const southSheetQuads=new Map([
 [113988606,[
  {q:[[377.1,916.7],[421.5,902.2],[432.7,938.0],[390.1,952.1]],color:'#b8b8b4',n:9},
  {q:[[423.1,901.7],[467.4,887.2],[485.0,942.8],[440.5,957.9]],color:'#a78578',n:9},
  {q:[[419.7,985.0],[452.0,974.5],[460.7,1004.6],[429.3,1014.8]],color:'#a0a4a4',n:3},
 ]],
 [113989549,[{q:[[386.6,1135.0],[421.0,1128.0],[436.5,1204.0],[401.7,1211.4]],color:'#b69887',n:2}]],
 [113989086,[{q:[[377.0,1135.5],[380.2,1134.9],[395.1,1213.8],[392.7,1214.4]],color:'#aeb6b7',n:1}]],
 [113989137,[{q:[[1135,-202],[1175,-219],[1209,-184],[1152,-154]],color:'#abb2b2',n:4}]],
])
export function paintSouthIndustrialRoof(a,b){
 const {point,poly,line,s,P,t,c}=a,solar=southSolarQuads.get(b.id),sheets=southSheetQuads.get(b.id)
 if(!solar&&!sheets)return false
 // Roof plane itself is already painted and depth-registered. Clip to its
 // footprint so the roof paint cannot cover streets or other structures.
 c.save();c.beginPath();for(const ring of b.rings){let ps=ring.map(p=>point(...p,b.H,b.base));c.moveTo(...ps[0]);for(const p of ps.slice(1))c.lineTo(...p);c.closePath()}c.clip('evenodd')
 const paint=(q,col,edge)=>poly(q.map(p=>point(...p,b.H+.018,b.base)),col,edge,.045*s)
 if(sheets)for(const {q,n,color} of sheets){
  for(let i=0;i<n;i++)paint(strip([q[0],q[3],q[2],q[1]],(i+.12)/n,(i+.37)/n),mix(color,P.snow,.30+t*.20))
 }
 if(solar)for(const q of solar){
  paint(q,mix('#475c6c',P.shadow,.2*t),'#91a0a5')
  if(s>2){let panels=Math.max(2,Math.round(Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])/1.65));for(let i=1;i<panels;i++){const u=xy(q[0],q[1],i/panels),v=xy(q[3],q[2],i/panels);line([u,v].map(p=>point(...p,b.H+.025,b.base)),'#9babb0',.045*s)}}
 }
 c.restore();return true
}
