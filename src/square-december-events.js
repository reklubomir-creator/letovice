import {RELIEF,UP,random,squareAccessGap,squareAccessWidth} from './geo.js'
import {mix} from './palette.js'

const cut=(day,hour)=>Date.parse(`2026-12-${day}T${hour}:00:00+01:00`)/60000
// The photographs of the 2025 edition (Letovický zpravodaj 2/2026,
// p. 10) show two dark covered booths against the town hall frontage and
// a dense but informal crowd. Candidate locations remain deterministic,
// and the pedestrian renderer filters them against static clearance and
// the emergency service lane. Counts are illustrative, not attendance data.
function christmasSoupVisitors(){
 const r=random(241226),pts=[]
 const group=(x,y,nx,ny,gapX,gapY,skew=0)=>{
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
   const X=x+i*gapX+(j%2?.28:0)+(r()-.5)*.51,Y=y+j*gapY+(X-x)*skew+(r()-.5)*.48
   if(r()<.94)pts.push([X,Y])
  }
 }
 // Two short groups in front of the serving booths, then the square.
 group(-43,10.8,27,6,1.23,1.20,.10)
 group(-46,-9.6,17,13,1.25,1.23,.04)
 group(-24,-8.4,19,12,1.25,1.26,.02)
 group(-4,-8.0,17,13,1.26,1.26,.08)
 group(14,-7.8,13,10,1.28,1.26,.08)
 for(let i=pts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pts[i],pts[j]]=[pts[j],pts[i]]}
 return pts
}
export const decemberEvents=[
 {key:'zlata-nedele',id:-170620,start:cut(20,12),end:cut(20,15),focus:[-5,-9],props:[
  {kind:'food',p:[-5,-9],w:5,d:2.4,label:'ADVENTNÍ ZABIJAČKA'},
  {kind:'drink',p:[3,-9],w:4.1,d:2.25,label:'SVAŘÁK'},
  {kind:'photo',p:[-1,7],w:3.85,d:1.55,label:'FOTOKOUTEK'}
 ],visitors:[[-8,-5.7],[-5.7,-5.8],[-3.9,-4.8],[.8,-6.5],[3.3,-6.4],[4.3,-4.7],[-2.2,4.6],[.6,4.4]]},
 {key:'stedrodenni-polevka',id:-170624,start:cut(24,12),end:cut(24,14),focus:[-33,16.3],crowdLimit:220,props:[
  {kind:'soup',p:[-33,16.3],w:5.5,d:2.6,label:'POLÉVKA PRO CHUDÉ A BOHATÉ',frontage:true},
  {kind:'music',p:[-4,9],w:4.5,d:2.55,label:'KOLEDY'},
  {kind:'lantern',p:[-16,17.4],w:4.35,d:2.35,label:'BETLÉMSKÉ SVĚTLO',frontage:true}
 ],visitors:christmasSoupVisitors()}
]
export const eventAt=minute=>decemberEvents.find(e=>minute>=e.start&&minute<e.end)||null
const visitorLayout=new WeakMap()
export function decemberVisitors(event,clearance){
 if(!event.crowdLimit)return event.visitors
 let list=visitorLayout.get(clearance)
 if(list)return list
 list=[]
 const counts=[0,0,0],caps=[82,72,66]
 const area=p=>p[0]<-24?0:p[0]<0?1:2
 for(const [i,p] of [...event.visitors,...event.visitors].entries()){
  if(list.length>=event.crowdLimit)break
  const k=area(p)
  if(i<event.visitors.length&&counts[k]>=caps[k])continue
  if(!clearance.safe(p,.52)||clearance.inRoad(p)||squareAccessGap(p)<squareAccessWidth/2+.60)continue
  if(event.props.some(o=>Math.abs(p[0]-o.p[0])<o.w/2+.63&&Math.abs(p[1]-o.p[1]-.09*(p[0]-o.p[0]))<o.d/2+.63))continue
  if(list.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1.10))continue
  list.push(p);counts[k]++
 }
 visitorLayout.set(clearance,list)
 return list
}

