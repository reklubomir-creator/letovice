import {random,clamp} from './geo.js'
import {mix} from './palette.js'
import {star} from './paint.js'
export function spruce(a,x,y,H,seed,festive=false){
 const {poly,line,box,ellipse,P,spark,s,glow}=a,r=random(seed),W=H*(festive?.345:.255),top=y-H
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
    spark(X,Y,Math.max(1,H*(.009+.004*r())),m%4?'#ffcd49':'#fffbdd',m%2===0)
   }
   for(let m=0;m<2+p*4;m++){
    const f=r()*1.6-.8,X=x+f*R,Y=b-H*(.024+r()*.045),B=H*(.011+.009*r())
    ellipse(X,Y,B*1.12,B*1.17,P.dark)
    ellipse(X,Y-.15*B,B,B,['#e42839','#fbd05c','#bde3ff','#f34430','#fffaf6'][(j+m)%5])
    box(X-.54*B,Y-.9*B,B*.65,B*.63,'#fff9ca')
   }
  }
 }
 if(festive){star(a,x,top,H*.095);glow(x,y-H*.43,H*.6,'#ffb430',.06);spark(x,top,H*.03,'#fff7c0')}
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
  else spark(u,v+.13*s,Math.max(.85,s*.22),i%4?'#ffcd56':'#fffbc1',i%3===0)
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
