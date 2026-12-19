import {mix} from './palette.js'

// Lotex storefront, Masarykovo náměstí 148/6. The lettering records
// the photographed façade, not current occupancy or opening hours.
export const square148={
 id:113988974,south:12,levels:2,eave:7.25,roofScale:.72,
 windows:[.204,.460,.689,.881],door:.495,shopBays:[[.135,.35],[.63,.772],[.818,.946]],
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=09G1Dp4dpQkWWQgqP5NqJg&heading=6.25',
 cadastre:'https://vdp.cuzk.gov.cz/vdp/ruian/adresnimista/2024314'
}
export function drawSquare148Facade(a,{j,L,h,shade}){
 const {P,s,box,c}=a, tone=c=>mix(c,P.shadow,shade),front=j===square148.south
 const plaster=tone('#8d8069'),brick=tone('#a4624d'),base=tone('#615a53'),frame=tone('#eeeae0'),glass=tone('#546674'),red=tone('#813337')
 box(0,-h,L,h,plaster)
 box(0,-h,L,.16*s,tone('#703b39'))
 box(0,-.72*s,L,.72*s,base)
 if(!front)return
 const yd=-.72*s,top=-h*.46
 box(0,top,L,yd-top,brick)
 if(s>3)for(let y=top+.1*s,i=0;y<yd;y+=.20*s,i++){
  box(0,y,L,.022*s,tone('#9a7762'))
  for(let x=(i%2?.2:.4)*s;x<L-.04*s;x+=.40*s)box(x,y,.019*s,.19*s,tone('#9a7762'))
 }
 for(const t of square148.windows){
  const W=2*s,H=1.46*s,x=t*L-W/2,y=-.785*h
  box(x-.06*s,y-.065*s,W+.12*s,H+.13*s,tone('#514737'))
  box(x,y,W,H,frame)
  for(const k of [0,1])box(x+(.10+.965*k)*s,y+.09*s,.865*s,H-.18*s,glass)
  box(x-.07*s,y+H,W+.14*s,.085*s,frame)
 }
 for(const [i,[start,end]] of square148.shopBays.entries()){
  const x=start*L,W=(end-start)*L,y=top+.11*s,H=yd-y
  box(x,y,W,H,frame)
  for(const k of [0,1]){
   const w=W/2-.14*s,u=x+k*W/2+.065*s
   box(u,y+.065*s,w,.46*s,red)
   box(u,y+.59*s,w,H-.68*s,tone(i===0?'#697578':'#5b6764'))
   if(s>4)for(let n=0;n<3;n++)box(u+(.12+n*.26)*w,y+(.97+.14*(n%2))*s,w*.12,.72*s,tone(['#ac966e','#99826d','#7a786e'][n]))
  }
 }
 const dw=2.84*s,dx=square148.door*L-dw/2,doorTop=top+.14*s
 box(dx,doorTop,dw,-doorTop,base)
 box(dx+.08*s,doorTop+.09*s,dw-.16*s,-doorTop-.23*s,tone('#b0a395'))
 for(const k of [0,1]){
  const x=dx+(.15+1.53*k)*s
  box(x,doorTop+.18*s,1.01*s,-doorTop-.46*s,frame)
  box(x+.09*s,doorTop+.26*s,.83*s,.47*s,glass)
  box(x+.09*s,doorTop+.82*s,.83*s,-doorTop-1.17*s,tone('#524a42'))
 }
 for(let i=0;i<3;i++)box(dx-.13*s,-(.25-i*.08)*s,dw+.26*s,.065*s,tone(i%2?'#a69b90':'#c3baae'))
 const panel=.76*s,step=.91*s,x0=square148.door*L-step*2
 for(const [i,ch] of [...'LOTEX'].entries()){
  const x=x0+i*step
  box(x-panel/2,top-.84*s,panel,.69*s,tone('#783e39'))
  if(s>3.7){
   c.fillStyle=frame;c.font='bold '+(.49*s)+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
   c.fillText(ch,x,top-.49*s)
  }
 }
 for(const x of [.02*s,L-.108*s])box(x,-h,.088*s,h,tone('#75463d'))
}
