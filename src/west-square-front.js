import {RELIEF,UP} from './geo.js'
import {mix} from './palette.js'
import {drawSquareFrontGarland} from './square-front-garland.js'
import {westSquareHouses} from './west-square-layout.js'

export function drawWestSquareFront(a,b,f,{L,h,shade}){
 const cfg=westSquareHouses.get(b.id),front=f.j===cfg.front||f.j===cfg.second
 const {s,c,box,poly,P}=a
 const H=h/s,W=L/s,tone=x=>mix(x,P.shadow,shade)
 const white='#eae5d8',glass='#566b75',dark='#4c4a43',green='#345952',ground='#968b82'
 const R=(x,z,w,d,col)=>box(x*s,-z*s,w*s,d*s,tone(col))
 const band=(z,d,col)=>R(0,z,W,d,col)
 const xy=(x,z)=>[x*s,-z*s]
 const G=(q,c)=>poly(q.map(([x,z])=>xy(x,z)),tone(c))
 band(.41,.41,ground)
 if(!front&&f.j!==cfg.side)return false
 band(H,H,cfg.wall);band(.42,.42,ground);band(H,.16,'#a8917d')
 function window(u,z,d,w=1.27,n=2,frame=white,fill=glass){
  const x=u*W-w/2
  R(x-.075,z+.075,w+.15,d+.15,frame);R(x,z,w,d,fill)
  for(let i=1;i<n;i++)R(x+w*i/n-.030,z,.06,d,frame)
  R(x,z-d*.27,w,.052,frame);R(x-.13,z-d,w+.26,.096,frame)
 }
 function door(u,w,z,trim=dark,fill=glass){
  const x=u*W-w/2
  R(x-.11,z+.11,w+.22,z+.11,trim)
  for(const k of [.05,.53])R(x+w*k,z-.08,.42*w,z-.48,fill)
  R(x-.16,.12,w+.32,.12,ground)
 }
 function arch(u,w,z,bottom,trim=white,fill=dark){
  const x=u*W,d=w/2,l=z-d*.55
  const p=(r,e)=>[[x-r,bottom],...Array.from({length:13},(_,i)=>[x-r*Math.cos(i*Math.PI/12),l+e*Math.sin(i*Math.PI/12)]),[x+r,bottom]]
  G(p(d+.105,d*.55+.08),trim);G(p(d,d*.55),fill);R(x-.033,l,.066,l-bottom,trim)
 }
 function sign(u,w,z,title,bg,fg){
  R(u*W-w/2,z,w,.58,bg)
  if(s<1.6)return
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold '+Math.max(.32*s,2.0)+'px sans-serif';c.fillStyle=tone(fg)
  c.fillText(title,u*L,(-z+.29)*s,w*.95*s)
 }
 function awning(u,w,z,col,edge=col){
  const x=u*W-w/2
  G([[x,z],[x+w,z],[x+w+.09,z-.30],[x-.09,z-.30]],col)
  R(x-.09,z-.30,w+.18,.115,edge)
 }
 const cream='#ede1d1',terracotta='#b77465'
 const portal=(u,w,z,grid=true)=>{
  const x=u*W-w/2
  R(x-.13,z+.12,w+.26,z+.14,terracotta)
  R(x,z,w,z,'#3b3330')
  G([[x,0],[x+w,0],[x+w*.82,.64],[x+w*.19,.64]],'#71645a')
  G([[x,0],[x+w*.19,.64],[x+w*.19,z*.83],[x,z]],'#895d49')
  if(grid){
   for(let i=1;i<12;i++)R(x+w*i/12,z*.85,.04,z*.85,'#77635b')
   R(x,z*.82,w,.07,'#634f44')
  }
 }
 if(cfg.style==='food'){
  R(.38*W,H,.26*W,H-.42,'#e1dbd6')
  if(front){
   R(0,H,.48,H,terracotta);R(W-.46,H,.46,H,terracotta);band(H-.12,.21,terracotta)
   for(const u of [.105,.27,.515,.69,.86])window(u,H-1.11,1.58,1.05,2,'#d7c8b7')
   window(.185,2.77,2.23,1.72,3,'#765344')
   door(.24,1.19,2.66,'#854b3d')
   const signW=Math.min(3.35,.235*W)
   if(s>=1.55&&a.t>.18){
    a.glow(.225*L,-3.18*s,1.75*s,'#ffb25d',.29*a.t)
    for(let i=0;i<7;i++)R(.13*W+i*.028*W,3.54,.061,.055,'#ffe289')
   }
   sign(.225,signW,3.51,'POTRAVINY','#803b34',a.t>.18?'#ffeb88':'#ead396')
   portal(.515,2.94,2.89)
   window(.749,2.72,2.04,1.12,2,'#2d4d7f')
   door(.865,1.19,2.62,'#365779')
   sign(.797,Math.min(3.22,.243*W),3.49,'OČNÍ OPTIKA','#244174','#f0f3ff')
  }else{
   for(const u of [.12,.29,.45,.65,.82])window(u,H-1.31,1.41,.94,2,'#dcd0c1')
   for(const u of [.21,.43,.65]){
    window(u,2.71,2.01,.92,1,terracotta,'#58636b')
    for(const k of [-.25,0,.25])R(u*W+k-.02,2.71,.04,2.03,'#3e4144')
   }
   band(3.78,.10,'#755c50')
   door(.81,1.06,2.50,'#b67e69','#485551')
   sign(.81,.8,3.21,'WC','#325c4e','#f2f2e7')
  }
 }else if(cfg.style==='small-market'){
  R(.32*W,H,.29*W,H-.43,'#e4deda')
  for(const u of [.15,.47,.77])window(u,H-1.18,1.29,1.55,3,'#e9e3d9')
  window(.12,2.66,1.97,1.64,2);door(.19,1.08,2.57)
  door(.49,.92,2.73,'#918378')
  sign(.46,2.48,3.55,'Potraviny','#e9eee9','#526d77')
  portal(.81,2.69,2.61,false)
 }else if(cfg.style==='produce'){
  for(const u of [.19,.48,.79])window(u,H-1.00,1.38,1.55,3)
  arch(.77,2.60,2.75,.12,'#f1e2c7','#694f43')
  window(.245,2.63,2.04,2.09,2,'#49685a')
  door(.34,1.14,2.59,'#5e7661','#5d7570')
  sign(.28,Math.min(4.3,.44*W),3.40,'OVOCE ZELENINA','#376853','#edebc8')
  awning(.28,Math.min(4.6,.47*W),3.49,'#416c59')
 }else if(cfg.style==='ornate'){
  const relief='#e9cfaa'
  band(3.37,.30,relief);band(H-.30,.15,relief)
  for(const u of [.22,.53,.81]){
   const x=u*W
   R(x-.82,H-.82,1.64,.19,relief);R(x-.77,H-1.15,.095,1.92,relief);R(x+.69,H-1.15,.095,1.92,relief)
   window(u,H-1.13,1.77,1.15,2,'#416052')
  }
  for(const u of [.52,.80])arch(u,1.53,2.75,.49,relief,'#536867')
  arch(.24,2.10,3.14,.10,'#b79472','#4c7489')
  R(.24*W-.037,2.35,.074,2.35,'#b3c2c2')
 }else if(cfg.style==='clinic-west'){
  for(const u of [.22,.54,.81]){
   window(u,H-1.22,1.18,Math.min(2.63,.244*W),4,'#e4dfd6','#727e7d')
   for(const v of [.25,.48,.71])R(u*W-Math.min(1.315,.122*W),H-1.29-v,Math.min(2.63,.244*W),.041,'#d7ded5')
  }
  band(3.39,3.00,'#c9d1c5')
  window(.28,2.79,2.12,3.02,4,'#dce2db')
  for(const [i,col] of ['#bf6d65','#d8b262','#6e8fa6','#789d78','#a7789b','#d8b262'].entries()){
   R(.10*W+i*.059*W,1.55+(i%3)*.33,.33,.31,col)
  }
  door(.26,1.14,2.73,'#b5c3bb')
  door(.78,1.36,2.83,'#b5c3bb')
  awning(.29,Math.min(5.82,.57*W),3.40,'#eee8cd','#b9ac86')
  for(const [i,col] of ['#ae6f70','#c3a25f','#748f73','#6887a1','#a2749e','#bc8468','#9ab379'].entries()){
   R(.055*W+i*.069*W,3.12,.06*W,.13,col)
  }
  sign(.285,Math.min(2.5,.30*W),2.95,'HRAČKY','#ddd1bc','#3c5a51')
  sign(.79,Math.min(3.12,.36*W),3.68,'STOMATOLOGIE','#e2e2d5','#4a5955')
 }else if(cfg.river){
  band(.64,.64,'#9b8d7a');band(H-.07,.14,'#968272')
  if(front){
   for(const u of [.085,.19,.297,.404,.511,.618,.725,.832,.931]){
    window(u,H-.99,1.66,.68,1,'#d7cfc2','#697982')
    window(u,2.81,1.73,.63,1,'#e1d6c6','#58656c')
   }
  }else{
   door(.53,Math.min(1.48,W-.40),2.72,'#544438','#3f4746')
   const sw=Math.min(1.89,W-.16),sx=.53*W-sw/2
   R(sx,4.87,sw,1.30,'#27282a')
   if(s>=1.55){
    c.fillStyle=tone('#f2e8d9');c.textAlign='center';c.textBaseline='middle'
    c.font='bold '+(.33*s)+'px sans-serif';c.fillText('PIVNICE',.53*L,-4.50*s,.93*sw*s)
    c.font='bold '+(.39*s)+'px sans-serif';c.fillText('U ŘEKY',.53*L,-3.96*s,.93*sw*s)
   }
  }
 }else if(cfg.style==='viaduct-flowers'){
  band(.58,.58,'#b4a694');band(H-.01,.20,'#9b6152')
  if(front){
   const frames='#925f4d'
   window(.42,2.77,1.91,Math.min(3.44,.38*W),3,frames,'#5d7274')
   for(const [i,col] of ['#9f6b6c','#7b895c','#cdb68e','#9f7685','#849463'].entries()){
    const x=(.27+i*.061)*W,h=.11+(i%3)*.10
    R(x,1.29,.21,.23,'#8c7064');R(x-.06,1.29+h,.34,h,col)
   }
   door(.18,1.02,2.65,frames,'#465b59')
   door(.80,1.18,2.56,frames,'#67564b')
   sign(.18,Math.min(1.7,.175*W),2.72,'KVĚTINY','#c9baa5','#574a39')
   for(const [u,z] of [[.06,2.94],[.17,1.91],[.33,3.04],[.58,3.30],[.91,3.23]]){
    R(u*W,z,Math.min(.43,.076*W),.10,'#b5aaa0')
    R(u*W+.09,z-.12,Math.min(.36,.068*W),.10,'#bdafa3')
   }
  }
 }else if(cfg.style==='viaduct-white'){
  for(const u of [.22,.50,.78])window(u,H-.85,1.52,1.34,2,'#817c68','#55616a')
  for(const u of [.22,.50])window(u,2.38,1.21,1.22,2,'#777764')
  door(.76,1.27,2.41,'#6a5a4e','#403b37')
 }else if(cfg.style==='viaduct-arch'){
  band(3.55,.18,'#e1cfad')
  for(const u of [.18,.47,.77])window(u,H-.75,1.56,1.34,2,'#e7d5b8','#5a6062')
  arch(.68,2.80,2.99,.11,'#aa8c68','#483f38')
  window(.43,2.40,1.53,1.64,2,'#d7c3a2')
  door(.18,1.32,2.34,'#746352')
 }else if(cfg.style==='viaduct-ice'){
  band(H-.32,.18,'#ead2bd');band(3.55,.29,'#ede0d2');band(.60,.54,'#aa8e7c')
  for(const u of [.095,.245,.405,.56,.71,.87]){
   window(u,H-1.11,1.56,1.18,2,'#ede3d9','#627079')
   R(u*W-.83,H-.82,1.66,.14,'#efe0d3')
   R(u*W-.61,4.14,1.22,.215,'#d4ad91')
  }
  for(const u of [.025,.32,.61,.985]){
   R(u*W-.055,H-.32,.11,H-3.85,'#e6d3c5')
  }
  door(.10,.82,2.25,'#a78d78','#3c4546')
  door(.245,2.18,2.94,'#9b795f','#59433b')
  door(.55,1.09,2.63,'#9e7e66','#45413b')
  door(.85,1.86,2.62,'#837763','#4e6864')
  const X=.395*W,cream='#fff4dc',gold='#c5a14f',wood='#633d30'
  const stripe=(x,z,w,h)=> {
   R(x,z,w,h,cream)
   const d=h*.74
   for(let j=x;j<x+w;j+=.55){
    const limit=x+w
    G([[j,z-h],[Math.min(limit,j+.27),z-h],[Math.min(limit,j+.27+d),z],[Math.min(limit,j+d),z]],gold)
   }
  }
  R(X-1.39,2.68,2.78,2.39,wood)
  R(X-1.28,2.49,1.17,1.83,'#647177');R(X+.05,2.49,1.23,1.40,'#382b26')
  R(X+.08,1.32,1.27,.13,'#ad845c')
  stripe(X-1.27,2.56,2.54,.35)
  stripe(X-1.27,1.02,2.54,.69)
  stripe(X-1.53,3.37,3.06,.69)
  const cone=(x,z,col)=>{
   G([[x-.11,z],[x+.11,z],[x+.025,z-.23]],'#aa733d')
   G([[x-.13,z],[x-.12,z+.14],[x+.01,z+.28],[x+.12,z+.12],[x+.11,z]],col)
  }
  cone(X-1.23,2.91,'#eadfc1');cone(X+1.23,2.91,'#906d9b')
  cone(X-.59,.62,'#9c7d80');cone(X+.61,.63,'#e8cea6')
  for(const [x,w,z] of [[X-2.10,.44,2.45],[X+1.59,.48,2.45],[X+2.17,.49,2.45]]){
   R(x,z,w,1.80,'#af987b');R(x+.045,z-.045,w-.09,1.70,'#333339')
   for(let i=0;i<8;i++)R(x+.10,z-.19-i*.16,i%3?.22:.29,.029,'#c7c1af')
  }
  // The striped poster further west is in a separate, narrow window.
  R(.685*W-.47,2.62,.94,2.28,wood)
  stripe(.685*W-.40,2.55,.80,.52);stripe(.685*W-.40,1.14,.80,.66)
  R(.685*W-.40,2.00,.80,.83,'#667579')
  if(s>=1.55){
   c.textAlign='center';c.textBaseline='middle'
   c.font='900 '+Math.max(.32*s,2.3)+'px serif'
   for(const [label,z,col] of [['ZMRZLINA',3.13,'#253e76'],['LETOVICE',2.86,'#b73939']]){
    c.strokeStyle=cream;c.lineWidth=.09*s
    c.strokeText(label,X*s,-z*s,2.20*s);c.fillStyle=tone(col);c.fillText(label,X*s,-z*s,2.20*s)
   }
  }
 }else if(cfg.style==='delikas'){
  for(const u of [.204,.505,.80])window(u,H-.67,1.16,1.84,2)
  for(const u of [.23,.75])window(u,2.91,2.39,2.55,3)
  door(.48,1.47,2.86,white)
  sign(.46,Math.min(6.7,.73*W),3.51,'DELIKAS','#8f4439','#f4e3cc')
  awning(.48,W*.81,3.03,'#a65748','#aa654f')
 }else if(cfg.style==='bednar'){
  const west=f.j===cfg.second,trim='#a5b596',cream='#e6e5d2'
  band(H-.11,.28,trim);band(3.8,.22,trim);band(.50,.50,'#ab9a83')
  if(west){
   for(const u of [.14,.33,.52,.71])window(u,H-.87,1.53,1.17,2,cream)
   window(.195,2.88,2.07,1.75,3,trim);door(.39,1.03,2.73,'#557452','#70533f')
   window(.65,2.89,2.07,3.06,4,trim)
   sign(.46,Math.min(5.92,.88*W),3.37,'ŽELEZÁŘSTVÍ','#b7c5c7','#526063')
  }else{
   for(const u of [.12,.31,.50,.68,.86])window(u,H-.87,1.53,1.18,2,cream)
   R(0,3.52,.244*W,3.04,'#cbbda3')
   door(.115,1.53,2.71,'#59775b','#576866')
   window(.452,2.98,2.22,3.04,4,trim);window(.745,2.98,2.22,3.19,4,trim)
   sign(.67,Math.min(7.23,.57*W),3.46,'ŽELEZÁŘSTVÍ','#becacd','#50666a')
   sign(.12,Math.min(2.15,.23*W),H-.20,'BEDNÁŘŮ','#d2dcc3','#687857')
  }

 }else if(cfg.style==='karlov'){
  const plaster='#eee4d8',rose='#c49483',wood='#573e38'
  band(3.84,3.33,plaster);band(3.98,.25,rose);band(4.22,.10,plaster);band(7.98,.31,rose)
  if(front){
   R(.175*W,H,.65*W,H-4.1,'#d9b09e')
   band(4.38,.14,plaster)
   for(const u of [.04,.18,.30,.42,.55,.67,.82,.96]){
    const x=u*W
    R(x-.11,7.99,.22,3.57,plaster);R(x-.24,7.92,.48,.21,plaster);R(x-.19,4.72,.38,.16,rose)
   }
   for(const u of [.24,.36,.48,.60,.72]){
    arch(u,1.73,7.47,5.08,plaster,'#6a7c7f')
    R(u*W-.69,6.20,1.38,.07,plaster)
    R(u*W-.80,4.93,1.60,.14,plaster)
    window(u,9.27,.47,1.54,1,plaster)
   }
   for(const u of [.07,.135,.875,.94])window(u,7.17,1.69,1.12,2,plaster)
   for(const u of [.10,.30,.66,.885])window(u,3.46,1.85,3.02,3,'#9e7260','#515e63')
   arch(.48,2.15,3.96,.14,plaster,wood)
   door(.48,1.38,2.04,'#815c4f','#425352')
   for(const z of [.11,.24,.36])R(.48*W-1.38+z*.48,z,2.76-z,.115,'#a39c90')
   sign(.885,Math.min(3.05,.14*W),3.37,'KARLOV GYM','#e7e4dc','#2d3334')
   for(const z of [1.01,1.46,1.89,2.32,2.75,3.18])for(const u of [.004,.155,.765,.976])R(u*W,z,Math.min(.52,W*.026),.043,rose)
  }else{
   for(const z of [H-1.36,6.03])for(const u of [.12,.27,.42,.55,.69,.84])window(u,z,1.74,1.30,2,plaster)
  }
 }

 if(front)drawSquareFrontGarland(a,b.id,f.j,L,h)
 return true
}

