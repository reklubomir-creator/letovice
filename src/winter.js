import {random,clamp} from './geo.js'
import {mix} from './palette.js'
import {star} from './paint.js'
import {coolLed,coldStrand} from './cool-holiday-led.js'
export function spruce(a,x,y,H,seed,festive=false){
 const {poly,line,box,ellipse,P,spark,s,glow}=a,r=random(seed),W=H*(festive?.345:.255),top=y-H,main=festive&&seed===1214
 if(H<7){poly([[x-W,y],[x,top],[x+W,y]],P.spruce);return}
 box(x-H*.032,y-.22*H,.065*H,.22*H,P.bark)
 let steps=festive?11:H>40?8:5
 for(let j=steps;j>0;j--){
  let p=j/steps,R=W*(.13+.87*p),b=top+(.12+p*.79)*H,high=Math.max(top,b-H*(.18+p*.15))
  let path=[[x,high],[x-.58*R,b-R*.52]],sn=[],n=H>44?14:7
  for(let m=0;m<=n;m++){
   let f=2*m/n-1,X=x+R*f,Y=b+R*(.1-.27*Math.abs(f)+r()*.14)
   path.push([X,Y]);sn.push([X,Y-R*(.11+r()*.13)])
  }
  path.push([x+.58*R,b-R*.55]);poly(path,P.spruce)
  poly([[x,high],[x-.69*R,b-R*.39],...sn,[x+.45*R,b-R*.37]],j%2?P.needle:P.leaf)
  if(H>18){
   for(let m=0;m<n;m+=2){
    let [X,Y]=sn[m],U=R*(.14+r()*.2)
    if(festive&&r()<.46)continue
    poly([[X-U*.5,Y],[X+.25*U,Y-U*.56],[X+U,Y-.22*U],[X+U*.72,Y+.18*U],[X+.3*U,Y],[X,Y+U*.22]],m>n*.65?P.shade:P.snow)
    box(X,Y-U*.3,U*.68,U*.21,P.bright)
   }
  }
  if(festive){
   for(let m=0;m<Math.round(4+p*10);m++){
    const f=m/(3+p*10)*1.78-.9,X=x+f*R,Y=b+R*(.02-.27*f*f)-H*.012
    if(main)coolLed(a,X,Y,Math.max(.60,H*(.006+.002*r())))
    else spark(X,Y,Math.max(1,H*(.009+.004*r())),m%4?'#d8f6ff':'#a6dcff',m%2===0)
   }
   for(let m=0;m<2+p*4;m++){
    const f=r()*1.6-.8,X=x+f*R,Y=b-H*(.024+r()*.045),B=H*(.011+.009*r())
    ellipse(X,Y,B*1.12,B*1.17,P.dark)
    ellipse(X,Y-.15*B,B,B,['#bde3ff','#8ebdde','#dce9ef','#a9c5d5','#fffaf6'][(j+m)%5])
    box(X-.54*B,Y-.9*B,B*.65,B*.63,main?'#e7f7ff':'#fff9ca')
   }
  }
 }
 if(festive){
  if(main){
   const R=H*.048,outline=Array.from({length:17},(_,i)=>{const a=i*Math.PI/8-Math.PI/2,r=R*(i%2?.28:1);return [x+r*Math.cos(a),top+r*Math.sin(a)]})
   if(a.t>.16)glow(x,top,R*2.7,'#719aff',.42)
   line(outline,'#a4c7ff',Math.max(1,R*.19));line(outline,'#f1f8ff',Math.max(.5,R*.08))
  }else{star(a,x,top,H*.065,'#d7f5ff');spark(x,top,H*.025,'#e6faff')}
  glow(x,y-H*.43,H*.6,'#a8dcff',.06)
 }
}
export function deciduous(a,x,y,H,seed){
 const {line,box,ellipse,P}=a,r=random(seed),R=H*(.27+r()*.13)
 if(H<9){ellipse(x,y-H*.53,R,R,P.shade);return}
 line([[x,y],[x,y-H*.52]],P.bark,H*.062)
 const centers=[]
 for(let i=0;i<8;i++){
  const d=i*2.39,m=(.38+.51*r())*R
  let X=x+Math.sin(d)*m,Y=y-H*.59+Math.cos(d)*m*.9
  line([[x,y-H*.22],[x+(X-x)*.42,y-H*.42],[X,Y]],P.bark,H*.035)
  centers.push([X,Y,(.32+r()*.41)*R])
 }
 centers.sort((a,b)=>a[1]-b[1])
 for(let [X,Y,B] of centers){
  ellipse(X,Y,B,B*.89,P.shade);ellipse(X-B*.08,Y-B*.17,B*.94,B*.76,P.snow)
  if(H<19)continue
  for(let j=0;j<12;j++){
   let rad=r()*6.28,U=X+Math.sin(rad)*B*.87,V=Y+Math.cos(rad)*B*.78
   ellipse(U,V,B*.22,B*.27,j%4?(V<Y?P.snow:P.ground):P.shade)
   box(U-B*.16,V-B*.31,B*.36,B*.16,P.bright)
  }
  line([[x+(X-x)*.65,y-H*.39],[X,Y+B*.15],[X-B*.5,Y-B*.22]],P.bark,Math.max(.7,H*.019))
  line([[X,Y+B*.15],[X+B*.49,Y-B*.37]],P.bark,.9)
 }
}
export function lamp(a,x,y,H){
 const {P,line,box,poly,glow,t,spark}=a,B=H*.097
 if(H<6){spark(x,y-H,1.1);return}
 box(x-B*.31,y-H,B*.62,H,P.ink);box(x-B*.61,y-H*.18,B*1.2,H*.18,P.dark)
 box(x,y-H,B*.19,H*.84,'#a88765')
 let Y=y-H
 poly([[x-B,Y-B],[x+B,Y-B],[x+.61*B,Y+B],[x-.61*B,Y+B]],'#ffdd66',P.dark,Math.max(1,H*.035))
 poly([[x-B*1.32,Y-B],[x,Y-2.2*B],[x+B*1.32,Y-B]],P.ink)
 line([[x-B,Y-B*1.35],[x,Y-B*2.08],[x+.74*B,Y-B*1.55]],P.snow,B*.42)
 spark(x,Y,Math.max(1,B*1.09),'#fff3a7',false);glow(x,Y,H*.81,'#ff9818',.36+t*.51)
}
export function snowman(a,x,y,H){
 const {P,box,ellipse,line,poly}=a,h=H/18
 line([[x-7*h,y-11*h],[x,y-6*h],[x+7*h,y-12*h]],P.bark,1.5*h)
 for(let [Y,R] of [[4,4.7],[9,3.8],[13,3.1]]){
  ellipse(x,y-Y*h,R*h,R*h,P.shade);ellipse(x-.6*h,y-(Y+.45)*h,(R-.5)*h,(R-.5)*h,'#f8f6ff')
 }
 box(x-3*h,y-11*h,6*h,1.55*h,'#db1c3e');box(x+h,y-11*h,1.8*h,5*h,'#ec3140')
 box(x-4*h,y-16.5*h,8*h,1.6*h,P.ink);box(x-2.5*h,y-20*h,5*h,4*h,P.ink);box(x-2*h,y-18*h,4*h,h,'#dc2838')
 for(let j of [-1.4,1.4])box(x+j*h,y-14.5*h,h,h,P.dark)
 poly([[x,y-13*h],[x-3.7*h,y-12.5*h],[x,y-11.9*h]],'#ff6c14')
 for(let y1 of [8,5,3])box(x-h,y-y1*h,h,h,P.dark)
}
export function hut(a,x,y,w,beth=false,shade=0){
 const {P,s,box,poly,line,ellipse,spark,glow,t}=a,h=w*.66,b=y-h*.84
 cpost(-.43);cpost(.4)
 function cpost(u){box(x+u*w,y-h,.055*w,h,'#6a342c')}
 poly([[x-w*.44,y-h*.8],[x+w*.43,y-h*.85],[x+w*.43,y],[x-w*.44,y]],'#73352c',P.ink)
 box(x-.39*w,b+.06*h,w*.78,h*.5,'#ffb44c')
 for(let j=0;j<9;j++)box(x+w*(-.39+j*.09),b+.09*h,.02*w,h*.5,'#d48034')
 glow(x,b+h*.2,w*.68,'#ff9b24',.65)
 for(let j=0;j<(beth?3:1);j++){
  let X=x+(j-(beth?1:0))*w*.225,Y=y-h*.48
  ellipse(X,Y,.07*w,.081*w,'#804435');ellipse(X,Y,.06*w,.06*w,'#ffdf9a')
  box(X-.07*w,Y+.06*w,.14*w,w*.19,['#46708b','#d84936','#f6e1ab'][j])
  if(beth){line([[X-w*.07,Y-w*.07],[X+w*.03,Y-w*.09],[X+w*.06,Y+w*.06]],'#fff9cd',w*.03)}
 }
 if(!beth){
  box(x-.47*w,y-.3*h,.92*w,.28*h,'#9b4430')
  for(let j=0;j<9;j++)box(x+w*(-.4+j*.1),y-.38*h,.07*w,.1*h,['#d93335','#fff2c0','#6a9237'][j%3])
  box(x-.46*w,y-.31*h,.93*w,.04*w,'#ffca82')
 }
 let peak=b-h*.57
 poly([[x-w*.56,b],[x-w*.02,peak],[x+w*.55,b]],beth?'#854427':['#b73034','#397363','#b95429'][shade%3],P.ink)
 line([[x-w*.58,b],[x-w*.02,peak],[x+w*.57,b]],P.snow,w*.082)
 for(let j=-4;j<=4;j++)spark(x+j*w*.11,peak+w*.105+Math.abs(j)*w*.065,.035*w,'#fff8ad',j%3===0)
 if(beth)star(a,x,peak-.052*w,.122*w)
}
export function garland(a,x,y,X,Y,bend,count){
 const {line,P,spark,s,box}=a
 let pts=[]
 for(let j=0;j<=count;j++) {
  let k=j/count;pts.push([x+(X-x)*k,y+(Y-y)*k+Math.sin(k*Math.PI)*bend])
 }
 line(pts,P.spruce,Math.max(1,s*.31))
 for(let i=0;i<pts.length;i++){
  let [u,v]=pts[i]
  if(i%5===0)box(u-s*.22,v-s*.29,s*.45,s*.54,'#cf3044')
  else spark(u,v+.13*s,Math.max(.85,s*.22),i%4?'#ffcd56':'#fffbc1',false)
 }
}
export function wreath(a,x,y,r){
 for(let i=0;i<20;i++){
  let X=x+Math.sin(i*.314)*r,Y=y+Math.cos(i*.314)*r
  a.ellipse(X,Y,r*.34,r*.34,i%2?a.P.needle:a.P.leaf)
  if(i%3===0)a.spark(X,Y,r*.16,i%2?'#ffcb59':'#fe2c38',false)
 }
 a.poly([[x-r*.66,y-r*1.44],[x+r*.69,y-r*.75],[x+r*.67,y-r*1.43],[x-r*.66,y-r*.79]],'#e7152e')
}

