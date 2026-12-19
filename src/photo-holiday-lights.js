import {mix} from './palette.js'

// User's December 2026 photos. Pole bases on the west curb; the
// along-street spacing is estimated, not a lamp passport.
export const elektroComets=[[57.7,-110],[57.9,-143],[58.2,-166]]
export const photoSquareStar=({source,id,p:[x]})=>source==='decoration'&&id===69728072&&x>-32&&x<145
export const elektro={id:113989279,extension:113988648,position:[53.6,-146.0],source:'https://akelektro.eu/prodejna-letovice/',box:[57.2,-152.4]}
export const elektroStyles=[
 [elektro.id,['#cf753f','#78695f',1,3.98,'elektro']],
 [elektro.extension,['#d57c44','#78695f',1,3.98,'elektro']]
]
const shape=(n,start,a,b)=>Array.from({length:2*n},(_,i)=>{
 const t=start+Math.PI*i/n,r=i%2?b:a
 return [Math.cos(t)*r,Math.sin(t)*r]
})
const cometPaths=[
 [[.08,.42],[.25,.17],[.48,.05],[.70,.03],[.96,.14],[1.22,.37],[1.49,.62],[1.77,.68],[1.47,.36],[1.14,.11],[.84,-.05],[.55,-.13],[.28,-.05],[.08,.20],[.08,.42]],
 [[.13,.37],[.36,.18],[.65,.16],[.93,.26],[1.18,.42]],
]
const close=p=>[...p,p[0]]
export function paintPhotoMotif(a,Pole,type,towardRoad){
 const {point,s,t,P,line,glow,visible}=a
 if(s<.9||!visible(...point(...Pole),9*s))return
 const comet=type==='comet',B=comet?[1,0]:towardRoad,off=comet?.32:1.04,H=comet?4.47:4.65
 if(!B)return
 const p=(u,v)=>point(Pole[0]+B[0]*(off+u),Pole[1]+B[1]*(off+u),H-v)
 const L=(path,col,w)=>line(path.map(([u,v])=>p(u,v)),col,w*s)
 const blue=t>.20?'#1648ff':'#63718b',rim=t>.20?(comet?'#e1f4ff':'#73b5ff'):'#9aa9c5'
 L([[comet?-.29:-1.04,-.30],[comet?.35:-.49,-.30]],P.ink,.060)
 if(comet){
  for(const path of cometPaths){L(path,blue,.135);L(path,rim,.039)}
  const star=close(shape(5,-Math.PI/2,.50,.217).map(([x,y])=>[x+1.20,y+.02]))
  L(star,blue,.153);L(star,rim,.063)
  if(t>.22)glow(...p(1.11,0),1.75*s,'#2958ff',.20*t)
 }else{
  const outline=close(shape(8,-Math.PI/2,.91,.51)),inside=close(shape(8,-Math.PI/2,.65,.36))
  L(close(shape(26,0,1.00,1.00)),t>.20?'#3979d6':'#808a95',.045)
  L(outline,blue,.151);L(outline,rim,.066)
  L(inside,blue,.12);L(inside,mix(blue,rim,.5),.044)
  if(t>.22)glow(...p(0,0),2.3*s,'#234fff',.25*t)
 }
}
export function paintElektro(a,b,f,{L,h,shade}){
 const {s,c,box,poly,line,t,P}=a
 const ext=b.id===elektro.extension,front=f.j===(ext?1:2)
 const color=x=>mix(x,P.shadow,shade),orange=color('#db7845'),frame=color('#263c62')
 box(0,-h,L,h,orange)
 box(0,-.44*s,L,.44*s,color('#977f6c'))
 if(!front)return
 const window=(left,right,door,bright)=>{
  const X=left*L,W=(right-left)*L
  box(X,-2.61*s,W,2.54*s,frame)
  const n=door?2:Math.round(W/(1.02*s))
  for(let i=0;i<n;i++){
   const k=X+W*i/n,w=W/n
   box(k+.06*s,-2.48*s,w-.12*s,.46*s,color('#324b78'))
   box(k+.06*s,-1.96*s,w-.12*s,1.75*s,bright?mix('#a47b52',P.gold,.46):color('#52647c'))
   if(!door&&s>=2){box(k+.26*s,-1.20*s,.32*s,.64*s,color(['#c3c0b9','#72554b','#7b8d9f'][i%3]));box(k+.33*s,-1.12*s,.18*s,.25*s,color('#273140'))}
   if(s>3.1&&!door){c.font='bold italic '+(.22*s)+'px sans-serif';c.fillStyle='#edc568';c.textAlign='center';c.fillText('PLANEO',k+w/2,-2.16*s,w*.85)}
  }
 }
 if(ext){
  window(.12,.25,true,t>.2)
  window(.47,.95,false,t>.40)
  const X=.185*L,W=Math.min(.29*L,4.6*s)
  box(X-W/2,-h+.55*s,W,.98*s,color('#3e5879'))
  if(s>1.8){c.font='italic bold '+(.47*s)+'px sans-serif';c.fillStyle='#eef1fa';c.textAlign='center';c.fillText('AK ELEKTRO',X,-h+1.17*s,W*.91)}
 }else{
  window(.055,.48,false,t>.47);window(.62,.95,false,t>.50)
 }
 // White icicles, never infer strings on the other three elevations.
 if(s<.7)return
 const y=-h+.10*s,C=t>.2?'#f8f2d5':'#e0dee3',n=Math.max(2,Math.round(L/(.31*s)))
 line([[.1*s,y],[L-.1*s,y]],color('#dbdbe0'),.052*s)
 for(let i=0;i<n;i++){
  const x=(i+.5)*L/n,d=(.16+.17*((i*23)%7)/6)*s
  line([[x,y],[x,y+d]],C,.035*s)
  if(t>.23)box(x-.045*s,y+d-.035*s,.09*s,.08*s,i%3?'#fff4d8':'#e1f3ff')
 }
}
export function paintElektroBox(a){
 const {position:p}=elektro,xy=elektro.box,{s,point,visible,cam,zbuf,P,poly,line}=a
 if(s<.8||!visible(...point(...p),27*s))return
 const base=cam.height(...xy),Y=point(...xy)[1],Z=(base-329)*.68*s
 const v=(u,d,h)=>[...point(xy[0]+d,xy[1]+u,h,base),Z+.89*s*h]
 const p0=v(-1.65,-.27,0),p1=v(1.65,-.27,0),p2=v(-1.65,.27,0),p3=v(1.65,.27,0)
 const q0=v(-1.65,-.27,1.68),q1=v(1.65,-.27,1.68),q2=v(-1.65,.27,1.68),q3=v(1.65,.27,1.68)
 const shapes=[[p0,p1,q1,q0],[p2,p3,q3,q2],[p0,p2,q2,q0],[p1,p3,q3,q1],[q0,q1,q3,q2]]
 const faces=shapes.map((p,i)=>({p,k:zbuf?.face(-170399,p),i,d:p.reduce((n,[x,y,z])=>n+y+z,0)/4})).sort((u,v)=>u.d-v.d)
 a.add(Y,()=>{for(const f of faces)a.paint(f.k,()=>{
  poly(f.p,mix(f.i===4?'#d5d3d0':'#b9b8b2',P.shadow,.2+.33*a.t),P.ink,.055*s)
  if(f.i!==1)return
  for(let i=1;i<8;i++){const u=-1.65+3.3*i/8;line([v(u,.28,.05),v(u,.28,1.43)],mix('#69716d',P.shadow,.4),.027*s)}
  for(const h of [.30,.60,.88,1.16,1.45])line([v(-1.63,.28,h),v(1.63,.28,h)],mix('#69716d',P.shadow,.4),.027*s)
 })})
}