export function westSquareGable(a,b){
 const cfg=westSquareHouses.get(b.id),style=cfg.style
 if(!['food','ornate','small-market'].includes(style)||a.s<1.05)return null
 const f=b.faces.find(f=>f.j===cfg.front)
 if(!f)return null
 const {s,poly,line,zbuf,P}=a
 const K=style==='food'?.515:style==='small-market'?.47:.24,d=style==='food'?2.16:style==='small-market'?1.52:1.15,h=style==='food'?2.45:style==='small-market'?1.12:2.28
 const dx=(f.B[0]-f.A[0])/f.len,dy=(f.B[1]-f.A[1])/f.len
 const z0=(b.base-329)*RELIEF*s+b.H*UP*s
 const pt=(u,z)=>[f.A[0]+dx*(f.len*K+u),f.A[1]+dy*(f.len*K+u)-(b.H+z)*UP*s,z0+z*UP*s]
 const outline=[[-d,0],[-d,.47],[-d*.73,.62],[-d*.58,1.03],[-d*.22,h],[d*.20,h],[d*.64,.91],[d*.78,.53],[d,.47],[d,0]]
 const pts=outline.map(q=>pt(...q)),key=zbuf?.face(b.id,pts)
 return ()=>a.paint(key,()=>{
  const accent=mix(style==='food'?'#ad7774':'#e5bf98',P.shade,.24+.17*a.t)
  poly(pts,mix(style==='food'?'#e7d9d4':cfg.wall,P.shade,.20+.15*a.t),accent,.12*s)
  if(s<1.35)return
  const iris=.25,z=h*.51
  poly(Array.from({length:16},(_,i)=>pt(iris*Math.cos(i*Math.PI/8),z+iris*Math.sin(i*Math.PI/8))),mix('#455854',P.shadow,.16),accent,.07*s)
  line([pt(-d,0),pt(d,0)],accent,.085*s)
  if(style==='food'){
   poly([pt(-.37,.18),pt(.37,.18),pt(.37,1.02),pt(-.37,1.02)],mix('#6d6a64',P.shadow,.16),accent,.055*s)
   for(let k=-.65;k<=.66;k+=.16)line([pt(k,.12),pt(k,.56)],P.ink,.072*s)
   line([pt(-.65,.56),pt(.65,.56)],P.ink,.072*s)
  }
 })
}
