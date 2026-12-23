import {geo,UP,RELIEF} from './geo.js'
import {mix} from './palette.js'
// KODA record 4354, survey 26 March 2009. Height and radii are illustrative.
export const ceramicChimney={id:-170305,position:geo([16.5722431,49.5482989]),height:18,baseRadius:1.55,topRadius:.95}
export const storkSeason=date=>{const m=Number(date?.slice(5,7));return m>=4&&m<=8}
export function chimneyGeometry(profile=ceramicChimney){
 const {position:[x,y],height:H,baseRadius:R,topRadius:r,glazed}=profile
 const ring=(z,rad)=>Array.from({length:12},(_,i)=>[x+rad*Math.cos(i*Math.PI/6),y+rad*Math.sin(i*Math.PI/6),z])
 const levels=(profile.bands||[[0,R],[1.3,R],[H-.85,r],[H-.65,r*1.16],[H,r*1.16],[H+.12,r*1.16],[H+.18,r*1.38],[H+.55,r*1.45]]).map(([z,rad])=>ring(z,rad))
 const colors=profile.bands?profile.bands.map(b=>b[2]):glazed?['#8c614e','#965e46','#754f42','#ab7554','#596660','#a79160','#865344']:['#875743','#aa624a','#75463c','#b36b4e','#705044','#604b35','#795e3e']
 const faces=[]
 for(let k=0;k<levels.length-1;k++)for(let i=0;i<12;i++){
  const j=(i+1)%12
  faces.push({points:[levels[k][i],levels[k][j],levels[k+1][j],levels[k+1][i]],color:colors[k],shade:.08+.23*(1+Math.cos(i*Math.PI/6))/2})
 }
 faces.push({points:levels.at(-1),color:'#6e5235',shade:.08})
 return faces
}
export function drawCeramicChimney(a,profile=ceramicChimney){
 const {id,position:[x,y],height:H}=profile
 const {point,visible,s,cam,add,P,poly,line,zbuf}=a
 const base=cam.height(x,y),[X,Y]=point(x,y,0,base)
 if(!visible(X,Y,(H+4)*s))return
 const vertex=([u,v,z])=>[...point(u,v,z,base),(base-329)*RELIEF*s+z*UP*s]
 const faces=chimneyGeometry(profile).map(f=>{const vs=f.points.map(vertex);return {...f,vs,key:zbuf?.face(id,vs),depth:vs.reduce((n,p)=>n+p[1]+p[2],0)/vs.length}})
 faces.sort((u,v)=>u.depth-v.depth)
 add(Y,()=>{
  for(const f of faces)a.paint(f.key,()=>poly(f.vs,mix(f.color,P.shadow,f.shade),P.ink,.07*s))
  const [tx,ty]=point(x,y,H+.55,base)
  if(s>1.3&&profile===ceramicChimney){
   for(let i=0;i<8;i++){
    const t=i*Math.PI/4
    line([[tx+Math.cos(t)*s*1.28,ty+Math.sin(t)*s*.51],[tx+Math.cos(t+.9)*s*1.36,ty+Math.sin(t+.9)*s*.56]],'#3e3228',.12*s)
   }
   if(storkSeason(a.activity?.date))for(const side of [-1,1]){
    const bx=tx+side*.52*s,by=ty-.60*s
    line([[bx-.12*s,by+.15*s],[bx-.12*s,ty],[bx+.11*s,ty]],'#bb5035',.09*s)
    a.ellipse(bx,by,.40*s,.26*s,'#f3eee5')
    a.ellipse(bx-side*.19*s,by+.04*s,.20*s,.15*s,'#29282c')
    line([[bx+side*.19*s,by],[bx+side*.30*s,by-.43*s],[bx+side*.38*s,by-.57*s]],'#f3eee5',.16*s)
    line([[bx+side*.38*s,by-.57*s],[bx+side*.74*s,by-.52*s]],'#c44b32',.09*s)
   }
  }
  if(!zbuf)a.hits.push([id,[[X-1.6*s,Y],[tx-1.6*s,ty],[tx+1.6*s,ty],[X+1.6*s,Y]],Y])
 })
}
