import {albert,albertFrontPoint} from './albert-layout.js'
import {UP,RELIEF} from './geo.js'
import {mix} from './palette.js'

const graphite='#343e46',green='#4ca370',paper='#e9e9e4',glass='#334750',wood='#845b43',metal='#555b60'
const labels=['Lahůdky','Maso','Pekařství','Tržnice']
const panels=[[.145,.256],[.263,.421],[.430,.580],[.590,.746]]
const colors=[['#d49c60','#4a7856','#b2624a'],['#b9603f','#c78e69','#823f39'],['#ddbc81','#95673b','#d9c198'],['#a1a654','#b84542','#4f7d50']]

export function drawAlbertWall(a,{j,L,h,shade}){
 const {s,c,box,ellipse,P}=a,tint=col=>mix(col,P.shadow,shade),z=albert.level*UP*s
 box(0,-h,L,h,tint(paper))
 box(0,-h,L,.32*s,tint(graphite))
 box(0,-.55*s,L,.55*s,tint(metal))
 if(j!==albert.front)return
 box(0,-z-.12*s,L,.12*s,tint('#a6a7a5'))
 const co=tint(glass),frame=tint('#828b8c')
 const panel=(m,l,r)=>{
  const X=l*L,W=(r-l)*L,Y=-3.44*s,H=3.44*s-z-.12*s
  box(X,Y,W,H,frame)
  box(X+.075*s,Y+.075*s,W-.15*s,H-.15*s,tint('#273137'))
  const B=X+W*.40
  if(s>1.3){
   c.fillStyle=tint('#f2efe7');c.textAlign='center'
   c.font='italic bold '+Math.max(3,.39*s)+'px Georgia, serif'
   c.fillText(labels[m],X+W*.20,Y+H*.60,W*.36)
  }
  for(let n=0;n<6;n++){
   const k=n%3,i=Math.floor(n/3),U=B+k*W*.195,V=Y+.08*s+i*H*.47,C=colors[m][(i+k)%3]
   box(U+.05*s,V+.04*s,W*.175,H*.44,co)
   ellipse(U+W*.137,V+H*.24,Math.min(W*.082,.53*s),.27*s,tint(mix(C,'#eee0c2',.55)))
   for(let f=0;f<3;f++)ellipse(U+W*(.101+f*.036),V+H*.23+(f%2)*.07*s,.136*s,.12*s,tint(C))
  }
  box(X,Y+H*.35,W,.040*s,frame);box(B,Y,.058*s,H,frame)
 }
 panels.forEach(([l,r],i)=>panel(i,l,r))
 const X=albert.entrance*L,W=Math.min(L*.166,5.6*s),doorH=2.54*s
 box(X-W/2-.4*s,-z-doorH-.28*s,W+.8*s,doorH+.28*s,tint(wood))
 box(X-W/2,-z-doorH,W,doorH,tint('#283c44'))
 const open=a.activity&&a.activity.hour>=7&&a.activity.hour<20
 box(X-W*.39,-z-doorH*.83,W*.78,doorH*.76,tint(open&&a.t>.18?'#a69b83':glass))
 for(const u of [-.40,-.19,0,.19,.40])box(X+W*u-.047*s,-z-doorH,.094*s,doorH,tint(graphite))
 box(X-W/2,-z-1.11*s,W,.11*s,tint(green))
 box(X-W/2,-z-doorH,W,.17*s,tint(graphite))
}

