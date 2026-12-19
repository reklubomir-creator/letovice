import {mix} from './palette.js'

// August 2026 panoramas, roof remains tied to the mapped footprint.
export const ceskaFronts=new Map([
 [113989081,{front:5,levels:2,H:7.22,wall:'#bf8f8b',roof:'#8a6052',doors:[.24],style:'fishing'}],
 [113989661,{front:7,levels:2,H:6.25,wall:'#e9e4d6',roof:'#76685e',doors:[.72],style:'flowers'}],
 [412609138,{front:1,levels:1,H:3.18,wall:'#eee8d8',roof:'#806751',doors:[.37],style:'club'}],
 [113989391,{front:3,levels:2,H:6.10,wall:'#c0b9ab',roof:'#8b5548',doors:[],style:'barber'}],
])
export function drawCeskaFront(a,b,f,{L,h,shade}){
 const cfg=ceskaFronts.get(b.id)
 if(!cfg||f.j!==cfg.front)return false
 const {s,c,box,poly,line,P}=a
 const tone=col=>mix(col,P.shadow,shade),ground=z=>-z*h,wood='#51382e',glass='#40545e',put=(x,y,w,d,col)=>box(x*L,ground(y),w*L,d*h,tone(col))
 const panel=(x,w,y,d,frame=wood,cross=true)=>{
  put(x,y,w,d,frame);put(x+.009,y-.024,w-.018,d-.046,glass)
  if(cross){put(x+w*.48,y,.035*s/L,d,frame);put(x,y-d*.47,w,.048*s/h,frame)}
 }
 const door=(x,w,y=.43,frame=wood)=>{
  put(x-w/2,y,w,y,frame)
  panel(x-w*.37,w*.74,y-.035,y*.55,frame,true)
  put(x+w*.22,.19,.075*s/L,.042*s/h,'#b3a171')
 }
 const sign=(text,x,y,w,font,bg,fg)=>{
  put(x,y,w,font*1.25*s/h,bg)
  if(s<1.42||!c.fillText)return
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.max(.34*s,2.1,font*s)+'px sans-serif';c.fillStyle=tone(fg)
  c.fillText(text,(x+w/2)*L,ground(y)+font*s*.61,w*L*.95)
 }
 if(cfg.style==='fishing'){
  put(0,.134,1,.134,'#817974')
  put(0,.963,1,.137,'#924b55')
  for(let i=0;i<7;i++)panel(.052+i*.134,.073,.773,.229,wood)
  sign('RYBÁŘSKÉ POTŘEBY',.025,.485,.391,.55,'#1c3c6b','#ffe176')
  panel(.037,.142,.355,.245,wood);door(.239,.074,.376)
  panel(.288,.128,.355,.245,wood)
  door(.635,.08,.374);panel(.715,.068,.356,.187);door(.883,.083,.374)
 }else if(cfg.style==='flowers'){
  put(0,.982,1,.077,'#547459')
  for(const x of [.13,.405,.68]){
   panel(x,.053,.795,.252,wood,false);panel(x+.057,.053,.795,.252,wood,false)
   put(x-.009,.553,.128,.028,'#53735a')
  }
  put(.035,.384,.23,.384,'#6d4c38')
  for(let i=1;i<6;i++)line([[(.035+i*.23/6)*L,ground(.377)],[(.035+i*.23/6)*L,-.07*s]],tone('#4f392e'),Math.max(.45,.065*s))
  panel(.51,.165,.328,.25,wood);door(.721,.089,.323)
  sign('KVĚTINY ARANŽE',.5,.448,.437,.46,'#3d4738','#f4e3bf')
  const canopy=[ [.48,.370],[.945,.370],[.975,.31],[.468,.31] ].map(([x,y])=>[x*L,ground(y)])
  poly(canopy,tone('#839078'),tone('#5b6855'),.12*s)
  for(const x of [.485,.943])line([[x*L,ground(.31)],[x*L,0]],tone('#69523d'),.10*s)
 }else if(cfg.style==='club'){
  put(0,.125,1,.125,'#9b8c76')
  panel(.085,.18,.662,.34,wood);door(.37,.121,.70,'#9c6443')
  panel(.56,.12,.646,.299,wood);panel(.778,.108,.646,.299,wood)
  const roof=[[.285,.744],[.457,.744],[.472,.704],[.269,.704]].map(([x,y])=>[x*L,ground(y)])
  poly(roof,tone('#cec4a9'),tone('#9d8c70'),.11*s)
  put(.455,.622,.047,.097,'#426887')
  if(s>3)put(.468,.611,.021,.047,'#eee9d9')
 }else{
  put(0,.464,1,.464,'#a85d4d')
  for(let y=.07;y<.43;y+=.057)line([[0,ground(y)],[L,ground(y)]],tone('#ca8a73'),Math.max(.4,.046*s))
  for(const x of [.14,.59])panel(x,.15,.8,.239,wood)
  door(.45,.117,.447,'#79543f');panel(.67,.185,.359,.237,wood)
  const x=.535*L,R=.042*s,y=-2.3*s
  box(x-R,y,R*2,.64*s,tone('#efede2'))
  for(let i=0;i<4;i++)line([[x-R,y+(.095+i*.146)*s],[x+R,y+(.16+i*.146)*s]],tone(i%2?'#325a8b':'#ab4548'),.063*s)
 }
 return true
}

// Front garden borders observed at the florist and the fishing club.
// Preserve the drive at Ikebana and both openings opposite the doors.
export const ceskaFenceSettings=new Map([
 [113989661,{offset:2.40,runs:[[.31,.65],[.78,.96]],base:.30,height:.94}],
 [412609138,{offset:2.40,runs:[[.07,.30],[.46,.95]],base:.36,height:1.04}]
])
export function ceskaFrontPoint(ring,edge,t,offset=0){
 const a=ring[(edge+1)%ring.length],b=ring[edge],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)
 return [a[0]+t*dx-dy/L*offset,a[1]+t*dy+dx/L*offset]
}
export function paintCeskaFences(a,buildings){
 const {s,point,visible,poly,line,P,add}=a
 if(s<.7||a.bounds&&(a.bounds[0]>-332||a.bounds[2]<-377||a.bounds[1]>-124||a.bounds[3]<-155))return
 for(const [id,fence] of ceskaFenceSettings){
  const b=buildings.find(b=>b.id===id)
  if(!b||!visible(...point(b.x,b.y),22*s))continue
  const ring=b.rings[0],edge=ceskaFronts.get(id).front,at=(t,z)=>point(...ceskaFrontPoint(ring,edge,t,fence.offset),z)
  for(const [lo,hi] of fence.runs){
   const X=at(lo,0),Y=at(hi,0),span=Math.hypot(Y[0]-X[0],Y[1]-X[1])/s
   add((X[1]+Y[1])*.5,()=>{
    poly([X,Y,at(hi,fence.base),at(lo,fence.base)],mix('#b4a088',P.snow,.30),P.edge,.075*s)
    line([at(lo,.78),at(hi,.78)],'#785344',.080*s)
    const n=Math.max(2,Math.round(span/.21))
    for(let i=0;i<=n;i++){
     const t=lo+(hi-lo)*i/n
     line([at(t,fence.base),at(t,fence.height)],'#7b5647',Math.max(.5,.074*s))
    }
    for(const t of [lo,hi])line([at(t,0),at(t,fence.height+.12)],mix('#bdad99',P.snow,.32),.18*s)
   })
  }
 }
}
