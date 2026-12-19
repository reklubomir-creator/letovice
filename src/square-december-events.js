import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'

const cut=(day,hour)=>Date.parse(`2026-12-${day}T${hour}:00:00+01:00`)/60000
export const decemberEvents=[
 {key:'zlata-nedele',id:-170620,start:cut(20,12),end:cut(20,15),focus:[-5,-9],props:[
  {kind:'food',p:[-5,-9],w:5,d:2.4,label:'ADVENTNÍ ZABIJAČKA'},
  {kind:'drink',p:[3,-9],w:4.1,d:2.25,label:'SVAŘÁK'},
  {kind:'photo',p:[-1,7],w:3.85,d:1.55,label:'FOTOKOUTEK'}
 ],visitors:[[-8,-5.7],[-5.7,-5.8],[-3.9,-4.8],[.8,-6.5],[3.3,-6.4],[4.3,-4.7],[-2.2,4.6],[.6,4.4]]},
 {key:'stedrodenni-polevka',id:-170624,start:cut(24,12),end:cut(24,13),focus:[-40,0],props:[
  {kind:'soup',p:[-40,0],w:5.5,d:2.6,label:'POLÉVKA PRO CHUDÉ A BOHATÉ'},
  {kind:'music',p:[-19,-10],w:4.5,d:2.55,label:'KOLEDY'},
  {kind:'lantern',p:[-20,-2],w:3.5,d:1.7,label:'BETLÉMSKÉ SVĚTLO'}
 ],visitors:[[-43,1.7],[-41.5,2.4],[-39.7,3.8],[-38.3,1.9],[-36.8,2.9],[-25,-2.3],[-22.3,.3],[-19.5,-7.2],[-17.9,-6.5]]}
]
export const eventAt=minute=>decemberEvents.find(e=>minute>=e.start&&minute<e.end)||null

export function drawDecemberScene(a){
 const event=eventAt(a.clockMinute)
 if(!event||a.s<.85)return
 const {s,c,point,line,poly,ellipse,visible,P,box,glow}=a
 for(const {kind,p:[x,y],w,d,label} of event.props){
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
    for(const u of [-1.3,1.25]){
     line([p(u,.46,.24),p(u,.46,1.18)],dark,.075*s)
     face([[u-.28,.48,1.03],[u+.28,.48,1.03],[u+.28,.35,1.28],[u-.28,.35,1.28]],linen)
    }
    const [X,Y]=p(.26,.26,.95)
    ellipse(X,Y,.26*s,.25*s,'#ab6947');ellipse(X,Y-.07*s,.10*s,.11*s,'#51342e')
    line([p(.26,.26,.95),p(.60,.24,1.48)],'#8d634b',.09*s)
   }else{
    const full=kind==='food'||kind==='drink',height=full?2.36:.77
    hit=block(0,.15,w*.94,d*.65,0,.76,kind==='soup'?linen:wood)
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
    }
    if(full){
     for(const u of [-w/2,w/2])for(const v of [-d/2,d/2])line([p(u,v,0),p(u,v,height)],wood,.14*s)
     const roof=surface(0,0,w+.30,d+.33,height)
     const ridge=[[-w/2-.15,0,height+.63],[w/2+.15,0,height+.63]]
     face([roof[0],roof[1],ridge[1],ridge[0]],mix(kind==='food'?'#9b5151':'#426356',P.snow,.40))
     hit=face([ridge[0],ridge[1],roof[2],roof[3]],mix(kind==='food'?'#ac5858':'#527868',P.snow,.64))
    }
   }
   if(hit){
    ;(a.surfacePicks??=[]).push({id:event.id,faces:[hit]})
    a.hits.push([event.id,hit,screen[1]])
   }
   if(s>=1.7){
    const [X,Y]=p(0,d*.59,kind==='food'||kind==='drink'?2.17:kind==='photo'?2.48:1.33)
    const maxW=Math.max(w*s*.95,Math.min(100*s,1.65*s*label.length*.29))
    c.save();c.font=`bold ${Math.max(3,.46*s)}px sans-serif`;c.textAlign='center';c.textBaseline='middle'
    const size=Math.min(maxW,c.measureText(label).width+1.0*s)
    box(X-size/2,Y-.35*s,size,.70*s,mix('#273f43',P.shadow,.27))
    c.fillStyle='#efe6c5';c.fillText(label,X,Y,size-.44*s);c.restore()
   }
  })
 }
}
