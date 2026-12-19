import {camera,viewBounds,random,UP,groundDepthY} from './geo.js'
import {palette,mix} from './palette.js'
import {activityTime} from './day-rhythm.js'
import {waterMask} from './water-life.js'
export function surface(w,h){
 if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h)
 const c=document.createElement('canvas');c.width=w;c.height=h;return c
}
export function artist(canvas,cam,spec,alpha=false){
 const c=canvas.getContext('2d',{alpha,willReadFrequently:true}),{w,h,u,v,s,t}=spec,P=palette(t),ox=w/2-u*s,oy=h/2-v*s
 const lights=[],smoke=[],objects=[],hits=[],mask=[],water={flows:[],ripples:[],mask:null}
 function point(x,y,z=0,base){const [a,b]=cam.proj(x,y,z,base);return [a*s+ox,b*s+oy]}
 function path(pts,close=true){
  c.beginPath()
  for(let i=0;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1])
  if(close)c.closePath()
 }
 function poly(pts,color,edge,lw=1){
  path(pts);c.fillStyle=color;c.fill()
  if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}
 }
 function line(pts,col,width=1,dash){
  path(pts,false);c.strokeStyle=col;c.lineWidth=Math.max(.4,width)
  if(dash)c.setLineDash(dash);c.stroke()
  if(dash)c.setLineDash([])
 }
 function box(x,y,a,b,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(a)),Math.max(1,Math.round(b)))}
 function ellipse(x,y,a,b,col){if(a<=0||b<=0)return;c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI);c.fillStyle=col;c.fill()}
 function glow(x,y,r,col='#ffad39',power=.55){
  if(r<1)return
  let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.4,col+'8b');g.addColorStop(1,col+'00')
  c.save();c.globalAlpha=power;c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
 }
 function spark(x,y,r=1,col='#ffde75',twinkle=true){
  if(r>=.9)glow(x,y,r*3.25,'#ffb134',.26+t*.28)
  box(x-r*.55,y-r*.55,r*1.14,r*1.14,col)
  if(r>1.3)box(x-r*.32,y-r*.32,r*.65,r*.65,'#fffce2')
  if(twinkle&&s>1.4)lights.push([x,y,r,col])
 }
 function shadow(x,y,a,b){ellipse(x+a*.2,y+b*.16,a,b,P.shadow+'58');ellipse(x,y,a*.72,b*.8,P.shadow+'45')}
 function add(y,draw){objects.push({y,draw})}
 const visible=(x,y,r=0)=>x>=-r&&x<=w+r&&y>=-r&&y<=h+r
 c.lineJoin='round';c.lineCap='round'
 const depthY=(x,y)=>groundDepthY(cam,x,y,s,oy)
 return {c,P,cam,w,h,s,t,u,v,ox,oy,box,point,depthY,path,line,poly,ellipse,glow,spark,shadow,visible,lights,smoke,objects,hits,water,mask,add,clockMinute:spec.clockMinute??Math.floor(Date.now()/60000),
  activity:activityTime(spec.clockMinute,spec.activityMode),bounds:viewBounds(cam,u,v,w/s,h/s,150)}
}
export function relief(a){
 const {c,cam,P,w,h,s,ox,oy}=a
 const k=Math.max(5,Math.min(14,s*3)),W=Math.ceil(w/k)+1,H=Math.ceil(h/k)+1
 const buf=surface(W,H),q=buf.getContext('2d'),im=q.createImageData(W,H),data=im.data
 const col=Array.from({length:64},(_,i)=>{
  let v=parseInt((i<32?mix(P.shade,P.ground,i/32):mix(P.ground,P.bright,(i-32)/34)).slice(1),16)
  return [v>>16,v>>8&255,v&255]
 })
 const {height}=cam
 for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++){
  const [X,Y]=cam.inverse((x*k-ox)/s,(y*k-oy)/s)
  const m=height(X-6,Y+4)-height(X+6,Y-4)
  const cl=col[Math.max(0,Math.min(63,Math.round(34+m*5)))]
  data[p++]=cl[0];data[p++]=cl[1];data[p++]=cl[2];data[p++]=255
 }
 q.putImageData(im,0,0)
 c.drawImage(buf,-k/2,-k/2,W*k,H*k)
}
// Palette steps and single-pixel clusters make the edges crisp when enlarged.
export function finish(a){
 const {c,w,h,s}=a
 const im=c.getImageData(0,0,w,h),d=im.data
 if(a.water.flows.length||a.water.ripples.length)a.water.mask=waterMask(im,a.P)
 let r=95
 for(let i=0;i<d.length;i+=4){
  r=Math.imul(r,1664525)+1013904223|0
  const n=((r>>>28)-8)*.72
  d[i]=((d[i]+n+4)>>3)*8;d[i+1]=((d[i+1]+n+4)>>3)*8;d[i+2]=((d[i+2]+n+4)>>3)*8
 }
 c.putImageData(im,0,0)
}
export function star(a,x,y,R,col='#ffdb59'){
 const pts=[]
 for(let i=0;i<16;i++){
  let b=i*Math.PI/8,r=R*(i%2?.28:i%4?.69:1)
  pts.push([x+Math.cos(b)*r,y+Math.sin(b)*r])
 }
 a.glow(x,y,R*3.1,'#ffb22a',.9);a.poly(pts,col,'#e08a2b',1)
 a.line([[x-R*.63,y],[x+R*.63,y]],'#fffcd8',Math.max(1,R*.19));a.line([[x,y-R*.69],[x,y+R*.69]],'#fffcd8',Math.max(1,R*.19))
}