// +Y is south. The carved faces look towards the town hall.
export function nativity(a,X,Y){
 const {point,poly,line,s,cam,P,spark}=a,base=cam.height(X,Y)
 const p=(x,y,z=0)=>point(X+x,Y+y,z,base)
 const noct=(a.t??0)*.33, tone=col=>noct?mix(col,P.shadow,noct):col
 const wood=tone('#895231'),light=tone('#c18b56'),cream=tone('#eee1c8'),dark=tone('#462e27')
 const beam=(A,B,w,col=wood)=>line([p(...A),p(...B)],col,w*s)
 const draw=(pts,col)=>poly(pts.map(q=>p(...q)),col)
 const objects=[],put=(x,y,fn)=>objects.push({depth:-cam.S*x+cam.C*y,fn})
 const rng=random(2612)
 draw([[-1.85,-1.85],[1.85,-1.85],[1.85,1.85],[-1.85,1.85]],'#b69966')
 if(s>2)for(let i=0;i<95;i++){
  const x=rng()*3.4-1.7,y=rng()*3.4-1.7
  beam([x,y],[x+rng()*.3-.15,y+rng()*.3-.15],.045,i%2?'#ead095':'#917047')
 }
 const corners=[[-1.9,-1.9],[1.9,-1.9],[1.9,1.9],[-1.9,1.9]]
 for(let i=0;i<4;i++){
  const A=corners[i],B=corners[(i+1)%4]
  put(...A,()=>{
   beam([...A,0],[...A,2.7],.16,light)
   const leds=[]
   for(let j=0;j<=28;j++){
    const ang=j/28*Math.PI*2*6,dx=.10*Math.cos(ang),dy=.10*Math.sin(ang),z=.10+j/28*2.52
    if(-cam.S*dx+cam.C*dy>=0)leds.push(p(A[0]+dx,A[1]+dy,z))
    else{coldStrand(a,leds,.055*s);if(leds.length===1)coolLed(a,...leds[0],.055*s);leds.length=0}
   }
   coldStrand(a,leds,.055*s)
  })
  if(i===2)continue
  const q=(t,h)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,h]
  put(...q(.5,0).slice(0,2),()=>{
   for(let j=1;j<16;j++)beam(q(j/16,.08),q(j/16,.67),.11,light)
   for(const h of [.14,.58])beam(q(0,h),q(1,h),.085)
   coldStrand(a,Array.from({length:24},(_,j)=>p(...q(j/23,.69))),.060*s)
  })
 }
 // Faceted wooden solids, back faces hidden at every camera angle.
 function solid(x,y,levels,color){
  const ring=([z,w,d])=>Array.from({length:10},(_,i)=>[x+w*Math.cos(i*.62831853),y+d*Math.sin(i*.62831853),z])
  let bottom=ring(levels[0])
  for(const level of levels.slice(1)){
   const top=ring(level)
   for(let i=0;i<10;i++){
    const j=(i+1)%10
    if(p(...bottom[i])[0]>p(...bottom[j])[0])draw([bottom[i],bottom[j],top[j],top[i]],mix(color,dark,(i%4)*.1))
   }
   bottom=top
  }
  draw(bottom,color)
 }
 function figure(x,y,mary){
  put(x,y,()=>{
   const h=mary?1.32:1.55
   solid(x,y,[[.05,.34,.26],[.84,.28,.24],[h-.14,.35,.26],[h,.23,.21]],mary?'#af7046':'#935636')
   solid(x,y,[[h-.15,.27,.25],[h+.25,.29,.26],[h+.45,.19,.19],[h+.5,.08,.08]],mary?cream:'#945934')
   if(cam.C>0){
    const face=(u,z,d=.266)=>[x+u,y+d,z]
    for(const k of [-1,1])beam(face(.22*k,.1),face(.18*k,h),.064,cream)
    solid(x,y+.21,[[h,.12,.07],[h+.22,.19,.11],[h+.34,.12,.07]],'#dda673')
    for(const k of [-1,1])beam(face(k*.077,h+.2,.32),face(k*.077,h+.22,.32),.041,dark)
    if(!mary)draw([face(-.18,h+.1,.33),face(.18,h+.1,.33),face(.13,h-.08,.33),face(0,h-.2,.33),face(-.14,h-.1,.33)],dark)
    else for(const k of [-1,1]){
     beam(face(.23*k,.78),face(.04*k,.92,.35),.12,cream)
     beam(face(.04*k,.9,.35),face(0,1.12,.34),.085,light)
    }
   }
  })
 }
 figure(-.78,.22,false);figure(.68,.24,true)
 put(0,1.06,()=>{
  for(const y of [.65,1.45])for(const k of [-1,1])beam([-.27*k,y,.04],[.27*k,y,.43],.08)
  draw([[-.31,.53,.42],[.31,.53,.42],[.31,1.56,.42],[-.31,1.56,.42]],dark)
  for(const k of [-1,1])beam([k*.31,.53,.43],[k*.31,1.56,.43],.09,light)
  solid(0,.68,[[.43,.13,.13],[.56,.15,.15],[.65,.08,.08]],light)
  solid(0,1.16,[[.43,.27,.37],[.57,.23,.32]],'#faf7eb')
 })
 put(1.09,1,()=>{
  solid(1.09,1,[[.06,.17,.27],[.43,.23,.38],[.61,.14,.26]],wood)
  solid(1.09,1.38,[[.09,.1,.11],[.31,.16,.17],[.44,.11,.11]],light)
 })
 objects.sort((a,b)=>a.depth-b.depth).forEach(o=>o.fn())
 for(let i=0;i<4;i++){
  const A=corners[i],B=corners[(i+1)%4]
  beam([...A,2.68],[...B,2.68],.15,wood)
  coldStrand(a,Array.from({length:23},(_,j)=>{const f=j/22;return p(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,2.57-.07*Math.sin(f*Math.PI))}),.057*s)
 }
 // The far eave can project above the ridge without the roof plane
 // being hidden. Paint both planes back to front using world depth.
 const eaves=cam.S<0?[-1,1]:[1,-1]
 for(const k of eaves){
  const x=k*2.15
  const vertices=[[x,-2.14,2.72],[x,2.14,2.72],[0,2.14,3.55],[0,-2.14,3.55]]
  const projected=vertices.map(q=>p(...q))
  poly(projected,mix('#465063',P.snow,k>0?.48:.68),dark,.08*s)
  // Register only the opaque planes, with their own depth at each vertex.
  // Never block the open shelter, the ground or the area under the eaves.
  if(a.depthY)(a.staticDepthFaces??=[]).push(projected.map(([u,v],i)=>
   [u,v,a.depthY(X+vertices[i][0],Y+vertices[i][1])-v]))

 }
 const v=cam.C>0?2.14:-2.14
 for(const k of [-1,1])beam([k*2.15,v,2.72],[0,v,3.55],.13,light)
 // The real front has a delicate illuminated net, not a wooden gate.
 if(cam.C>0)for(const z of [.58,.34,.14]){
  const pts=Array.from({length:25},(_,j)=>{const f=j/24;return p(-1.9+3.8*f,1.92,z-.07*Math.sin(f*Math.PI))})
  coldStrand(a,pts,.052*s)
 }
}
export function decoratedCone(a,X,Y,seed){
 const {point,poly,ellipse,line,s}=a,r=random(seed),[x,y]=point(X,Y),H=(1.74+r()*.28)*s,W=.48*s
 const top=y-H-.19*s,bottom=y-.17*s
 a.shadow?.(x,y,W*.95,W*.43)
 // Slender metal supports beneath the fabric, rounded skirt.
 for(const f of [-.65,-.22,.62])line([[x+f*W,bottom-.03*s],[x+f*W,y+.025*s]],'#9ba5a4',.041*s)
 poly([[x-.065*s,top],[x+W*.15,top+H*.27],[x+W*.52,top+H*.62],[x+W,bottom-.12*s],[x+W*.68,bottom],[x-W*.62,bottom],[x-W,bottom-.12*s],[x-W*.53,top+H*.62],[x-W*.16,top+H*.27]],'#f0ede7','#cac8c1',.055*s)
 for(let j=1;j<11;j++){const f=j/11,yy=top+H*f,R=W*f*.90;line([[x-R,yy],[x-R*.3,yy+.065*s],[x+R*.5,yy+.04*s],[x+R,yy]],j%2?'#dedbd6':'#faf8f3',.043*s)}
 for(let j=0;j<9;j++){
  const f=.24+r()*.7,u=(r()-.5)*1.48*W*f,v=top+H*f,B=.08*s,color=['#77584a','#9d7460','#64686d','#4b555f','#c6a579'][(seed+j)%5],cx=x+u
  if(j%3===0){const Q=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,R=i%2?B*.45:B;return [cx+R*Math.cos(a),v+R*Math.sin(a)]});poly(Q,color)}
  else if(j%3===1){ellipse(cx-B*.42,v-B*.26,B*.49,B*.49,color);ellipse(cx+B*.42,v-B*.26,B*.49,B*.49,color);poly([[cx-B*.86,v-B*.09],[cx+B*.86,v-B*.09],[cx,v+B*.94]],color)}
  else{ellipse(cx,v-B*.63,B*.38,B*.37,color);line([[cx-B,v-B*.02],[cx+B,v-B*.02]],color,.10*s);line([[cx,v-B*.09],[cx,v+B*.59]],color,.11*s);line([[cx-B*.64,v+B*.92],[cx,v+B*.42],[cx+B*.64,v+B*.92]],color,.08*s)}
 }
 const bow='#c24d42',b=.115*s
 poly([[x,top],[x-b*1.6,top-b],[x-b*1.35,top+b],[x,top+.02*s],[x+b*1.6,top+b],[x+b*1.6,top-b]],bow)
 line([[x,top],[x-b*.8,top+b*1.75]],bow,.065*s);line([[x,top],[x+b*.8,top+b*1.7]],bow,.065*s)
}
