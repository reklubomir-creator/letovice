// Current storefront, drawn in the existing facade plane without moving its bays.
export const iceWindowMenus=[[-2.15,.52],[1.60,.53],[2.20,.53]]
export function drawIceWindowSign(a,{X,R,G,tone}){
 const {c,s,t}=a,cream='#fff9eb',yellow='#e7b52b',blue='#253e76',red='#b73939',wood='#57362d'
 const stripes=(x,z,w,h,accent,pitch)=>{
  R(x,z,w,h,cream)
  c.save();c.beginPath();c.rect(x*s,-z*s,w*s,h*s);c.clip()
  const slant=h*.69
  for(let u=x-slant;u<x+w;u+=pitch)G([[u,z-h],[u+pitch*.53,z-h],[u+pitch*.53+slant,z],[u+slant,z]],accent)
  c.restore()
 }
 // Dark underside gives the projecting sign depth without changing the walkway.
 const x=X-1.72,w=3.44,z=3.60,h=.91
 G([[x,z-h],[x+w,z-h],[x+w+.15,z-h+.11],[x+.15,z-h+.11]],'#a5814a')
 G([[x+w,z],[x+w+.15,z+.13],[x+w+.15,z-h+.11],[x+w,z-h]],'#c4a24e')
 G([[x,z],[x+w,z],[x+w+.15,z+.13],[x+.15,z+.13]],'#f5dfa4')
 stripes(x,z,w,h,yellow,.66)
 for(const [rel,mw] of iceWindowMenus){
  const u=X+rel,top=2.57,mh=1.84
  R(u-.025,top+.035,mw+.05,mh+.07,wood)
  stripes(u,top,mw,mh,'#416aa0',.29)
  for(let i=0;i<8;i++)R(u+.10,top-.24-i*.165,(mw-.20)*(i%3?.86:1),i%3?.023:.042,i%3?'#344d73':'#34415c')
 }
 if(s<1.38)return
 c.textAlign='center';c.textBaseline='middle';c.font='900 '+Math.max(.39*s,2.4)+'px serif'
 c.strokeStyle=cream;c.lineWidth=.09*s;c.lineJoin='round'
 for(const [label,height,color] of [['ZMRZLINA',3.31,blue],['LETOVICE',2.92,red]]){
  c.strokeText(label,X*s,-height*s,w*.81*s);c.fillStyle=tone(color);c.fillText(label,X*s,-height*s,w*.81*s)
 }
 const colors=['#ff5556','#62e884','#4288ff','#ffe16c']
 const bulbs=(pts,phase)=>{
  a.line(pts.map(([u,v])=>[u*s,-v*s]),tone('#474445'),.045*s)
  let i=phase
  for(let j=1;j<pts.length;j++){
   const [u,v]=pts[j-1],[U,V]=pts[j],n=Math.max(1,Math.round(Math.hypot(U-u,V-v)/.23))
   for(let k=0;k<n;k++,i++){
    const du=u+(U-u)*k/n,dv=v+(V-v)*k/n,col=colors[i%colors.length]
    if(t>.18)a.glow(du*s,-dv*s,Math.max(1.05,.17*s),col,.37*t)
    const b=Math.max(.56,.105*s)
    c.fillStyle=t>.18?col:tone(col);c.fillRect(du*s-b/2,-dv*s-b/2,b,b)
   }
  }
 }
 bulbs([[x,2.72],[X-.9,2.65],[X,2.63],[X+.9,2.65],[x+w,2.72]],0)
 bulbs([[X-1.28,2.48],[X-.19,2.41],[X+1.23,2.48]],2)
 for(const [i,[rel,mw]] of iceWindowMenus.entries()){
  const u=X+rel
  bulbs([[u,2.57],[u+mw,2.57],[u+mw,.73],[u,.73],[u,2.57]],i)
 }
}
