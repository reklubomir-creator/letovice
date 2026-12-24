// A one-off festive overlay in real Czech time, not the simulated map clock.
const START=Date.parse('2026-12-24T19:39:00+01:00')
const END=Date.parse('2026-12-25T00:00:00+01:00')
const colors=[['#c7444c','#ffe08b'],['#277e68','#f5e1a3'],['#3d78b8','#dceeff'],['#d39b42','#a93c4d'],['#8459a9','#f7e5bd']]
export function giftSnowActive(now=Date.now(),config={motion:true,snow:true}){
 return !!config.motion&&!!config.snow&&now>=START&&now<END
}
const mod=(a,b)=>(a%b+b)%b
export function giftCount(w,h){return w>0&&h>0?Math.min(96,Math.max(14,Math.round(w*h/10000))):0}
export function drawGiftSnow(c,flakes,w,h,time){
 // Screen-space particles cover the entire map regardless of pan, zoom or rotation.
 // Use the existing seeded weather particles, cap the draw cost, no DOM or network work.
 c.save()
 for(let i=0,n=Math.min(flakes.length,giftCount(w,h));i<n;i++){
  const [u,v,k,j]=flakes[i],size=9+Math.round(k*10),x=Math.round(mod(u*(w+32)+time*(6+k*7)+Math.sin(time*.7+j)*16,w+32)-16),y=Math.round(mod(v*(h+40)+time*(17+30*k),h+40)-20)
  const [box,ribbon]=colors[i%colors.length],r=Math.max(2,Math.round(size*.18)),wide=size+2,body=Math.round(size*.8)
  c.globalAlpha=.68+k*.30
  c.fillStyle='#19273f';c.fillRect(x-1,y+2,wide+2,body+3)
  c.fillStyle=box;c.fillRect(x,y+3,wide,body);c.fillRect(x-1,y,wide+2,4)
  c.fillStyle=ribbon;c.fillRect(x+Math.floor((wide-r)/2),y,r,body+3);c.fillRect(x,y+Math.round(body*.48)+3,wide,r)
  // Two ribbon loops and a knot are recognizable even at the smallest size.
  const mid=x+Math.floor(wide/2),loop=Math.max(3,Math.floor(size*.33))
  c.fillRect(mid-loop-1,y-4,loop,3);c.fillRect(mid+1,y-4,loop,3);c.fillRect(mid-1,y-2,3,3)
 }
 c.restore()
}

// One small travelling star, not an additional snowfall of stars.
export function drawGiftStar(c,w,h,time){
 if(w<=0||h<=0)return
 const x=Math.round(mod(time*24+w*.27,w+48)-24),y=Math.round(h*(.46+.25*Math.sin(time*.12)))
 const size=2,pattern=['....a....','....a....','...aba...','..abbba..','aabbbbbaa','..abbba..','...aba...','....a....','....a....']
 c.save();c.globalAlpha=.96
 for(let row=0;row<pattern.length;row++)for(let col=0;col<pattern[row].length;col++){
  const p=pattern[row][col];if(p==='.')continue
  c.fillStyle=p==='b'?'#fffbd3':'#ffd35b';c.fillRect(x+(col-4)*size,y+(row-4)*size,size,size)
 }
 // Short, sparse sparkling tail, fading behind the moving star.
 for(let i=1;i<=3;i++){
  c.globalAlpha=.62-i*.14;c.fillStyle='#ffe18b';c.fillRect(x-9-i*5,y+Math.round(Math.sin(time*2-i)*3),size,size)
 }
 c.restore()
}