export function drawAlbertFront(a,b){
 if(a.s<.64)return
 const {s,P,t,point,zbuf,c}=a,{base}=b,ring=b.rings[0],len=Math.hypot(ring[3][0]-ring[4][0],ring[3][1]-ring[4][1])
 const jobs=[],shade=col=>mix(col,P.shadow,.14+.3*t),cold=col=>mix(shade(col),P.snow,.66),zh=(base-329)*RELIEF*s
 const p=(u,d,z)=>[...point(...albertFrontPoint(ring,u,d),z,base),zh+z*s*UP]
 const face=(local,color,detail)=>{
  const ps=local.map(v=>p(...v)),key=zbuf?.face(b.id,ps)
  jobs.push(()=>a.paint(key,()=>{a.poly(ps,color);detail?.(ps)}))
 }
 const block=(u,v,d,e,lo,hi,side,top=side,front)=>{
  const R=[[u,d],[v,d],[v,e],[u,e]]
  face(R.map(([x,y])=>[x,y,hi]),top)
  for(let i=0;i<4;i++){const [x,y]=R[i],[X,Y]=R[(i+1)%4]
   face([[x,y,lo],[X,Y,lo],[X,Y,hi],[x,y,hi]],i===2?side:shade(side),i===2?front:undefined)
  }
 }
 const {level,deck,height,stairSpan:[left,right]}=albert
 block(.015,.995,.015,deck,0,level,shade('#41454a'),cold('#b3aea2'))
 // Four treads outside the parking row. Yellow strips remain subtle in snow.
 for(let i=0;i<4;i++){
  const z=level*(4-i)/5,d=deck+i*.40
  block(left,right,d,d+.40,0,z,shade('#7f7b71'),cold('#a8a08d'))
  block(left+.004,right-.004,d+.365,d+.398,z,z+.012,shade('#baa76a'),shade('#baa76a'))
 }
 // Short parallel metal channels are visual only: the geometric approach ends at the stair foot.
 for(const u of [left+.012,left+.033])for(let i=0;i<4;i++)
  block(u-.004,u+.004,deck+i*.40,deck+(i+1)*.4,level*(4-i)/5+.013,level*(4-i)/5+.029,shade('#737b7f'))
 const coal=shade(graphite),stone=shade('#dfded4')
 for(const u of [.035,.145,.263,.43,.59,.746,.972])block(u-.0047,u+.0047,1.96,2.14,level,height-.95,u>.95?coal:stone)
 const rail=shade('#3f4446')
 for(const d of [deck-.16])for(const w of [.17,.78])block(.02,left-.03,d,d+.068,level+w,level+w+.061,rail)
 for(let u=.025;u<left-.03;u+=.052)block(u-.001,u+.001,deck-.15,deck-.088,level,level+.84,rail)
 for(const u of [left+.004,right-.004]){
  for(const d of [deck-.08,deck+.6,deck+1.39]){const z=Math.max(0,level-(d-deck)*.42);block(u-.0011,u+.0011,d,d+.065,z,z+.81,rail)}
  for(const h of [.40,.78]){
   const d=deck-.07,e=deck+1.45
   face([[u,d,level+h],[u,e,h+.06],[u,e,h+.115],[u,d,level+h+.055]],rail)
  }
 }
 // Canopy faces the street; sign band and texture are mapped onto the real plane.
 const vector=(A,B,u)=>A.map((v,i)=>v+(B[i]-v)*u)
 const band=(ps,l,r,top,bottom,color)=>{
  const [R,L,TL,TR]=ps,at=(u,v)=>vector(vector(TL,TR,u),vector(L,R,u),v)
  a.poly([at(l,top),at(r,top),at(r,bottom),at(l,bottom)],color)
 }
 block(.006,.996,.01,2.52,height-1.11,height,coal,cold(graphite),ps=>{
  for(let i=1;i<76;i++)band(ps,i/76,i/76+.002,0,1,shade('#293139'))
  for(const [l,r] of [[.012,.72],[.815,.994]])band(ps,l,r,.59,.69,shade(green))
 })
 // White circular fascia plaque. Draw it on the moving camera projection of
 // the real west-facing plane so it cannot read from the rear.
 const center=.907,R=1.27,z=height-.45,d=2.59
 const circle=Array.from({length:28},(_,i)=>{const a=i/28*2*Math.PI;return [center+R*Math.cos(a)/len,d,z+R*Math.sin(a)]})
 const north=p(center-.08,d,z),south=p(center+.08,d,z)
 face(circle,shade('#e8e9e7'),()=>{if(s<1.6||south[0]<=north[0])return
  const O=p(center,d,z),U=p(center+1/len,d,z),V=p(center,d,z-1)
  c.save();c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1])
  for(const [x,y,rx,ry,r,col] of [[-.19,-.61,.12,.27,.68,'#217cb0'],[.01,-.63,.13,.30,.87,'#57a549'],[.18,-.46,.12,.33,1.20,'#ebc743']]){
   c.beginPath();c.ellipse(x,y,rx,ry,r,0,Math.PI*2);c.fillStyle=shade(col);c.fill()
  }
  c.textAlign='center';c.fillStyle=shade('#1766a0')
  c.font='bold .64px sans-serif';c.fillText('albert',0,.19,2.22)
  c.fillRect(-.85,.29,1.70,.035)
  c.font='bold .22px sans-serif';c.fillText('SUPERMARKET',0,.59,1.92)
  c.restore()
 })
 return ()=>jobs.forEach(run=>run())
}