export function drawDecemberScene(a){
 const event=eventAt(a.clockMinute)
 if(!event||a.s<.85)return
 const {s,c,point,line,poly,ellipse,visible,P,box,glow}=a
 for(const {kind,p:[x,y],w,d,label,frontage} of event.props){
  if(!visible(...point(x,y),17*s))continue
  const p=(u,v,z=0)=>point(x+u,y+.09*u+v,z)
  const pv=([u,v,z])=>[...p(u,v,z),((a.cam.height(x+u,y+.09*u+v)-329)*RELIEF+z*UP)*s]
  const surface=(u,v,W,D,z)=>[[u-W/2,v-D/2,z],[u+W/2,v-D/2,z],[u+W/2,v+D/2,z],[u-W/2,v+D/2,z]]
  const wood=mix('#8f6650',P.shade,.24),dark=mix('#35424a',P.shadow,.26),linen=mix('#eee9dd',P.snow,.5)
  function face(points,col,depth=true){
   const ps=points.map(pv)
   poly(ps,col)
   if(depth&&s>=1.15)(a.staticDepthFaces??=[]).push(ps)
   return ps
  }
  function block(u,v,W,D,base,h,tone){
   const lo=surface(u,v,W,D,base),hi=surface(u,v,W,D,base+h)
   for(let i=0;i<4;i++){const j=(i+1)%4;face([lo[i],lo[j],hi[j],hi[i]],mix(tone,P.shadow,.14+i*.055))}
   return face(hi,tone)
  }
  // Small static volunteers and musicians. Generic winter-clad figures,
  // not depictions of identifiable real people. Dimensions match walkers.
  const worker=(u,v,z,coat,lower=true)=>{
   if(lower){for(const k of [-.12,.12])line([p(u+k,v,z),p(u+k,v,z+.76)],'#343b41',.14*s)}
   block(u,v,.43,.27,z+.72,.60,coat)
   const [X,Y]=p(u,v,z+1.49)
   ellipse(X,Y,.15*s,.19*s,'#d7ad90')
   ellipse(X,Y-.085*s,.161*s,.115*s,mix(coat,'#363f48',.42))
   for(const k of [-1,1])line([p(u+k*.22,v,z+1.21),p(u+k*.34,v-.25,z+.96)],coat,.13*s)
  }
  const screen=p(0,d*.60,0)
  a.shadow(...p(0,0),w*.60*s,d*.39*s)
  a.add(screen[1],()=>{
   let hit=null
   if(kind==='photo'){
    hit=face(surface(0,0,w,d,.18),mix('#ad8871',P.snow,.38))
    for(const u of [-w*.48,w*.48])block(u,.0,.22,.33,.15,2.45,wood)
    face([[-w/2,0,2.37],[w/2,0,2.37],[w/2,0,2.68],[-w/2,0,2.68]],wood)
    for(const u of [-1.52,-.96,-.40,.17,.73,1.30,1.60]){
     const [a0,b0]=p(u,0,2.63)
     ellipse(a0,b0,.112*s,.115*s,'#f8da7a')
    }
    for(const u of [-1.48,1.48])block(u,.12,.43,.45,.17,.65,mix('#316556',P.snow,.22))
   }else if(kind==='music'){
    hit=block(0,0,w,d,0,.22,mix('#b99678',P.snow,.34))
    if(event.key==='stedrodenni-polevka')for(const [u,col] of [[-1.3,'#41464f'],[.05,'#963e40'],[1.25,'#36514d']])worker(u,.50,.22,col)
    for(const u of [-1.3,1.25]){
     line([p(u,.46,.24),p(u,.46,1.18)],dark,.075*s)
     face([[u-.28,.48,1.03],[u+.28,.48,1.03],[u+.28,.35,1.28],[u-.28,.35,1.28]],linen)
    }
    const [X,Y]=p(.26,.26,.95)
    ellipse(X,Y,.26*s,.25*s,'#ab6947');ellipse(X,Y-.07*s,.10*s,.11*s,'#51342e')
    line([p(.26,.26,.95),p(.60,.24,1.48)],'#8d634b',.09*s)
   }else{
    const covered=frontage&&(kind==='soup'||kind==='lantern'),full=kind==='food'||kind==='drink'||covered,height=covered?2.46:full?2.36:.77
    if(covered){
     const back=d*.49,roofColor=mix('#543e32',P.shadow,.16),plank=mix('#4b382e',P.shadow,.18)
     block(0,back-.08,w,.13,0,2.38,plank)
     for(const u of [-w*.48,w*.48])block(u,.08,.14,d*.90,0,2.33,plank)
     // Dark skirt at the counter, open toward the square.
     block(0,-d*.20,w*.94,d*.30,0,.76,mix('#4c3a31',P.shadow,.13))
    }
    hit=block(0,covered?-.13:.15,w*.94,d*.65,0,.76,covered?mix('#72523d',P.shadow,.12):kind==='soup'?linen:wood)
    if(covered)for(const [u,col] of (kind==='soup'?[[-1.6,'#526879'],[0,'#614a36'],[1.6,'#743e47']]:[[-1,'#30574c'],[1,'#46525e']]))worker(u,.69,0,col,false)
    for(const u of [-w*.40,w*.40])for(const v of [-d*.26,d*.33])line([p(u,v,0),p(u,v,.79)],dark,.071*s)
    if(kind==='food'){
     for(const u of [-1.45,-.58]){const [X,Y]=p(u,0,1.03);ellipse(X,Y,.49*s,.27*s,dark);ellipse(X,Y-.085*s,.40*s,.19*s,'#8e6e52')}
     for(const [u,col] of [[.45,'#a86444'],[1.16,'#754a40'],[1.70,'#bc8b64']]){
      block(u,.35,.37,.45,.77,.13,col)
     }
    }else if(kind==='soup'){
     for(const u of [-1.42,-.22]){
      block(u,0,.88,.57,.78,.28,'#a6b0b2')
      const [X,Y]=p(u,0,1.07);ellipse(X,Y,.41*s,.205*s,'#cfb37a')
      line([p(u+.05,0,1.05),p(u+.41,.20,1.47)],'#87654a',.087*s)
     }
     for(const u of [.8,1.13,1.47,1.80])block(u,.28,.18,.18,.78,.20,'#eee9df')
     block(-2.01,.31,.40,.44,.77,.34,'#bb5b50')
    }else if(kind==='drink'){
     block(-1.11,0,.55,.49,.79,.51,'#70797b')
     for(const u of [-.35,.04,.48,.87,1.18])block(u,.31,.19,.19,.76,.26,'#9f654f')
    }else{
     for(const u of [-1.09,-.45,.18,.80]){
      block(u,.12,.267,.25,.78,.38,'#52645e')
      const [X,Y]=p(u,.25,1.06);ellipse(X,Y,.11*s,.14*s,'#ffd768')
      glow(X,Y,.51*s,'#ffe29a',.32)
     }
     if(covered)for(const u of [-1.6,-1.3,1.3,1.6]){const [X,Y]=p(u,-.24,.83);ellipse(X,Y,.29*s,.18*s,'#668254');line([[X-.18*s,Y],[X+.20*s,Y-.18*s]],'#9aa66b',.06*s)}
    }
    if(full){
     for(const u of [-w/2,w/2])for(const v of [-d/2,d/2])line([p(u,v,0),p(u,v,height)],wood,.14*s)
     if(covered){
      const roof=[[-w/2-.20,-d/2-.28,height], [w/2+.20,-d/2-.28,height], [w/2+.20,d/2+.19,height+.17],[-w/2-.20,d/2+.19,height+.17]]
      hit=face(roof,mix('#4c3b30',P.shadow,.12))
      face([roof[0],roof[1],[roof[1][0],roof[1][1],height-.17],[roof[0][0],roof[0][1],height-.17]],mix('#49382b',P.shadow,.12))
     }else{
     const roof=surface(0,0,w+.30,d+.33,height)
     const ridge=[[-w/2-.15,0,height+.63],[w/2+.15,0,height+.63]]
     face([roof[0],roof[1],ridge[1],ridge[0]],mix(kind==='food'?'#9b5151':'#426356',P.snow,.40))
     hit=face([ridge[0],ridge[1],roof[2],roof[3]],mix(kind==='food'?'#ac5858':'#527868',P.snow,.64))
     }
    }
   }
   if(hit){
    ;(a.surfacePicks??=[]).push({id:event.id,faces:[hit]})
    a.hits.push([event.id,hit,screen[1]])
   }
   if(s>=1.7){
    const [X,Y]=p(0,frontage?-d*.60:d*.59,frontage?2.22:kind==='food'||kind==='drink'?2.17:kind==='photo'?2.48:1.33)
    const maxW=frontage?w*s:Math.max(w*s*.95,Math.min(100*s,1.65*s*label.length*.29))
    c.save();c.font=`bold ${Math.max(3,(frontage?.27:.46)*s)}px sans-serif`;c.textAlign='center';c.textBaseline='middle'
    const size=Math.min(maxW,c.measureText(label).width+1.0*s)
    box(X-size/2,Y-.35*s,size,.70*s,mix('#273f43',P.shadow,.27))
    c.fillStyle='#efe6c5';c.fillText(label,X,Y,size-.44*s);c.restore()
   }
  })
 }
}
