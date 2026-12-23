import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

// Zámecká 1047/33a: four residential levels, 12 apartments (RÚIAN),
// garage/retaining level exposed towards the lower V Potůčkách street.
// August 2026 east and west street views; dimensions approximate.
export const potuckyApartments={id:113989669,levels:4,eaves:11.8,wall:'#b7a58d',roof:'#d3d4d0',
 eastEdge:1,deckDepth:3.15,deckHeight:.09,garageBase:-2.42,
 balconySpans:[[.22,.49],[.72,.92]],balconyFloors:[2.9,5.75,8.6],
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=jFf_ZXKC24UeBJoNVMLvzw&heading=275&pitch=12',
 westSource:'https://www.google.com/maps/@?api=1&map_action=pano&pano=7TElF91eqAcY_dWg3Lhyzw&heading=90'
}
export function potuckyBase(b,terrain){return terrain(b.x,b.y)+2.35}
export function potuckyFrame(ring){
 const V=ring[2],N=ring[1],dx=N[0]-V[0],dy=N[1]-V[1],len=Math.hypot(dx,dy)
 return (u,v)=>[V[0]+u*dx-dy/len*v,V[1]+u*dy+dx/len*v]
}
export function paintPotuckyFacade(a,b,f,{L,h,shade}){
 if(b.id!==potuckyApartments.id)return false
 const {s,box,line,c,path,P}=a
 c.save();path(f.outline);c.clip()
 const col=k=>mix(k,P.shadow,shade),Y=z=>-z*s*UP
 const win=(u,z,w=1.38,d=1.32)=>{let x=L*u-w*s/2,y=Y(z+d)
  box(x-.04*s,y-.04*s,(w+.08)*s,d*s*UP+.08*s,col('#b0a18d'))
  box(x,y,w*s,d*s*UP,col('#eee9dd'))
  box(x+.07*s,y+.07*s,(w-.14)*s,d*s*UP-.14*s,col('#495c68'))
  if(s>1.3)box(x+.49*w*s,y,.055*s,d*s*UP,col('#eee9dd'))
 }
 // East side: two balcony stacks and four actual residential rows.
 if(f.j===potuckyApartments.eastEdge){
  for(let k=0;k<4;k++){
   const floor=k*2.85
   for(const u of [.11,.55,.64,.965])win(u,floor+.91,1.30,1.25)
   for(const [u,v] of potuckyApartments.balconySpans){
    if(k===0&&u>.6)continue
    for(const w of [u+.045,v-.045])win(w,floor+.26,.74,2.1)
   }
  }
  // Entry on the elevated deck and ground-floor spandrel.
  box(L*.52,Y(2.24),L*.087,2.24*s*UP,col('#8b6957'))
  box(L*.534,Y(2.1),L*.055,2.02*s*UP,col('#435058'))
  box(L*.71,Y(1.02),L*.29,1.02*s*UP,col('#a79a87'))
 }else{
  const count=Math.floor(f.len/3.3)
  for(let k=0;k<4;k++)for(let j=0;j<count;j++)win((j+.5)/count,.91+k*2.85)
  // On the Zámecká front a low shop-floor band is visible behind the crown.
  if(f.j===9||f.j===10){
   box(0,Y(2.35),L,2.35*s*UP,col('#a39a8b'))
   for(let j=0;j<count;j++)win((j+.5)/count,.30,1.75,1.65)
  }
 }
 c.restore();return true
}
export function potuckyParts(a,b){
 if(b.id!==potuckyApartments.id||!b.faces.some(f=>f.j===potuckyApartments.eastEdge))return
 const {point,s,P,poly,line,t,zbuf}=a,{base}=b,p0=potuckyFrame(b.rings[0]),Z0=(base-329)*RELIEF*s
 const p=(u,v,z)=>[...point(...p0(u,v),z,base),Z0+z*s*UP]
 const faces=[],strokes=[]
 const face=(coord,color)=>{let pp=coord.map(v=>p(...v));faces.push({pp,color,key:zbuf?.face(b.id,pp),d:pp.reduce((s,[x,y,z])=>s+y+z,0)/pp.length})}
 const platform=(u,U,v,z,H,fill)=>{face([[u,v,z],[U,v,z],[U,v,H],[u,v,H]],fill);face([[u,0,z],[u,v,z],[u,v,H],[u,0,H]],mix(fill,'#725f5a',.19));face([[U,0,z],[U,v,z],[U,v,H],[U,0,H]],mix(fill,'#a78d7e',.27));face([[u,0,H],[U,0,H],[U,v,H],[u,v,H]],'#a59c8a')}
 const {deckDepth:d,deckHeight:h,garageBase:g}=potuckyApartments
 platform(-.035,1.035,d,g,h,'#afa89c')
 // Grey vertically ribbed garage doors. Front sits behind the roadway.
 for(let i=0;i<6;i++){
  const u=.025+i*.167,U=u+.132, z=g+.10,H=g+2.18,v=d+.012
  face([[u,v,z],[U,v,z],[U,v,H],[u,v,H]],'#747b7c')
  if(s>1.6)for(let j=1;j<8;j++){const f=u+(U-u)*j/8;strokes.push({pp:[p(f,v+.006,z),p(f,v+.006,H)],color:'#969995',w:.045})}
 }
 const rails=(u,U,v,z)=>{strokes.push({pp:[p(u,v,z+.85),p(U,v,z+.85)],color:'#3e3935',w:.08})
  const n=Math.max(2,Math.floor((U-u)*18/0.55));for(let i=0;i<=n;i++){const f=u+(U-u)*i/n;strokes.push({pp:[p(f,v,z),p(f,v,z+.85)],color:'#3e3935',w:.052})}}
 rails(-.035,1.035,d,h)
 for(const [u,U] of potuckyApartments.balconySpans)for(const z of potuckyApartments.balconyFloors){
  platform(u,U,1.35,z-.18,z,'#b4aa96')
  // masonry sides and open dark vertical steel rails on the long edges
  face([[u,0,z],[u,1.35,z],[u,1.35,z+.89],[u,0,z+.89]],'#b4aa96')
  face([[U,0,z],[U,1.35,z],[U,1.35,z+.89],[U,0,z+.89]],'#b4aa96')
  rails(u,U,1.35,z)
 }
 faces.sort((u,v)=>u.d-v.d)
 return ()=>{for(const f of faces)a.paint(f.key,()=>poly(f.pp,mix(f.color,P.shadow,.32*t),'#4a434e60',.063*s))
  if(s>1.05)for(const q of strokes)line(q.pp,mix(q.color,P.shadow,.32*t),q.w*s)
 }
}
