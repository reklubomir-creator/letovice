import {viewBounds} from './geo.js'
// A one-off festive overlay in real Czech time, not the simulated map clock.
const START=Date.parse('2026-12-24T19:39:00+01:00')
const END=Date.parse('2026-12-25T00:00:00+01:00')
const colors=[['#c7444c','#ffe08b'],['#277e68','#f5e1a3'],['#3d78b8','#dceeff'],['#d39b42','#a93c4d'],['#8459a9','#f7e5bd']]
export function giftSnowActive(now=Date.now(),config={motion:true,snow:true}){
 return !!config.motion&&!!config.snow&&now>=START&&now<END
}
const mod=(a,b)=>(a%b+b)%b,BASE=4
function roll(i,j,salt){let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(salt,1274126177);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296}
// All particles are permanently indexed on a geographic world lattice. Coarser
// zoom levels use a nested subset of the very same anchors, not new positions.
export function giftStride(z){return Math.max(1,2**Math.round(Math.log2(92/(BASE*z))))}
export function giftWorldPose(i,j,time){
 const k=roll(i,j,5),phase=mod(roll(i,j,1)+time*(.075+.05*k),1)
 return {x:i*BASE+(roll(i,j,2)-.5)*BASE*.84+Math.sin(time*.7+roll(i,j,3)*Math.PI*2)*.7,y:j*BASE+(roll(i,j,4)-.5)*BASE*.84+Math.sin(time*.4+k*5)*.8,up:2+40*(1-phase),size:2.1+k*.8,alpha:Math.min(1,phase*8,(1-phase)*8)*(.74+k*.26),color:Math.floor(roll(i,j,6)*colors.length)}
}
export function giftStarPose(time){return {x:-4+41*Math.cos(time*.095),y:2+24*Math.sin(time*.095),up:15+3*Math.sin(time*.16),size:3.5}}
function project(M,p){const [x,y]=M.screen(p.x,p.y,p.up);return [x,y,p.size*M.z]}
function gift(c,x,y,size,color,alpha){
 const [box,ribbon]=colors[color],r=size*.18,wide=size*1.12,body=size*.80
 x-=wide/2;y-=body/2
 c.globalAlpha=alpha
 c.fillStyle='#19273f';c.fillRect(x-size*.055,y+size*.12,wide+size*.11,body+size*.18)
 c.fillStyle=box;c.fillRect(x,y+size*.15,wide,body);c.fillRect(x-size*.055,y,wide+size*.11,size*.22)
 c.fillStyle=ribbon;c.fillRect(x+(wide-r)/2,y,r,body+size*.15);c.fillRect(x,y+body*.48+size*.15,wide,r)
 const mid=x+wide/2,loop=size*.33
 c.fillRect(mid-loop-size*.05,y-size*.23,loop,r);c.fillRect(mid+size*.05,y-size*.23,loop,r);c.fillRect(mid-r/2,y-size*.1,r,r)
}
const pattern=['....a....','....a....','...aba...','..abbba..','aabbbbbaa','..abbba..','...aba...','....a....','....a....']
function drawStar(M,time){
 const c=M.c,p=giftStarPose(time),[x,y,size]=project(M,p),unit=size/9
 if(x < -size||x>M.w+size||y< -size||y>M.h+size||unit<.07)return
 c.globalAlpha=.96
 for(let row=0;row<pattern.length;row++)for(let col=0;col<pattern[row].length;col++){
  const p=pattern[row][col];if(p==='.')continue
  c.fillStyle=p==='b'?'#fffbd3':'#ffd35b';c.fillRect(x+(col-4)*unit,y+(row-4)*unit,unit,unit)
 }
 for(let i=1;i<=3;i++){
  const trail=giftStarPose(time-i*.21),[tx,ty]=M.screen(trail.x,trail.y,trail.up)
  c.globalAlpha=.68-i*.15;c.fillStyle='#ffe18b';c.fillRect(tx,ty,unit,unit)
 }
}
export function createGiftWeather(M){
 let key='',anchors=[]
 return time=>{
  const {c,w,h,z}=M
  if(!w||!h||z<=0)return
  const next=[M.u,M.v,z,M.q,w,h].join(':')
  if(next!==key){
   key=next;anchors=[]
   let stride=giftStride(z),b=viewBounds(M.cam,M.u,M.v,w/z,h/z,50)
   // Bound candidate count on huge screens and unusually steep terrain.
   while((b[2]-b[0])*(b[3]-b[1])/(BASE*stride)**2>1800)stride*=2
   const step=BASE*stride
   for(let i=Math.floor(b[0]/step);i<=Math.ceil(b[2]/step);i++)for(let j=Math.floor(b[1]/step);j<=Math.ceil(b[3]/step);j++)anchors.push([i*stride,j*stride])
  }
  c.save()
  for(const [i,j] of anchors){
   const p=giftWorldPose(i,j,time),[x,y,size]=project(M,p)
   if(p.alpha<=0||x< -size||x>w+size||y< -size||y>h+size)continue
   gift(c,x,y,size,p.color,p.alpha)
  }
  drawStar(M,time);c.restore()
 }
}