// Rear illuminated circular roadside sign: user supplied evening photo,
// 2026-12-23. Position is an estimate on the grass, from the ČÚZK image.
export const albertRearSign={position:[121.7,-71.3],angle:Math.atan2(.94,.35),radius:1.55,centerHeight:4.05,depth:.18}
export function drawAlbertRearSign(a){
 const {position:[x,y],angle,radius:R,centerHeight:H,depth:D}=albertRearSign
 const {s,t,point,visible,cam,zbuf,c,poly,add}=a
 const [sx,sy]=point(x,y);if(s<.65||!visible(sx,sy,8*s))return
 const base=cam.height(x,y),C=Math.cos(angle),S=Math.sin(angle)
 const p=(u,v,h)=>[...point(x+C*u-S*v,y+S*u+C*v,h,base),((base-329)*RELIEF+h*UP)*s]
 const faces=[],face=(vs,col,detail)=>{const pp=vs.map(q=>p(...q));faces.push({pp,col,detail,key:zbuf?.face(0,pp),order:pp.reduce((n,q)=>n+q[1]+q[2],0)/pp.length})}
 const ring=[[-.095,-.095],[.095,-.095],[.095,.095],[-.095,.095]]
 for(const u0 of [-.50,.50])for(let i=0;i<4;i++){const [au,av]=ring[i],[bu,bv]=ring[(i+1)%4],A=[au+u0,av],B=[bu+u0,bv];face([[...A,0],[...B,0],[...B,H-R+.22],[...A,H-R+.22]],mix('#838b90',a.P.shadow,.4+t*.25))}
 const rim=Array.from({length:48},(_,i)=>[R*Math.cos(i*Math.PI/24),H+R*Math.sin(i*Math.PI/24)])
 for(let i=0;i<rim.length;i++){const [u,h]=rim[i],[v,k]=rim[(i+1)%rim.length];face([[u,-D/2,h],[v,-D/2,k],[v,D/2,k],[u,D/2,h]],mix('#d4dbdf',a.P.shadow,.19+t*.12))}
 // Actual plane, not a billboard: the opposite face is neutral, and the
 // logo reads only from the road-facing (east) side without mirroring.
 face(rim.map(([u,h])=>[u,D/2,h]),mix('#d2d7d9',a.P.shadow,.20+t*.22))
 const O=p(0,-D/2,H),U=p(1,-D/2,H),V=p(0,-D/2,H-1)
 const ex=U[0]-O[0],ey=U[1]-O[1],zx=V[0]-O[0],zy=V[1]-O[1]
 const front=ex*zy-ey*zx<0 // east-facing plane has negative local u in screen when seen from east
 const draw=()=>{
  if(!front||Math.abs(ex)<.20*s)return
  const orient=ex>0?1:-1
  c.save();c.transform(ex*orient,ey*orient,zx,zy,O[0],O[1])
  for(const [xx,yy,rx,ry,r,col] of [[-.23,-.61,.14,.33,.68,'#217cb0'],[.015,-.63,.15,.35,.87,'#57a549'],[.24,-.46,.14,.38,1.20,'#ebc743']]){
   c.beginPath();c.ellipse(xx,yy,rx,ry,r,0,Math.PI*2);c.fillStyle=col;c.fill()
  }
  c.textAlign='center';c.fillStyle='#1766a0';c.font='bold .78px sans-serif';c.fillText('albert',0,.23,2.52)
  c.fillRect(-.99,.34,1.98,.045)
  c.font='bold .26px sans-serif';c.fillText('SUPERMARKET',0,.68,2.2);c.restore()
 }
 face(rim.map(([u,h])=>[u,-D/2,h]),front&&t>.15?'#fffef7':mix('#f7f8f6',a.P.shadow,.08+t*.12),draw)
 faces.sort((f,g)=>f.order-g.order)
 add(sy,()=>{
  for(const f of faces)a.paint(f.key,()=>{poly(f.pp,f.col);f.detail?.()})
  // Restrained cool illumination like the nighttime photo; only when the
  // actual sign face is turned toward the camera.
  if(front&&t>.15&&s>1)a.glow(O[0],O[1],R*s*1.65,'#d7eaff',Math.min(.22,t*.21))
 })
}
