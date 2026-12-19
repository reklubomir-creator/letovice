// Real local opening window, independent of twilight or the map's lighting preview.
export const krajIsOpen=hour=>hour>=8&&hour<18
export const krajLift=jump=>.78*jump
// North-facing storefront, 1.08 metres from the wall.
export function krajStep(time){
 const t=time/.72,n=Math.floor(t),u=Math.min(1,(t-n)/.78)
 const at=i=>2.8*Math.sin(i*Math.PI/12)
 const x=at(n)+(at(n+1)-at(n))*u
 const len=Math.hypot(18.1,6.8)
 return {p:[-171.05+(18.1*x+6.8*1.08)/len,-24.4+(6.8*x-18.1*1.08)/len],
  jump:4*u*(1-u),wave:Math.sin(time*4),r:.78}
}

// Stylized canvas sprite drawn from the supplied mascot reference. Ground
// footprint and pedestrian clearance are unchanged; no image is downloaded.
export function drawKrajanek(M,{p,jump,wave}){
 const {c,z}=M,[x,y]=M.screen(...p)
 const line=(colour,w,draw)=>{
  c.beginPath();draw();c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.strokeStyle=colour;c.stroke()
 }
 const fill=(colour,draw)=>{c.beginPath();draw();c.closePath();c.fillStyle=colour;c.fill()}
 const ellipse=(x,y,w,h,colour,q=0)=>fill(colour,()=>c.ellipse(x,y,w,h,q,0,Math.PI*2))
 const arc=(colour,w,pts)=>line(colour,w,()=>{c.moveTo(...pts[0]);c.quadraticCurveTo(...pts[1],...pts[2])})
 const rope=(w,draw)=>{
  line('#ab7746',w+.046,draw);line('#ebc48d',w,draw);line('#ffdfa6',w*.45,draw)
 }
 const deeps='#163d32',green='#276044',lightGreen='#44805a',cream='#ffe2ad',sand='#d2a16a',ink='#143c32',red='#cb4e28',redLight='#ef713b'
 c.save();c.translate(x,y);c.scale(z,z)
 ellipse(0,0,.60-.08*jump,.19,'#23334856')
 c.translate(0,-krajLift(jump));c.rotate(.065*wave)
 // Rounded green boots.
 for(const i of [-1,1]){
  ellipse(i*.26,-.32,.175,.28,deeps)
  ellipse(i*.26,-.30,.138,.23,green)
  ellipse(i*.31,-.142,.265,.165,deeps,-i*.06)
  ellipse(i*.33,-.176,.224,.117,green,-i*.06)
  ellipse(i*.37,-.19,.119,.054,lightGreen,-i*.06)
 }
 // Oval bobbin-lace body, crossed cords and three flower motifs.
 ellipse(0,-.87,.70,.54,'#956439')
 ellipse(0,-.89,.665,.508,sand)
 ellipse(0,-.92,.616,.45,'#e5bf89')
 for(const i of [-1,1]){
  rope(.092,()=>{c.moveTo(i*-.56,-1.03);c.bezierCurveTo(i*-.28,-1.27,i*.14,-.61,i*.39,-.49);c.quadraticCurveTo(i*.66,-.64,i*.65,-.86)})
  rope(.075,()=>{c.moveTo(i*-.63,-.91);c.bezierCurveTo(i*-.38,-1.08,i*.05,-.62,i*.28,-.45)})
 }
 const flower=(u,v,r,n)=>{
  for(let i=0;i<n;i++){
   const a=i*Math.PI*2/n,px=Math.cos(a),py=Math.sin(a)
   ellipse(u+px*r*.74,v+py*r*.74,r*.56,r*.31,'#b67f4d',a)
   ellipse(u+px*r*.76,v+py*r*.76,r*.48,r*.245,cream,a)
   ellipse(u+px*r*.88,v+py*r*.88,r*.17,r*.088,'#bc8b5a',a)
  }
  ellipse(u,v,r*.32,r*.32,'#fff0c4')
 }
 flower(-.35,-.84,.124,5);flower(.01,-.86,.159,6);flower(.37,-.86,.115,5)
 // Scarlet ears and cheeks distinguish the face from the former bear.
 for(const i of [-1,1]){
  ellipse(i*.499,-1.74,.146,.207,'#943d28',i*.43)
  ellipse(i*.510,-1.754,.119,.173,red,i*.43)
  ellipse(i*.525,-1.780,.079,.119,redLight,i*.43)
 }
 ellipse(0,-1.826,.532,.477,'#986b48')
 ellipse(0,-1.829,.504,.444,cream)
 // Cream thread around the face and the very recognizable bow on top.
 for(const i of [-1,1]){
  for(let j=0;j<2;j++)rope(.054,()=>{c.moveTo(0,-2.253-j*.02);c.bezierCurveTo(i*(.37+j*.08),-2.27,i*(.50+j*.044),-1.98,i*(.399+j*.048),-1.58)})
  rope(.091,()=>{c.moveTo(i*.035,-2.241);c.bezierCurveTo(i*.07,-2.58,i*.43,-2.705,i*.48,-2.53);c.bezierCurveTo(i*.53,-2.334,i*.186,-2.284,i*.035,-2.241)})
  const ex=i*.165
  ellipse(ex,-1.825,.056,.075,ink)
  ellipse(ex-.013,-1.854,.019,.019,'#f8f6dd')
  ellipse(i*.275,-1.71,.075,.061,'#eb8757',i*.17)
  arc(ink,.031,[[ex-.07,-1.95],[ex,-2.0],[ex+.061,-1.955]])
 }
 ellipse(0,-2.251,.09,.07,'#b98b57',-.31);ellipse(0,-2.257,.072,.054,cream,-.31)
 arc(ink,.036,[[-.080,-1.738],[0,-1.641],[.080,-1.738]])
 // Folded forest-green scarf and rolled end.
 fill(deeps,()=>{c.moveTo(-.47,-1.61);c.quadraticCurveTo(-.04,-1.455,.46,-1.6);c.quadraticCurveTo(.59,-1.58,.60,-1.46);c.quadraticCurveTo(.53,-1.24,.11,-1.26);c.quadraticCurveTo(-.36,-1.26,-.57,-1.5);c.quadraticCurveTo(-.58,-1.58,-.47,-1.61)})
 arc(green,.169,[[-.46,-1.52],[.03,-1.30],[.484,-1.484]])
 ellipse(.645,-1.44,.204,.259,deeps,-.33);ellipse(.655,-1.44,.162,.216,green,-.33)
 line(lightGreen,.056,()=>{c.moveTo(.543,-1.561);c.bezierCurveTo(.726,-1.74,.866,-1.469,.739,-1.31);c.bezierCurveTo(.643,-1.25,.573,-1.438,.658,-1.52);c.quadraticCurveTo(.731,-1.563,.723,-1.448)})
 // Golden spool in the raised mitten, with a loose thread across the lace.
 const sx=-.645,sy=-1.342-.08*jump-.035*wave
 arc('#9d6c35',.074,[[sx-.03,sy+.205],[sx+.02,-.88],[.185,-1.122]])
 arc('#ffd76c',.041,[[sx-.03,sy+.190],[sx+.02,-.903],[.185,-1.143]])
 c.save();c.translate(sx,sy);c.rotate(-.246)
 ellipse(0,.15,.235,.092,'#9b5b2d')
 c.fillStyle='#be7f37';c.fillRect(-.161,-.148,.322,.297)
 for(let j=0;j<5;j++)arc(j%2?'#e7a334':'#ffd66f',.053,[[-.156,-.113+j*.055],[0,-.089+j*.055],[.156,-.114+j*.055]])
 ellipse(0,-.165,.235,.090,'#945629')
 ellipse(0,-.185,.222,.078,'#d49448')
 ellipse(0,-.188,.061,.025,'#653d25')
 c.restore()
 ellipse(-.789,sy+.143,.131,.142,'#a84128')
 ellipse(-.805,sy+.13,.103,.119,redLight)
 ellipse(.662,-1.007,.145,.143,'#9c3a26')
 ellipse(.676,-1.027,.121,.121,red)
 ellipse(.660,-1.055,.084,.085,redLight)
 c.restore()
}
