// North-facing storefront, 1.08 metres from the wall.
export function bearStep(time){
 const t=time/.72,n=Math.floor(t),u=Math.min(1,(t-n)/.78)
 const at=i=>2.8*Math.sin(i*Math.PI/12)
 const x=at(n)+(at(n+1)-at(n))*u
 const len=Math.hypot(18.1,6.8)
 return {p:[-171.05+(18.1*x+6.8*1.08)/len,-24.4+(6.8*x-18.1*1.08)/len],
  jump:4*u*(1-u),wave:Math.sin(time*4),r:.78}
}
export function drawBear(M,{p,jump,wave}){
 const {c,z}=M,[x,y]=M.screen(...p)
 if(M.obscured(x,y))return
 const snow='#fffefa',shade='#c6d9e8',ink='#263245',red='#c33342'
 const oval=(x,y,w,h,col,angle=0)=>{
  c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fillStyle=col;c.fill()
 }
 c.save();c.translate(x,y);c.scale(z,z)
 oval(0,0,.62-.09*jump,.22,'#1f31474d')
 c.translate(0,-.44*jump);c.rotate(.055*wave)
 for(const i of [-1,1]){
  oval(i*.26,-.21,.205,.24,shade)
  oval(i*.26,-.13,.23,.13,snow)
  oval(i*.52,-1.03-.3*jump,.18,.4,shade,i*(.45+1.35*jump))
  oval(i*.52,-1.07-.3*jump,.15,.37,snow,i*(.45+1.35*jump))
 }
 oval(0,-.88,.51,.73,shade);oval(.03,-.9,.45,.65,snow)
 oval(0,-1.47,.49,.14,red);oval(.29,-1.21,.103,.34,red,-.18)
 for(const i of [-1,1]){
  oval(i*.41,-2.25,.18,.19,snow);oval(i*.41,-2.25,.105,.105,'#c7a6a2')
 }
 oval(0,-1.94,.61,.54,shade);oval(0,-1.98,.58,.51,snow)
 for(const i of [-1,1])oval(i*.23,-1.99,.052,.072,ink)
 oval(0,-1.79,.27,.19,'#e0e9ed');oval(0,-1.86,.125,.082,ink)
 c.restore()
}
