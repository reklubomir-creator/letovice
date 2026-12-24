import {giftSnowActive,createGiftWeather} from './gift-snow.js'
import {centerUnderpassInterior,centerUnderpassRampHeight} from './center-road-fixes.js'
import {zastavkyRoadLevel} from './zastavky-bridges.js'
import {halasovaRoadLevel} from './halasova-bridges.js'
import {paintRybnikyFigures} from './rybniky-nativity.js'
import {eventAt,decemberVisitors} from './square-december-events.js'
import {sweeperRoutes,sweeperDaylight,sweeperFrame,sweeperProfile} from './street-sweeper.js'
import {animatedTownHallFlags} from './town-hall-cloth.js'
import {squareFamilyRoutes,familyDaylight,familyFrame,christmasFamilyRoutes,christmasFamilyFrame} from './square-family.js'
import {runSlices} from './work-slices.js'
import {refuseFleetLayout,refuseFleetFrame,refuseBeacon} from './refuse-fleet.js'
import {yardLife} from './yard.js'
import {civicLayout,civicWalkClear,civicStroll,civicFrame} from './civic-cameo.js'
import {bodyClass,carDimensions,carSections,specialLoad,trainBody,vehiclePalette,vehicleCabProfile,cargoFaces,truckBeacon,beaconLit,emergencyLivery} from './vehicle-style.js'
import {vehicleIndicator} from './indicators.js'
import {drawWater} from './water-life.js'
import {walkerIndex,screenBounds} from './performance.js'
import {krajStep,drawKrajanek,krajIsOpen} from './ice-krajanek.js'
import {beetleLayout,beetleFrame} from './christmas-beetle.js'
import {roadPose} from './road-collision.js'
import {byId} from './places.js'
import {ducks} from './ducks.js'
import {riverVisit,visitLift,feedParticles} from './river-terrace.js'
import {winterLife} from './winter-life.js'
import {pedestrianClearance,walkerRadius,roomFor} from './pedestrian-space.js'
import {walkingGraphSteps,planTrip,advanceTrip,walkerIndoors} from './pedestrian-trips.js'
import {buildingEntrances} from './pedestrian-entrances.js'
import {coach} from './rail.js'
import {exposed,maskFarSide,portalAt} from './bridge.js'
import {movement} from './traffic.js'
import {livery} from './livery.js'
import {read} from './map.js'
import {parkedVehicles,parkingOccupancy,vehicleLampEnds,vehicleEndVisible} from './vehicle-life.js'
import {activityTime,pedestrianActivity,schoolRush,stableRoll,christmasEveFamilyTime,christmasEveAtHome,isChristmasEve} from './day-rhythm.js'
import {schoolPlace,schoolNodeKind} from './school-calendar.js'
import {policeFleetLayoutSteps,policeFleetFrame} from './police-fleet.js'
import {random,along,clamp,distancePath,viewBounds,intersects,inside,bounds,tree} from './geo.js'
const cars=['#c2c8ce','#f4f3ef','#29323b','#525c65','#334d85','#ad3038','#728292','#1f7469','#b79d72','#672c45','#e4b93b','#2d3138','#f1f0eb','#a3acb2','#1b4162','#6e8272']
const coats=['#b94b4a','#387bbc','#687582','#e6b24e','#348269','#77458f','#a54c61','#355173','#464e50','#d1b68c','#65734f','#9983a8','#275b5d','#8b6750','#7e94ab','#c7c7ba']
const mod=(a,b)=>(a%b+b)%b
function path(c,ps,fill,stroke,width=1){
 c.beginPath();for(let p of ps)c.lineTo(p[0],p[1]);c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function rect(c,x,y,w,h,col){
 c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))
}
function haze(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
// Stable variation: no flickering outfit or accessory as the frame advances.
export function pedestrianProfile(seed,allowStroller=true,still=false){
 const h=(Math.imul((Number(seed)|0)^0x5bd1e995,0x45d9f3b)>>>0),r=h%100
 const type=still?'adult':r<12&&allowStroller?'stroller':r>=12&&r<22?'cane':r>=22&&r<32?'child':'adult'
 return {type,speed:type==='cane'?.64:type==='stroller'?.82:type==='child'?.88:1,
  height:type==='child'?.72:.90+(h%19)/100,coat:coats[(h>>>8)%coats.length],
  trousers:['#243144','#3b3c43','#384c59','#4b4241'][(h>>>14)%4],
  skin:['#f0c4a0','#d3a07e','#ab7759','#e2b48a'][(h>>>18)%4],hat:(h>>>22)%5,bag:((h>>>25)%4===0)}
}
export function person(M,world,x,y,seed,time,freeze=false,heading=[1,0],profile=pedestrianProfile(seed,true,freeze)){
 const {z,c}=M,s=clamp(z*.224,.64,4.35)*profile.height
 const [dx,dy]=heading,side=dx<0?-1:1,step=freeze?0:Math.sin(time*7*profile.speed+seed%100)
 if(profile.seated)y+=s*1.6
 const col=profile.coat,skin=profile.skin,ink='#263043'
 const b=(X,Y,W,H,color)=>rect(c,x+X*s,y-Y*s,W*s,H*s,color)
 const line=(X,Y,U,V,color,w)=>{c.beginPath();c.moveTo(x+X*s,y-Y*s);c.lineTo(x+U*s,y-V*s);c.strokeStyle=color;c.lineWidth=Math.max(.65,w*s);c.stroke()}
 const oval=(X,Y,rx,ry,color)=>{c.beginPath();c.ellipse(x+X*s,y-Y*s,Math.max(.5,rx*s),Math.max(.5,ry*s),0,0,Math.PI*2);c.fillStyle=color;c.fill()}
 const point=(u,v,h=0)=>[dx*u-dy*v,-dy*u-dx*v+h]
 const stroller=profile.type==='stroller',cane=profile.type==='cane'
 c.save();M.clipStatic?.(M.depthY(...world),x-8*s,y-12*s,x+8*s,y+3*s);c.lineCap='round';c.lineJoin='round'
 oval(0,.1,2.1,.65,'#15183455')
 // Separate legs, shoes, shoulders, sleeves, head and winter accessories.
 for(const k of [-1,1]){
  const X=k*.72,foot=X+k*step*.63*side
  if(profile.seated){line(X,4.1,X+side*1.2,3.8,profile.trousers,1.05);line(X+side*1.2,3.8,X+side*1.25,2.1,profile.trousers,1.05);line(X+side*1.25,2.1,X+side*1.75,2,ink,.68)}
  else {line(X,4.1,foot,.65,profile.trousers,1.05);line(foot,.65,foot+side*.48,.48,ink,.68)}
 }
 line(0,4.15,0,7.3,col,2.65)
 oval(0,7.05,1.55,1.04,col)
 if(profile.winterCoat){
  path(c,[[x-1.11*s,y-6.75*s],[x+1.11*s,y-6.75*s],[x+1.36*s,y-2.95*s],[x-1.36*s,y-2.95*s]],col)
  line(0,6.20,0,3.33,ink,.19)
  for(const z of [4.25,4.87,5.49])oval(.26,z,.11,.11,'#5e646d')
 }
 line(-.83,6.6,-1.55-step*.32,4.65,col,.92)
 line(.83,6.6,1.55+step*.32,4.65,col,.92)
 if(profile.bag&&!stroller&&!cane){b(-1.6-side*.45,6.9,1.4,2.5,'#746452')}
 if(profile.hatHair){
  // Stylized waves sit behind the face and peek out at both sides of the cap.
  for(const k of [-1,1]){
   oval(k*.92,8.87,.42,.68,profile.hair)
   oval(k*1.14,8.49,.33,.31,profile.hair)
   oval(k*1.07,8.10,.39,.30,profile.hair)
   if(s>2.65)oval(k*1.28,8.27,.14,.21,'#856955')
  }
 }
 oval(0,8.85,1.03,1.11,skin)
 if(profile.hat!==0){oval(0,9.42,1.15,.66,col);line(-1,9.15,1,9.15,ink,.27);if(profile.hat===3)oval(0,10.05,.32,.32,'#dcd5c6')}
 else oval(-side*.18,9.32,1.05,.45,profile.hair||'#655046')
 line(-1.05,7.8,1.05,7.8,profile.scarf||(profile.hat%2?'#ded3bf':'#8c4c48'),.42)
 if(profile.civic){
  if(profile.longHair){oval(-.96,8.75,.28,.97,profile.hair);oval(.96,8.75,.28,.97,profile.hair)}
  if(profile.shirt){path(c,[[x-.64*s,y-7.65*s],[x+.64*s,y-7.65*s],[x,y-4.9*s]],profile.shirt)}
  if(profile.crossed){line(-1.22,6.65,.85,5.75,col,.8);line(1.22,6.55,-.84,5.85,col,.8);line(-.35,6.2,.35,6.05,skin,.42)}
  if(profile.glasses){line(-.95,8.95,-.14,8.95,ink,.43);line(.14,8.95,.95,8.95,ink,.43);line(-.14,9.03,.14,9.03,ink,.19)}
 }
 if(profile.feeding){
  const wave=Math.max(0,Math.sin(profile.throwPhase*Math.PI/.30))*1.6*(profile.throwPhase<.30?1:0)
  line(side*1.05,6.6,side*(1.9+wave),5.4+wave,col,.95)
  oval(side*(1.9+wave),5.4+wave,.28,.3,skin)
 }
 if(profile.soupBowl&&!stroller&&!cane){
  // Visitor cradles a small bowl of soup in both hands.
  line(-1.0,6.6,-.62,5.25,col,.92);line(1.0,6.6,.62,5.25,col,.92)
  oval(-.63,5.20,.24,.25,skin);oval(.63,5.20,.24,.25,skin)
  oval(0,5.02,.76,.32,'#d7e0e3');oval(0,5.20,.62,.18,'#b48449')
 }
 if(profile.talking){
  const wave=Math.sin(time*3+seed)*.55
  line(side*1.1,6.6,side*(2.15+wave),5.9+wave,col,.9)
  oval(side*(2.15+wave),5.9+wave,.28,.3,skin)
 }
 if(profile.police){
  // Dark uniform, peaked cap and reflective high-visibility vest.
  b(-1.1,7.7,2.2,2.8,'#d7e83c')
  b(-1.1,6.65,2.2,.36,'#e6edf2')
  b(-1.1,5.75,2.2,.36,'#e6edf2')
  b(-.53,7.4,1.06,.5,'#24344d')
  oval(0,9.65,1.25,.48,'#18273c')
  b(-1.25,9.45,2.5,.23,'#18273c')
  b(-.23,9.65,.46,.3,'#e5e9ec')
 }
 if(profile.streetSweeper){
  // Visible silver bands and a small backpack on the far shoulder.
  b(-1.22,7.63,2.44,3.10,'#ee782b')
  b(-1.22,6.51,2.44,.30,'#f4ebcd')
  b(-1.22,5.47,2.44,.30,'#f4ebcd')
  if(dy<-.18){
   b(-.76,7.14,1.53,2.28,'#393c44')
   b(-.63,6.45,1.28,.32,'#69615e')
   line(-.50,6.72,.50,6.72,'#b1936b',.09)
  }else if(Math.abs(dx)>.48){
   oval(-side*1.17,6.27,.63,1.10,'#3b414b')
   line(-side*.91,7.11,-side*.57,6.05,'#777777',.19)
  }else{
   line(-.75,7.62,-.52,5.77,'#73706d',.19)
   line(.75,7.62,.52,5.77,'#73706d',.19)
  }
  const motion=profile.sweeping?Math.sin(time*5.1)*.84:0
  const broomX=side*(2.62+motion),broomY=profile.sweeping?.19:1.04+Math.abs(step)*.24
  line(side*1.76,5.30,broomX,broomY,'#9b7955',.25)
  line(broomX-.49,broomY-.04,broomX+.57,broomY-.10,'#5d4d47',.39)
  for(const k of [-.35,-.10,.17,.39])line(broomX+k,broomY+.04,broomX+k+.11,broomY-.23,'#bc9668',.15)
  line(side*.95,6.66,side*1.83,5.18,col,.82);oval(side*1.83,5.14,.28,.26,skin)
  const panX=-side*2.08,panY=profile.sweeping?.26:1.91
  line(-side*1.42,4.78,panX,panY+.37,'#647177',.24)
  path(c,[[x+(panX-.56)*s,y-panY*s],[x+(panX+.43)*s,y-panY*s],[x+(panX+.50)*s,y-(panY+.39)*s],[x+(panX-.36)*s,y-(panY+.49)*s]],'#56626b','#252f36',Math.max(.5,s*.078))
  oval(-side*1.41,4.72,.24,.25,skin)
 }
 if(stroller){
  // The pram follows the path heading, including when the walker turns back.
  const at=(u,v,h)=>point(u,v,h)
  const seg=(a,b,color,w)=>line(...a,...b,color,w)
  const wheel=(u,v)=>{const [X,Y]=at(u,v,.53);oval(X,Y,.52,.52,ink)}
  for(const u of [2.4,4.9])for(const v of [-.78,.78])wheel(u,v)
  seg(at(2.4,0,.65),at(4.9,0,.65),'#535d65',.38)
  seg(at(2.7,0,.7),at(4.1,0,2.2),'#535d65',.45)
  const [X,Y]=at(3.75,0,2.1);oval(X,Y,1.55,.93,'#485d70')
  const [U,V]=at(4.4,0,2.95);oval(U,V,.91,1.05,'#667f91')
  const handle=at(1.4,0,4.8);seg(at(2.7,0,2.3),handle,'#333d46',.38)
  seg([side*.9,6.5],handle,col,.88)
 }else if(cane){
  const [X,Y]=point(1.1,1.25,.25),hand=[side*1.45,4.65]
  line(...hand,X,Y,'#725742',.43);line(hand[0]-.36,hand[1],hand[0]+.36,hand[1],ink,.5)
 }
 c.restore()
}
// Original high-definition isometric shading inspired by OpenTTD extra zoom.
// Preserve continuous geometry and local vehicle liveries.
const hdVehicleColors=new Map()
export function hdVehiclePalette(base){
 if(hdVehicleColors.has(base))return hdVehicleColors.get(base)
 const fallback=vehiclePalette(base)
 if(!/^#[0-9a-f]{6}$/i.test(base))return fallback
 const n=parseInt(base.slice(1),16),rgb=[n>>16,(n>>8)&255,n&255]
 const tone=(scale,offset=0)=>'#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round(v*scale+offset))).toString(16).padStart(2,'0')).join('')
 const result={roof:tone(1.045,9),faces:[tone(.90,4),tone(.76,4),tone(.84,4),tone(.98,3)]}
 hdVehicleColors.set(base,result)
 return result
}
// At a given screen X, a rigid carriage occupies a range of horizontal
// ground depths. Compare the static buffer with the front of that range,
// not with the elevated midpoint of the entire carriage.
export function trainClipDepth(corners,maxElevation){
 return (x,y)=>{
  let front=-Infinity
  for(let i=0;i<corners.length;i++){
   const A=corners[i],B=corners[(i+1)%corners.length],dx=B[0]-A[0]
   if(x<Math.min(A[0],B[0])-1e-6||x>Math.max(A[0],B[0])+1e-6)continue
   const v=Math.abs(dx)<1e-6?Math.max(A[1],B[1]):A[1]+(B[1]-A[1])*(x-A[0])/dx
   front=Math.max(front,v)
  }
  // The maximum roof elevation bounds depth on nearly end-on views.
  return Math.min(Number.isFinite(front)?front:y+maxElevation,y+maxElevation)
 }
}
function vehicle(M,l,at,dir,i,train=false,engine=false,still=false,run=null,truck=false,extra={}){
 const {c,z,screen}=M
 const semi=extra.kind==='semi',half=train?6.6:still?3.7:semi?6.2:truck?2.7:1.35
 const A=along(l,at-half),B=along(l,at+half),d=Math.hypot(B[0]-A[0],B[1]-A[1])||1
 let tx=(B[0]-A[0])/d,ty=(B[1]-A[1])/d
 let [X,Y]=along(l,at)
 const carriage=train?coach(l,at):null
 if(train){[X,Y]=carriage.point(0);tx=carriage.dx;ty=carriage.dy}
 else if(!extra.parked&&!extra.yard&&!extra.own){
  const pose=roadPose(l,at,still?5.2:semi?8.1:truck?4.05:extra.kind==='ambulance'?2.95:2.13,1,extra.lateral||0)
  X=pose.x;Y=pose.y;tx=pose.dx;ty=pose.dy
 }
 const roadLevel=train||extra.parked?null:(halasovaRoadLevel(M.height,X,Y)??zastavkyRoadLevel(M.height,X,Y))
 const lift=train?carriage.point(0)[2]-(M.height(X,Y)-329)*.68/.89:roadLevel==null?0:(roadLevel-M.height(X,Y))*.68/.89
 const [x,y]=screen(X,Y,lift)
 if(x< -22*z||x>M.w+22*z||y< -16*z||y>M.h+16*z)return
 const kind=extra.kind,ambulance=kind==='ambulance',fire=kind==='fire',police=kind==='police'
 const izs=emergencyLivery(kind,extra.municipal)
 const model=bodyClass(i,kind),[length,width,height]=carDimensions(model)
 const loco=train&&trainBody(run,engine)==='locomotive'
 const L=train?8.7:still?5.2:ambulance?2.95:semi?8.1:truck?4.05:length,W=train?1.54:still||truck||ambulance?1.21:width,H=train?3.7:still?3.05:ambulance?2.65:semi?3.95:truck?3.3:height
 c.save()
 // Project the whole vehicle, including roof accessories and forward beam.
 // The former oversized rectangle forced depth scans far outside the sprite.
 const clipPoints=[],level=M.height(X,Y)
 for(const u of [-L-1.1,L+1.1])for(const v of [-W-1.1,W+1.1])for(const h of [0,H+1.2]){
  const [a,b]=train?M.cam.proj(...carriage.point(u,v,h),329):M.cam.proj(X+tx*u-ty*v,Y+ty*u+tx*v,h,roadLevel??level)
  clipPoints.push([M.w/2+(a-M.u)*z,M.h/2+(b-M.v)*z])
 }
 if(!extra.parked&&M.t>.20&&z>.65)for(const v of [-3.5,3.5])clipPoints.push(screen(X+tx*(L+15)-ty*v,Y+ty*(L+15)+tx*v))
 let trainGround
 if(train){
  const footprint=[[-L-1.1,-W-.2],[L+1.1,-W-.2],[L+1.1,W+.2],[-L-1.1,W+.2]]
  const corners=footprint.map(([u,v])=>{
   const [wx,wy]=carriage.point(u,v)
   const [a,b]=M.cam.proj(wx,wy,0,329)
   return [M.w/2+(a-M.u)*z,M.h/2+(b-M.v)*z]
  })
  const maxElevation=(Math.max(carriage.point(-L,0)[2],carriage.point(L,0)[2])+H+1.2)*.89*z
  trainGround=trainClipDepth(corners,maxElevation)
 }
 M.clipStatic?.(M.depthY(X,Y),...screenBounds(clipPoints,Math.max(4,z*2.5)),trainGround)
 const limits=train||extra.parked?[[-L,L]]:exposed(X,Y,tx,ty,L)
 for(const [lo,hi] of limits){
 const mid=(lo+hi)*.5
 const masked=!train&&!extra.parked&&maskFarSide(M,X+tx*mid,Y+ty*mid)
 const lv=roadLevel??M.height(X,Y),p=(u,v,h)=>{
  u=clamp(u,lo,hi)
  let [a,b]=train?M.cam.proj(...carriage.point(u,v,h),329):M.cam.proj(X+tx*u-ty*v,Y+ty*u+tx*v,h,lv)
  return [M.w/2+(a-M.u)*z,M.h/2+(b-M.v)*z]
 }
 const dark='#20232b',white='#eaf2fe',paint=train||still?livery(run,train?'train':'bus'):null,hue=extra.own?'#278fe4':kind==='newbeetle'?'#f6ce25':kind==='refuse'?'#f2c51f':kind==='hook'||kind==='container'?'#edece5':paint?paint.base:izs?izs.base:cars[i%cars.length]
 const shades=hdVehiclePalette(hue)
 // Continuous projected vertices keep silhouettes stable during pan and rotation.
 const body=(z0,z1,len,width,col,roof,windows=0)=>{
  let ring=[[len,-width],[len,width],[-len,width],[-len,-width]]
  for(let m=0;m<4;m++){
   let A=ring[m],B=ring[(m+1)%4]
   let P=p(...A,z0),Q=p(...B,z0)
   if(Q[0]>P[0])continue
   path(c,[P,Q,p(...B,z1),p(...A,z1)],hdVehiclePalette(col).faces[m],dark,.72)
   if(windows&&z>1.3){
    let n=m%2===1?windows:1
    for(let j=0;j<n;j++){
     let f=(j+.12)/n,g=(j+.88)/n
     let pt=(t,h)=>p(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,h)
     path(c,[pt(f,z0+.1),pt(f,z1-.11),pt(g,z1-.11),pt(g,z0+.1)],(train||still)&&M.t>.3?(j%3?'#ffe3a1':'#d7ad70'):'#34445c')
    }
   }
  }
  path(c,ring.map(([a,b])=>p(a,b,z1)),hdVehiclePalette(roof).roof,dark,.6)
 }
 path(c,[[L,W],[L,-W],[-L,-W],[-L,W]].map(([u,v])=>p(u,v,0)),dark)
 if(train){
  for(const u of [-6.6,6.6])for(const v of [-1,1]){
   const [x,y]=p(u,v*1.36,.32);rect(c,x-.85*z,y-.32*z,1.7*z,.64*z,dark)
  }
  if(!engine)path(c,[p(L,.8,1),p(9.55,.8,1),p(9.55,.8,2.9),p(L,.8,2.9)],dark,dark)
 }
 const ends=vehicleLampEnds({train,engine,tail:extra.tail,parked:extra.parked})
 if(ends.front&&hi>=L&&M.t>.20&&z>.65){
  const reach=train?15:9,spread=train?3.5:2.8
  const world=(u,v)=>{const a=X+tx*u-ty*v,b=Y+ty*u+tx*v;const h=roadLevel==null?null:(halasovaRoadLevel(M.height,a,b)??zastavkyRoadLevel(M.height,a,b));return screen(a,b,h==null?0:(h-M.height(a,b))*.68/.89)}
  const start=world(L,0),end=world(L+reach,0)
  const g=c.createLinearGradient(...start,...end)
  g.addColorStop(0,'rgba(255,235,174,'+(.34*M.t)+')');g.addColorStop(1,'rgba(255,235,174,0)')
  path(c,[world(L,-W*.75),world(L+reach,-spread),world(L+reach,spread),world(L,W*.75)],g)
 }
 // Separate the chassis, cab and cargo. Tapered cross-sections give cars
 // real windscreens, bonnets and boots instead of stacked rectangular boxes.
 const face=(ps,color,edge=null)=>path(c,ps.map(q=>p(...q)),color,edge,Math.max(.35,Math.min(.95,z*.075)))
 const line3=(a,b,color,width=.09)=>{c.beginPath();c.moveTo(...p(...a));c.lineTo(...p(...b));c.strokeStyle=color;c.lineWidth=Math.max(.55,z*width);c.stroke()}
 const shape=(rows,color,roof=color,glass=false)=>{
  // rows: [longitudinal position, half-width, lower height, upper height]
   const top=rows.map(([u,w,a,h])=>[u,w,h])
  for(const sign of [-1,1]){
   for(let j=1;j<rows.length;j++){
    const [u,w,a,h]=rows[j-1],[v,ww,aa,hh]=rows[j]
    const A=[u,w*sign,a],B=[v,ww*sign,aa]
    if((p(...B)[0]-p(...A)[0])*sign<0)continue
    face([A,B,[v,ww*sign,hh],[u,w*sign,h]],glass?'#344a60':hdVehiclePalette(color).faces[sign<0?1:3],dark)
   }
  }
  for(const j of [0,rows.length-1]){
   const [u,w,a,h]=rows[j],A=[u,-w,a],B=[u,w,a]
   if((p(...B)[0]-p(...A)[0])*(j===0?-1:1)>0)continue
   face([A,B,[u,w,h],[u,-w,h]],glass?'#40546a':hdVehiclePalette(color).faces[j===0?2:0],dark)
  }
  for(let j=1;j<top.length;j++){
   const [u,w,h]=top[j-1],[v,ww,hh]=top[j]
   face([[u,-w,h],[u,w,h],[v,ww,hh],[v,-ww,hh]],glass&&Math.abs(h-hh)>.18?'#40566d':hdVehiclePalette(roof).roof,dark)
  }
 }
 const block=(a,b,w,low,high,col,top=col)=>shape([[a,w,low,high],[b,w,low,high]],col,top)
 const sideInView=side=>(p(L,side*W,0)[0]-p(-L,side*W,0)[0])*side>0
 const endInView=end=>vehicleEndVisible(end,p(end*L,W,0)[0]-p(end*L,-W,0)[0])
 const sidePanel=(a,b,v,low,high,color)=>face([[a,v,low],[b,v,low],[b,v,high],[a,v,high]],color)
 const endPanel=(u,w,low,high,color)=>face([[u,-w,low],[u,w,low],[u,w,high],[u,-w,high]],color)
 const wheel=(u,r)=>{
  if(u-r<lo||u+r>hi)return
  for(const sign of [-1,1]){
   const v=sign*W*.92,points=Array.from({length:z>3?12:8},(_,k)=>{const a=k*Math.PI*2/(z>3?12:8);return [u+Math.cos(a)*r,v,r+.04+Math.sin(a)*r]})
   face(points,'#19212b')
   if(z>1.3)face(points.map(q=>[u+(q[0]-u)*.46,v,r+.04+(q[2]-r-.04)*.46]),'#a9aeb0')
  }
 }
 if(!train){
  const axles=semi?[-6.3,-5.15,-4,2.65,5.9]:truck?[-2.65,-1.7,2.6]:still?[-3.4,3.25]:ambulance?[-1.85,1.8]:[-1.35,1.35]
  for(const u of axles)wheel(!truck&&!still&&!ambulance?u*L/2.13:u,truck||still?.49:.32)
 }else for(const bogie of [-6.6,6.6])for(const offset of [-.88,.88])wheel(bogie+offset,.45)
 if(paint){
  body(.22,.48,L*.96,W*.92,'#303a43','#3c454c')
  body(.48,H*.73,L,W,paint.base,paint.base)
  body(.39,.73,L,W,paint.lower,paint.lower)
  body(.76,1.08,L,W,paint.stripe,paint.stripe)
  body(H*.72,H*.87,L*.98,W*.96,paint.upper,paint.roof,0)
  shape(vehicleCabProfile(L,W,H,train),paint.upper,paint.roof)
  // Wide continuous dark window band makes a coach recognizable at map zoom.
  if(!train)for(const side of [-1,1])if(sideInView(side)){
   const v=side*W*.996
   sidePanel(-L+.26,L-.26,v,H*.43,H*.845,'#263543')
   if(z>1.5)line3([-L+.3,v,H*.84],[L-.3,v,H*.84],'#738798',.055)
  }
  for(const side of [-1,1]){
   const v=side*W*1.003
   if((p(L,v,1)[0]-p(-L,v,1)[0])*side<0)continue
   if(loco){
    for(const dir of [-1,1]){
     const u=dir*(L-.95)
     face([[u-.58,v,1.64],[u+.58,v,1.64],[u+.58,v,2.95],[u-.58,v,2.95]],'#243b51')
    }
    for(let i=-5;i<=5;i++)line3([i,v,1.62],[i,v,2.65],'#465e75',.37)
    continue
   }
   const n=train?8:6
   for(let j=0;j<n;j++){
    const a=-L+.44+(2*L-.88)*j/n,b=-L+.44+(2*L-.88)*(j+.80)/n
    const door=train?(j===1||j===6):(side===1&&(j===2||j===5))
    if(door){
     face([[a,v,.62],[b,v,.62],[b,v,H*.88],[a,v,H*.88]],paint.door||paint.stripe)
     face([[a+.12,v,H*.5],[b-.12,v,H*.5],[b-.12,v,H*.83],[a+.12,v,H*.83]],'#314454')
     line3([(a+b)/2,v,.65],[(a+b)/2,v,H*.87],dark)
     if(!train&&z>1.8)line3([a+.08,v,.63],[b-.08,v,.63],'#d2bd84',.075)
    }else {
     face([[a,v,H*.45],[b,v,H*.45],[b,v,H*.82],[a,v,H*.82]],M.t>.3?(j%3?'#ffe3a1':'#d7ad70'):'#34485d')
     if(z>1.6){
      // Fine reflected sky band and window sill remain readable when zoomed.
      line3([a+.06,v,H*.78],[b-.06,v,H*.78],M.t>.3?'#fff0b3':'#94adbc',.09)
      line3([a,v,H*.44],[b,v,H*.44],'#202d3a',.10)
     }
    }
   }
  }
  for(const end of [-1,1]){
   if(train&&!(end===1?engine:extra.tail))continue
   const u=end*L
   if((p(u,W,1)[0]-p(u,-W,1)[0])*end>0)continue
   face([[u,-W*.92,.8],[u,W*.92,.8],[u,W*.92,H*.91],[u,-W*.92,H*.91]],paint.nose||paint.base)
   face([[u,-W*.83,H*.48],[u,W*.83,H*.48],[u-end*.12,W*.73,H*.86],[u-end*.12,-W*.73,H*.86]],'#263a4d',dark)
   if(z>2.2){
    // Reflected sky at the top of the windshield, darker glass below.
    face([[u-end*.04,-W*.79,H*.62],[u-end*.04,W*.79,H*.62],[u-end*.10,W*.73,H*.80],[u-end*.10,-W*.73,H*.80]],'#4b6478')
    line3([u-end*.12,-W*.71,H*.85],[u-end*.12,W*.71,H*.85],'#a2b7c5',.055)
    if(!train){
     line3([u,-W*.70,H*.50],[u,W*.70,H*.50],'#171f28',.095)
     line3([u,-W*.36,H*.51],[u,-W*.05,H*.63],'#1f2933',.055)
     line3([u,W*.05,H*.51],[u,W*.36,H*.63],'#1f2933',.055)
    }
   }
   if(!train){
    endPanel(u,W*.86,.50,.70,'#303a43')
    if(z>1.5)endPanel(u,W*.25,.56,.66,'#edeeea')
   }
   if(z>2){line3([u,-W*.76,H*.84],[u,W*.76,H*.84],'#91a7b5',.075);line3([u,-W*.75,.52],[u,W*.75,.52],'#b4bdc3',.085)}
  }
  if(!train&&paint.mark&&z>1.3)for(const side of [-1,1])if(sideInView(side)){
   const v=side*W*1.004
   sidePanel(-L*.61,-L*.43,v,H*.33,H*.40,paint.mark)
   if(z>3)line3([-L*.57,v,H*.367],[-L*.47,v,H*.367],'#e9edf0',.045)
  }
  // Fine roof-side rim and chassis sill provide definition at extra zoom.
  if(z>1.1)for(const side of [-1,1]){
   const v=side*W*1.005
   if((p(L,v,1)[0]-p(-L,v,1)[0])*side<0)continue
   line3([-L*.94,v,H*.86],[L*.94,v,H*.86],hdVehiclePalette(paint.roof).roof,.11)
   line3([-L*.95,v,.43],[L*.95,v,.43],'#28303a',.13)
  }
  if(train){
   block(-2.2,2.2,W*.62,H,H+.16,'#7c8790')
   if(loco||!engine&&!extra.tail&&run?.line==='S2'){line3([-1.5,0,H+.13],[.1,0,H+.83],'#596575',.15);line3([.1,0,H+.83],[1.5,0,H+.13],'#596575',.15);line3([.1,-.68,H+.83],[.1,.68,H+.83],'#596575',.12)}
  }else{
   block(-1.9,1.7,W*.62,H,H+.17,'#b7bfc5')
   if(z>3){
    for(let u=-1.60;u<1.6;u+=.34)line3([u,-W*.45,H+.18],[u,W*.45,H+.18],'#87949a',.055)
    // Rear service grille stays on the visible side of the bus.
    for(const side of [-1,1]){
     const v=side*W*1.005
     if((p(L,v,1)[0]-p(-L,v,1)[0])*side<0)continue
     for(let h=.96;h<1.43;h+=.12)line3([-L+.28,v,h],[-L+1.23,v,h],'#59656d',.045)
    }
   }
  }
 }else if(truck&&!fire){
  const split=semi?3.45:1.45
  block(-L+.12,L-.14,W*.86,.43,.84,'#303a43')
  const special=specialLoad(kind,{block,shape,line3,face,W,L,H,project:p},extra.unload||0)
  if(!special){
   const col=i%3===0?'#b9bdbe':i%3===1?'#e7e5df':'#8c9295',tones=hdVehiclePalette(col),back=-L,front=split-(semi?.58:.31)
   const faces=cargoFaces(p,back,front,W,.92,H)
   for(const f of faces)face(f.points,f.kind==='top'?tones.roof:f.kind==='end'?tones.faces[0]:tones.faces[1],dark)
   for(const side of [-1,1])if(sideInView(side)){
    const v=side*W
    line3([back+.12,v,1.06],[front-.12,v,1.06],'#d7cba7',.10)
    if(z>1.6){
     line3([back+.12,v,H-.18],[front-.12,v,H-.18],tones.roof,.08)
     if(semi)for(let u=back+.82;u<front-.30;u+=1.24)line3([u,v,1.17],[u,v,H-.21],tones.faces[2],.053)
     sidePanel(back+.72,front-.65,side*W*.91,.42,.68,'#6e777c')
    }
   }
   if(z>1.5&&endInView(-1)){
    line3([back,0,1.03],[back,0,H-.14],'#65717c',.085)
    for(const sign of [-1,1]){
     line3([back,sign*W*.64,1.13],[back,sign*W*.64,H-.29],'#838b91',.075)
     line3([back,sign*W*.77,1.16],[back,sign*W*.51,1.16],'#e9c878',.10)
    }
   }
  }
  const cabStart=split,cabEnd=L
  shape([[cabStart,W*.88,.72,H*.78],[cabStart+.26,W*.96,.67,H*.87],[cabEnd-.29,W*.96,.67,H*.87],[cabEnd,W*.89,.64,H*.70]],hue,hue)
  for(const side of [-1,1])if(sideInView(side)){
   const v=side*W*.96
   face([[cabStart+.31,v,H*.49],[cabEnd-.31,v,H*.49],[cabEnd-.31,v,H*.76],[cabStart+.31,v,H*.76]],'#344a60')
   if(z>1.45){
    line3([cabStart+.34,v,H*.73],[cabEnd-.34,v,H*.73],'#869fac',.07)
    line3([cabStart+.31,v,.76],[cabStart+.31,v,H*.49],shades.faces[1],.085)
   }
  }
  if(endInView(1)){
   endPanel(L,W*.83,H*.43,H*.68,'#3e5b72')
   endPanel(L,W*.75,.67,.91,'#424e55')
   endPanel(L,W*.66,.92,1.34,'#222c34')
   if(z>1.45){
    for(const h of [1.01,1.12,1.23])line3([L,-W*.60,h],[L,W*.60,h],'#78858a',.06)
    line3([L,-W*.78,H*.65],[L,W*.78,H*.65],'#8baab6',.07)
   }
  }
  if(z>2)for(const side of [-1,1])if(sideInView(side))line3([L-.4,side*W,H*.58],[L-.4,side*W*1.14,H*.58],dark,.10)
  if(kind==='refuse'&&2.18>=lo&&2.53<=hi){
   const on=refuseBeacon(extra.active,extra.now??Date.now(),i)
   const base=H*.87,top=base+.24
   block(2.18,2.53,.71,base,top,on?'#ffbf35':'#985310')
   if(on){
    block(2.22,2.49,.62,top-.10,top+.035,'#ffe27c')
    if(z>1)haze(c,...p(2.35,0,top),Math.max(2,z*.55),'#ffb32a88')
   }
  }
  if(truckBeacon(kind,i)){
   const u=(cabStart+cabEnd-.29)/2,base=H*.87,top=base+.23
   if(u-.17>=lo&&u+.17<=hi){
    block(u-.17,u+.17,W*.58,base,base+.075,'#424a50')
    const on=beaconLit(!extra.parked,M.config.motion,extra.now??Date.now(),i*137)
    block(u-.13,u+.13,W*.48,base+.075,top,on?'#ffc140':'#9a591d')
    if(on&&M.t>.22&&z>1)haze(c,...p(u,0,top),Math.max(1.7,z*.54),'#ffb32a88')
   }
  }
  if(semi)block(split-.54,split-.10,W*.52,.55,.88,'#353a40')
 }else if(ambulance||fire){
  body(.43,H*.6,L,W,hue,hue)
  block(-L+.08,L*.25,W,.62,H,hue,fire?'#db473a':'#eedc50')
  shape([[L*.26,W*.94,.65,H*.92],[L*.76,W*.94,.65,H*.92],[L,W*.9,.52,H*.65]],hue,hue)
  if(p(L,W,1)[0]<=p(L,-W,1)[0])face([[L,-W*.8,H*.35],[L,W*.8,H*.35],[L,W*.8,H*.60],[L,-W*.8,H*.60]],'#344a60',dark)
  if(fire){
   // Roll-up doors sit below the red lettering strip, not across the whole side.
   for(const side of [-1,1])if(sideInView(side)){
    const v=side*W
    for(const [a,b] of [[-.94,-.65],[-.61,-.23],[-.19,.18]]){
     sidePanel(L*a,L*b,v,H*.31,H*.80,izs.shutter)
     if(z>1.3)for(let h=H*.36;h<H*.79;h+=.19)line3([L*a+.05,v,h],[L*b-.05,v,h],'#78838c',.060)
    }
   }
   for(const side of [-1,1])line3([-L+.23,side*.4,H+.12],[L*.3,side*.4,H+.12],'#c7cbce',.11)
   for(let u=-L+.35;u<L*.28;u+=.42)line3([u,-.4,H+.12],[u,.4,H+.12],'#c7cbce',.09)
  }
 }else if(model==='newbeetle'){
  // New Beetle: rounded modern bumpers, domed cabin and pronounced wheel arches.
  shape([[-L,W*.70,.39,H*.49],[-L*.85,W*.93,.34,H*.57],[-L*.56,W,.32,H*.62],[L*.53,W,.32,H*.61],[L*.85,W*.91,.34,H*.52],[L,W*.69,.39,H*.45]],hue,hue)
  shape([[-L*.79,W*.67,H*.52,H*.59],[-L*.56,W*.77,H*.57,H*.83],[-L*.28,W*.79,H*.58,H*.98],[0,W*.78,H*.57,H],[L*.29,W*.77,H*.54,H*.94],[L*.54,W*.74,H*.51,H*.73],[L*.72,W*.66,H*.49,H*.54]],'#34495d',hue,true)
  const near=p(0,W,0)[1]>p(0,-W,0)[1]?1:-1
  for(const u of [-L*.57,L*.56]){
   const arc=Array.from({length:9},(_,j)=>[u+Math.cos(Math.PI*j/8)*.40,near*W*1.003,.35+Math.sin(Math.PI*j/8)*.39])
   for(let j=1;j<arc.length;j++)line3(arc[j-1],arc[j],shades.roof,.12)
  }
  line3([-.24,near*W*.795,H*.59],[-.24,near*W*.795,H*.96],hue,.12)
  const colors=['#ff5055','#5df49c','#58a9ff','#fff09a'],phase=M.config.motion?Math.floor((extra.now??Date.now())/330):0
  const bulbs=[[-L*.58,near*W*.79,H*.84],[-L*.28,near*W*.80,H*.99],[0,near*W*.79,H+.025],[L*.29,near*W*.78,H*.95],[L*.54,near*W*.75,H*.74],...[-.9,-.45,0,.45,.9].map(v=>[L*v,near*W*.98,H*.49])]
  for(let j=0;j<bulbs.length;j++){
   const [u,v,h]=bulbs[j];if(u<lo||u>hi)continue
   const pt=p(u,v,h),col=colors[j%4],lit=(phase+j)%4!==0,R=clamp(z*.18,.7,2.5)
   if(lit&&M.t>.3&&z>1)haze(c,...pt,R*2.7,col+'88')
   rect(c,pt[0]-R/2,pt[1]-R/2,R,R,lit?col:'#756d45')
  }
 }else{
  const {shell,cabin}=carSections(model)
  const scale=rows=>rows.map(([u,v,a,b])=>[u*L,v*W,a*H,b*H])
  shape(scale(shell),hue,hue)
  if(cabin)shape(scale(cabin),'#34495e',hue,true)
  const van=model==='van',suv=model==='suv'
  for(const side of [-1,1])if(sideInView(side)){
   const v=side*W
   if(van){
    face([[L*.34,v*.998,H*.52],[L*.76,v*.954,H*.52],[L*.60,v*.987,H*.83],[L*.34,v*.998,H*.88]],'#3c566c')
    if(z>1.5){
     line3([-L*.83,v*.995,H*.61],[L*.15,v,H*.61],shades.faces[1],.09)
     line3([-L*.14,v,H*.31],[-L*.14,v,H*.89],shades.faces[1],.075)
     line3([L*.05,v,H*.55],[L*.24,v,H*.55],dark,.07)
    }
   }else if(z>1.15){
    // Visible side only: pillars, lower trim and individual wheel arches.
    const pillar=model==='wagon'?[[-.52,.766],[-.01,.760]]:[[0,.758]]
    for(const [u,w] of pillar)line3([u*L,v*(w+.027),H*.58],[u*L,v*(w+.006),H*.988],dark,.078)
    if(suv){
     sidePanel(-L*.63,L*.64,v*.999,H*.287,H*.37,'#39434a')
     if(z>1.9)for(const u of [-1.35,1.35]){
      let a=[u*L/2.13-.36,v*.996,.34]
      for(let j=1;j<=6;j++){
       const q=Math.PI*(1-j/6),b=[u*L/2.13+Math.cos(q)*.36,v*.996,.34+Math.sin(q)*.37]
       line3(a,b,'#39434a',.13);a=b
      }
     }
    }else line3([-L*.63,v*.998,H*.48],[L*.63,v*.998,H*.47],shades.roof,.07)
   }
  }
  if(endInView(1)){
   endPanel(L,W*.62,H*.365,H*.45,'#2d3842')
   if(z>1.75)endPanel(L,W*.23,H*.38,H*.435,'#c7cdd0')
  }
  // Match the actual sloping surface, also visible from the side.
  if(van)face([[L*.91,-W*.82,H*.571],[L*.91,W*.82,H*.571],[L*.64,W*.89,H*.85],[L*.64,-W*.89,H*.85]],'#476479')
  if(endInView(-1)&&z>1.15){
   endPanel(-L,W*.63,H*(van?.33:.36),H*(van?.40:.432),'#313d48')
   if(van){
    endPanel(-L,W*.22,H*.41,H*.476,'#d7dde0')
    line3([-L,0,H*.48],[-L,0,H*.90],shades.faces[1],.09)
   }
  }
 }

 if(z>2.2&&!train){
  const side=p(0,W,0)[1]>p(0,-W,0)[1]?1:-1
  const u=L*(still||truck?.90:model==='van'?.78:.48)
  line3([u,side*W,H*.63],[u+.04,side*(W+.21),H*.71],dark,.1)
  line3([u-.12,side*(W+.21),H*.71],[u+.11,side*(W+.21),H*.71],dark,truck||still?.24:.15)
  if(!truck&&!still&&!ambulance&&model!=='van'){
   for(const a of [-.8,.26])line3([a,side*W,.71],[a+.19,side*W,.71],'#c4cbd0',.045)
   if(['suv','wagon'].includes(model))for(const d of [-1,1])line3([L*(model==='wagon'?-.70:-.61),d*.55,H+.075],[.35,d*.55,H+.075],dark,.075)
  }
 }
 if(izs){
  const lettering=(a,b,v,h,height,label,color)=>{
   if(z<4||a<lo||b>hi)return
   let A=p(a,v,h),B=p(b,v,h)
   if(A[0]>B[0])[A,B]=[B,A]
   const dx=B[0]-A[0],dy=B[1]-A[1],width=Math.hypot(dx,dy)
   if(dx<8||height*z<2.1)return
   c.save();c.transform(dx/width,dy/width,0,1,A[0],A[1])
   c.fillStyle=color;c.font='bold '+(height*z)+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
   c.fillText(label,width/2,0,width);c.restore()
  }
  for(const side of [-1,1])if(sideInView(side)){
   const v=side*W
   if(police){
    if(extra.municipal){
     sidePanel(-L*.81,L*.67,v,H*.365,H*.51,izs.main)
     for(let j=0;j<9;j++){
      const a=L*(-.81+j*.159),b=a+L*.148
      sidePanel(a,b,v,H*.302,H*.363,j%2?izs.reflective:izs.main)
     }
     lettering(-L*.69,L*.58,v,H*.44,H*.12,izs.name,'#f5f4e8')
    }else{
     // Czech state fleet: large slanted fluorescent blocks on the silver shell,
     // with navy sections fore and aft and lettering on the silver door.
     for(const [a,b,col] of [[-.83,-.55,izs.main],[-.56,-.28,izs.reflective],[.23,.46,izs.reflective],[.46,.68,izs.main]]){
      face([[L*a,v,H*.32],[L*(b-.085),v,H*.32],[L*b,v,H*.525],[L*(a+.085),v,H*.525]],col)
     }
     sidePanel(-L*.31,L*.27,v,H*.327,H*.382,izs.main)
     lettering(-L*.34,L*.29,v,H*.457,H*.136,izs.name,izs.main)
    }
   }else if(ambulance){
    sidePanel(-L*.95,L*.22,v,H*.27,H*.42,izs.main)
    sidePanel(-L*.95,L*.22,v,H*.43,H*.467,izs.reflective)
    lettering(-L*.91,L*.19,v,H*.53,H*.11,izs.name,izs.reflective)
    const u=-L*.50,h=H*.75,r=.23
    for(const [dx,dy] of [[0,r],[.20,r*.5],[.20,-r*.5]])line3([u-dx,v,h-dy],[u+dx,v,h+dy],izs.mark,.105)
    if(z>3)lettering(-L*.30,L*.16,v,H*.69,H*.11,'155',izs.reflective)
   }else{
    sidePanel(-L*.94,L*.18,v,H*.22,H*.276,izs.main)
    sidePanel(L*.28,L*.89,v,H*.357,H*.492,izs.main)
    if(z>1.5)sidePanel(L*.28,L*.89,v,H*.335,H*.356,izs.reflective)
    lettering(-L*.92,L*.17,v,H*.887,H*.122,izs.name,izs.main)
   }
  }
  if(police&&!extra.municipal){
   for(const sign of [-1,1]){
    const v=sign*W
    face([[L*.692,v*.36,H*.534],[L*.692,v*.86,H*.534],[L*.908,v*.76,H*.506],[L*.908,v*.26,H*.506]],izs.reflective)
   }
   if(endInView(-1))endPanel(-L,W*.62,H*.475,H*.522,izs.reflective)
  }else if(ambulance&&endInView(-1)){
   endPanel(-L,W*.62,H*.305,H*.421,izs.main)
   endPanel(-L,W*.62,H*.421,H*.455,izs.reflective)
  }else if(fire&&endInView(1)){
   endPanel(L,W*.86,.53,.76,izs.main)
   endPanel(L,W*.62,.98,1.22,'#303a43')
  }
  // Police wagon: flat cabin roof ends at +.18L, not +.45L.
  // Ambulance and fire cab: flat roof between +.26L and +.76L at .92H.
  // Keep the entire lightbar inside the actual roof polygon, including at turns.
  const u=police?-L*.19:L*.49,du=police?.14:.18,w=W*.63
  const base=police?H:H*.92,top=base+.14
  if(u-du>=lo&&u+du<=hi){
   const flashTime=extra.now??Date.now()
   const prism=(v0,v1,h0,h1,col)=>{
    const ring=[[u+du,v0],[u+du,v1],[u-du,v1],[u-du,v0]]
    const tones=hdVehiclePalette(col)
    for(let j=0;j<4;j++){
     const A=ring[j],B=ring[(j+1)%4]
     if(p(...B,h0)[0]>p(...A,h0)[0])continue
     face([[...A,h0],[...B,h0],[...B,h1],[...A,h1]],tones.faces[j])
    }
    face(ring.map(q=>[...q,h1]),tones.roof)
   }
   prism(-w,w,base,base+.035,'#26313e')
   for(const k of [-1,1]){
    const v0=k<0?-w:.045,v1=k<0?-.045:w
    const red=k===1&&!ambulance&&!extra.municipal
    const on=beaconLit(extra.active&&!extra.parked,M.config.motion,flashTime,k===1?460:0)
    const color=red?(on?'#ff5362':'#853c4d'):(on?'#68b8ff':'#315c99')
    prism(v0,v1,base+.035,top,color)
    if(on&&M.t>.3&&z>1.3){
     const pt=p(u,(v0+v1)/2,top),R=clamp(z*.13,.5,2)
     haze(c,...pt,R*2.2,(red?'#ff5362':'#68b8ff')+'55')
    }
   }
   prism(-.045,.045,base+.035,top-.025,'#b7c1c9')
  }
 }
 if(run&&lo<=0&&hi>=0){
  let a=p(-L,0,H*.52),b=p(L,0,H*.52)
  M.vehicleHits.push({a,b,run})
  // The destination display belongs to the vehicle side, below the roof.
  // Hide unreadable text at small scales and during non-passenger runs.
  if(!run.empty&&z>=6.5&&(engine||still)){
   const side=p(0,W,H*.8)[1]>p(0,-W,H*.8)[1]?1:-1
   const middle=L*.51
   let A=p(middle-1.42,side*W*.94,H-.22),B=p(middle+1.42,side*W*.94,H-.22)
   if(A[0]>B[0])[A,B]=[B,A]
   const width=B[0]-A[0],h=z*.87
   if(width>=run.line.length*3.4&&lo<middle-1.4&&hi>middle+1.4){
    c.save();c.transform(1,(B[1]-A[1])/width,0,1,A[0],A[1])
    c.fillStyle='#192431';c.fillRect(0,0,width,h)
    c.font='bold '+h*.88+'px monospace';c.textAlign='center'
    c.fillStyle='#ffcb59';c.fillText(run.line,width/2,h*.81,width*.9);c.restore()
   }
  }
 }
 if(z>.40&&!extra.parked){
  const indicator=train?0:vehicleIndicator(l,at,extra.now??Date.now(),extra.speed??10,extra.maneuverSignal)
  for(let v of [-1,1])for(let u of [-1,1]){
   if(u*L<lo||u*L>hi||u===1&&!ends.front||u===-1&&!ends.rear)continue
   const edge=p(u*L,W,0)[0]-p(u*L,-W,0)[0]
   if(!vehicleEndVisible(u,edge))continue
   const h=semi||truck||still?.82:train?H*.385:ambulance?1.02:H*.385
   const [X,Y]=p(u*L,W*v*.70,h)
   const R=clamp(z*.27,.75,3.75)
   // No screen-space halo over the body. The forward ground beam remains.
   rect(c,X-R/2,Y-R/2,R*(train||u===1?1.45:1.04),R*(train?1.18:u===1?1.04:1.32),u===1?'#fff9dc':'#ff403c')
   if(indicator===v){const [I,J]=p(u*L,W*v*.94,h);rect(c,I-R*.48,J-R*.48,R*1.08,R*.98,'#ffb52e')}
  }
  if(train&&ends.front&&hi>=L&&vehicleEndVisible(1,p(L,W,0)[0]-p(L,-W,0)[0])){const [x,y]=p(L,0,H*.83),R=clamp(z*.23,.8,3);rect(c,x-R/2,y-R/2,R,R,'#fff9dc')}
 }
 if(masked)c.restore()
 }
 c.restore()
}
function routes(data){
 let walk=[]
 for(let l of data.lines){
  if(l.len>1&&['footway','pedestrian','cycleway','steps','path'].includes(l.k))walk.push(l)
 }
 return {walk}
}
export function animate(M){
 const {c,data,config}=M
 const flags=animatedTownHallFlags(M,data.buildings.find(b=>b.id===113989407))
 const giftWeather=createGiftWeather(M)
 const r=random(1111)
 let flakes=Array.from({length:360},()=>[r(),r(),r(),r()*200]),particles=[],finale=0,flurry=0
 let foot=[],labels=[],ref=null,elapsed=0,drawn=false
 const roads=routes(data),flock=ducks(M),parked=parkedVehicles(data),winter=winterLife(M,byId.letiste)
 if(M.osmStreetInfo)M.osmStreetInfo.placedSpaces=parked.filter(p=>p.mappedSpace).length
 let actual=activityTime(),activity=actual,parkingStamp='',visibleParking=[]
 const dailyWalkRates=new Map(),dailyWalkRolls=new Map(),labelWidths=new Map()
 const districtLabels=[...M.index.villages,...(M.index.outside||[])].map(([n,x,y])=>[n,x/10,y/10,true])
 const labelWidth=(name,font)=>{const k=font+'|'+name;if(!labelWidths.has(k)){c.font=font;labelWidths.set(k,c.measureText(name).width*.5+7)}return labelWidths.get(k)}
 let traffic
 // The animated transport dataset is independent of the static opening view.
 M.afterFirstPaint.then(()=>setTimeout(()=>{
  read('traffic.json',()=>{}).then(d=>{traffic=movement(M,d,vehicle);M.update()}).catch(()=>{M.noData=true})
 },500))
 M.vehicleAt=(x,y)=>{
  let min=Math.max(15,M.z*2),hit
  for(const {a,b,run}of M.vehicleHits||[]){
   const dx=b[0]-a[0],dy=b[1]-a[1]
   const u=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
   const dist=Math.hypot(a[0]+dx*u-x,a[1]+dy*u-y)
   if(dist<min){min=dist;hit=run}
  }
  return hit
 }
 const clearance=pedestrianClearance(data),graphs=new Map(),agents=new Map()
 let familyRoutes=null,familyClock=.01,family=[],eveRoutes=null,eveGroups=[]
 let sweeperPaths=null,sweeperClock=9,sweeper=null
 // The illustrative school patrol route search is expensive. Let the first city
 // image paint before running the unchanged route search in small idle slices.
 let policeFleet={fleet:[],duty:null,reserved:new Set()},beetle=null
 M.afterFirstPaint.then(()=>setTimeout(()=>runSlices(policeFleetLayoutSteps(data,parked,clearance),layout=>{
  policeFleet=layout;beetle=beetleLayout(data,parked,layout.reserved);M.update()
 }),500))
 const refuseFleet=refuseFleetLayout(data)
 let walkBounds=[0,0,0,0]
 const festiveWalks=[
  [[-49,1],[-38,3],[-25,3],[-17,4]], [[-29,-13],[-20,-12],[-4,-9],[16,-6]], [[-23,-9],[-23,13]],
  [[-6,-6],[-5,4],[22,9],[31,8]], [[-54,-1],[-50,-3],[-40,-2],[-39,4]], [[-9,15],[-23,12],[-40,9],[-61,6]],
  [[-27,-4],[-20,-1],[-20,6]], [[5,4],[16,5],[27,7]]
 ].map((pts,i)=>({id:-70000-i,k:'pedestrian',w:3,b:bounds(pts),...distancePath(pts)}))
 const network=[...roads.walk,...festiveWalks]
 const civicHome=civicLayout(clearance,network),civicRoute=civicStroll(civicHome,clearance)
 let civicClock=0,civic=civicFrame(civicHome,civicRoute,0),civicTalk=null,civicCooldown=12
 const civicOnDuty=()=>!activity.weekend&&!activity.holiday&&activity.hour>=10&&activity.hour<15
 const walkSafe=(p,r)=>clearance.safe(p,r)&&(!civicOnDuty()||civicWalkClear(p,r,civic))
 const destinations=Object.values(byId).filter(p=>!['prehrada','soutok','letiste','komin','bytex','dotknout-se-vody','most-namesti','lavka-svitava'].includes(p.id))
 const schools=destinations.filter(schoolPlace)
 const schoolNear=p=>{
  let best=null,dist=125
  for(const school of schools){
   const d=Math.hypot(p[0]-school.x,p[1]-school.y)
   if(d<dist){best=schoolPlace(school);dist=d}
  }
  return best
 }
 const pedestrianSlots=new WeakMap()
 const pathSlots=l=>{
  if(!pedestrianSlots.has(l)){
   const n=Math.min(12,Math.ceil(l.len/65)),slots=[]
   for(let i=0;i<n;i++){const f=(i+.5)/n;slots.push({f,kind:schoolNear(along(l,l.len*f)),extra:false})}
   // Extra school slots only on mapped pedestrian routes near the buildings.
   for(let i=0;i<Math.min(24,Math.ceil(l.len/12));i++){
    const f=(i+.5)/Math.min(24,Math.ceil(l.len/12)),kind=schoolNear(along(l,l.len*f))
    if(kind)slots.push({f,kind,extra:true})
   }
   pedestrianSlots.set(l,slots)
  }
  return pedestrianSlots.get(l)
 }
 let pendingGraph=false
 const graphAt=(p,r,accessible)=>{
  const size=350,margin=250,x=Math.floor(p[0]/size),y=Math.floor(p[1]/size),key=[x,y,r,accessible].join(':')
  if(graphs.has(key))return graphs.get(key)
  if(!pendingGraph){
   pendingGraph=true
   const area=[x*size-margin,y*size-margin,(x+1)*size+margin,(y+1)*size+margin]
   const people=civicOnDuty()?civic:null
   const safe=(p,r)=>clearance.safe(p,r)&&(!people||civicWalkClear(p,r,people))
   function* build(){
    const graph=yield* walkingGraphSteps(network,area,r,safe,accessible,destinations,buildingEntrances(data.buildings,area,r))
    let i=0
    // Keep crossing links, but never schedule a dwell in a traffic lane.
    for(const id of graph.targets){
     if((++i&31)===0)yield
     if(clearance.inRoad(graph.nodes[id].p))graph.targets.delete(id)
    }
    graph.doorNodes=graph.doorNodes.filter(id=>graph.targets.has(id))
    return graph
   }
   runSlices(build(),graph=>{
    graphs.set(key,graph)
    if(graphs.size>18)graphs.delete(graphs.keys().next().value)
    pendingGraph=false;M.update()
   })
  }
 }

 function update(){
  const {spec}=M.view
  const b=viewBounds(M.cam,spec.u,spec.v,spec.w/spec.s,spec.h/spec.s,30)

  walkBounds=[b[0]-80,b[1]-80,b[2]+80,b[3]+80]
  foot=roads.walk.filter(l=>l.len>18&&intersects(b,l.b))
  visibleParking=parked.filter(p=>p.x>=b[0]&&p.x<=b[2]&&p.y>=b[1]&&p.y<=b[3])
  labels=[]
  const ls=data.lines.filter(l=>l.name&&intersects(b,l.b)&&['primary','secondary','tertiary','residential','unclassified','living_street','river','pedestrian','service','footway'].includes(l.k)).sort((a,b)=>b.w-a.w||b.len-a.len)
  const labelCenter=M.world()
  for(const l of ls){
   if(l.len*M.z<36)continue
   const center=labelCenter
   let best=Infinity,at=0
   for(let j=1;j<l.pts.length;j++){
    const [x,y]=l.pts[j-1],dx=l.pts[j][0]-x,dy=l.pts[j][1]-y
    let u=clamp(((center[0]-x)*dx+(center[1]-y)*dy)/(dx*dx+dy*dy||1),0,1)
    let d=Math.hypot(center[0]-x-dx*u,center[1]-y-dy*u)
    if(d<best){best=d;at=l.d[j-1]+u*(l.d[j]-l.d[j-1])}
   }
   const [x,y]=along(l,clamp(at,l.len*.12,l.len*.88))
   if(Math.abs(M.screen(x,y)[0]-M.w/2)<M.w*.68&&Math.abs(M.screen(x,y)[1]-M.h/2)<M.h*.68){
    labels.push([l.name,x,y])
   }
  }
  ref=spec
 }
 function move(time,dt){
  const s=M.z,parkedDraws=[],december=eventAt(Math.floor(Date.now()/60000))
  const stamp=Math.floor(Date.now()/60000)+':'+config.time
  if(stamp!==parkingStamp){
   parkingStamp=stamp;actual=activityTime();activity=activityTime(Math.floor(Date.now()/60000),config.time);dailyWalkRates.clear();dailyWalkRolls.clear()
  }
  const atHome=christmasEveAtHome(actual)
  if(!atHome)yardLife(M,time,actual,parkedDraws,vehicle,person)
  M.riverFeeding=null
  if(!atHome&&s>=1.38){
   for(let id=0;id<2;id++){
    const v=riverVisit(time,activity.hour,config.motion,id)
    if(!v||!inside(v.p,walkBounds))continue
    if(!M.riverFeeding||v.attract>M.riverFeeding.attract)M.riverFeeding=v
    const lift=visitLift(M.height,v),[x,y]=M.screen(...v.p,lift),target=v.staying?v.water:[v.p[0]+(v.t>54?1:-1),v.p[1]],B=M.screen(...target),L=Math.hypot(B[0]-x,B[1]-y)||1
    const profile={...pedestrianProfile(1412+id,false,true),seated:v.seated,feeding:v.throwing,throwPhase:v.phase}
    parkedDraws.push({p:v.p,r:.48,draw:()=>{person(M,v.p,x,y,1412+id,time,v.staying||!config.motion,[(B[0]-x)/L,(B[1]-y)/L],profile);feedParticles(M,v,time)}})
   }
  }
  const allowed=(key,kind,extra,profile)=>{
   if(atHome)return false
   if(!dailyWalkRates.has(kind))dailyWalkRates.set(kind,pedestrianActivity(isChristmasEve(actual)?actual:activity,kind))
   const p=dailyWalkRates.get(kind)
   if(profile?.type==='child'&&(activity.hour<6||activity.hour>=21))return false
   if(!dailyWalkRolls.has(key))dailyWalkRolls.set(key,stableRoll(key,'daily-pedestrian'))
   return dailyWalkRolls.get(key)<(extra?p.rush:p.rate)
  }
  const policeNow=Date.now(),police=policeFleetFrame(policeFleet,policeNow),movingPolice=[]
  if(s>.65){
   for(const v of refuseFleetFrame(refuseFleet)){
    const extra={kind:'refuse',active:v.active,parked:!v.moving,now:Date.now()}
    if(v.moving&&traffic){movingPolice.push({...v,extra});continue}
    const p=along(v.path,v.at).slice(0,2)
    if(inside(p,walkBounds))parkedDraws.push({p,r:4.3,draw:()=>vehicle(M,v.path,v.at,1,v.id,false,false,false,null,true,extra)})
   }
   const festive=beetleFrame(beetle)
   const occupied=visibleParking.filter(p=>p!==beetle?.bay&&p!==festive?.dest&&!police.reserved.has(p)&&parkingOccupancy(p,activity.hour,activity.weekend||activity.holiday,december,actual))
   if(festive){
    const extra={kind:'newbeetle',parked:!festive.moving,now:Date.now()}
    if(festive.moving&&traffic)movingPolice.push({...festive,extra})
    else {
     const p=along(festive.path,festive.at).slice(0,2)
     if(inside(p,walkBounds))parkedDraws.push({p,r:2.4,draw:()=>vehicle(M,festive.path,festive.at,1,1,false,false,false,null,false,extra)})
    }
   }
   for(const p of occupied){
    parkedDraws.push({p:[p.x,p.y],r:p.heavy?8.2:p.depot?5.3:2.4,draw:()=>vehicle(M,p.path,p.at??5,1,p.color,false,false,!!p.depot,null,!!p.heavy,{parked:true,kind:p.heavy?'semi':undefined,active:false})})
   }
   for(const v of police.vehicles){
    const extra={kind:'police',municipal:v.kind==='municipal',active:v.beacon,parked:!v.moving,now:policeNow}
    if(v.moving){movingPolice.push({...v,extra});if(traffic)continue}
    const p=v.moving?along(v.path,v.at).slice(0,2):[v.bay.x,v.bay.y]
    if(inside(p,walkBounds))parkedDraws.push({p,r:2.4,draw:()=>vehicle(M,v.path,v.at,1,1,false,false,false,null,false,extra)})
   }
  }
  if(!atHome&&s>=1.38)for(const [i,o] of police.officers.entries()){
   if(!inside(o.p,walkBounds))continue
   const [u,v]=M.screen(...o.p),[a,b]=M.screen(o.p[0]+o.heading[0],o.p[1]+o.heading[1])
   const length=Math.hypot(a-u,b-v)||1
   const profile={...pedestrianProfile(820+i,false,true),type:'adult',police:true,coat:'#26364b',trousers:'#233149',height:1.04,hat:2,bag:false}
   parkedDraws.push({p:o.p,r:o.r,draw:()=>person(M,o.p,u,v,820+i,time,!o.walking,[(a-u)/length,(b-v)/length],profile)})
  }
  // Fictional group stroll, pausing for passing pedestrians and vehicles.
  if(!atHome&&civicOnDuty()&&s>=1.38&&civicHome.some(o=>inside(o.p,walkBounds))){
   const delta=config.motion?Math.min(.1,Math.max(0,dt)):0
   const eligible=a=>a?.active&&!a.finished&&!walkerIndoors(a)&&a.profile.type==='adult'&&a.dwell<=0&&allowed(a.key,a.schoolKind,a.extra,a.profile)&&inside(a.p,walkBounds)&&!clearance.inRoad(a.p)
   if(civicTalk){
    civicTalk.left-=delta
    if(civicTalk.left<=0||!eligible(civicTalk.agent)||!roomFor(civicTalk.agent.p,civicTalk.agent.r,parkedDraws)){
     civicTalk=null;civicCooldown=16+Math.random()*18
    }
   }else if(delta>0){
    civicCooldown-=delta
    if(civicCooldown<=0){
     const candidates=[...agents.values()].filter(a=>eligible(a)&&civic.some(o=>Math.hypot(o.p[0]-a.p[0],o.p[1]-a.p[1])<3.2)&&roomFor(a.p,a.r,civic)&&roomFor(a.p,a.r,parkedDraws))
     if(candidates.length)civicTalk={agent:candidates[Math.floor(Math.random()*candidates.length)],left:5+Math.random()*5}
     else civicCooldown=2
    }
   }
   const nearby=[...family,...parkedDraws.map(v=>({p:v.p,r:v.r||.5})),...[...agents.values()].filter(a=>a?.active&&!a.finished&&!walkerIndoors(a)).map(a=>({p:a.p,r:a.r}))]
   const nextClock=civicClock+(config.motion?Math.min(.1,Math.max(0,dt)):0),next=civicFrame(civicHome,civicRoute,nextClock)
   const clear=next.every(o=>roomFor(o.p,o.r,nearby))
   if(clear&&!civicTalk){civicClock=nextClock;civic=next}
   for(const [i,o] of civic.entries()){
    if(!inside(o.p,walkBounds))continue
    const target=civicTalk?.agent.p||[o.p[0]+o.heading[0],o.p[1]+o.heading[1]]
    const [u,v]=M.screen(...o.p),[a,b]=M.screen(...target),length=Math.hypot(a-u,b-v)||1
    parkedDraws.push({p:o.p,r:o.r,draw:()=>person(M,o.p,u,v,910+i,time,!!civicTalk||!clear||!config.motion||!o.walking,[(a-u)/length,(b-v)/length],{...o.profile,talking:!!civicTalk&&config.motion&&(i===Math.floor(time/2)%3),crossed:!civicTalk&&!o.walking&&o.profile.crossed})})
   }
  }
  else if(civicTalk){civicTalk=null;civicCooldown=12}
  const own=M.ownLocation
  if(own&&s>=1.38&&inside(own.xy,walkBounds)){
   const p=own.xy,dx=Math.sin(own.heading),dy=-Math.cos(own.heading)
   const draw=()=>{
    if(own.mode==='vehicle'){
     const route=distancePath([[p[0]-dx*10,p[1]-dy*10],[p[0]+dx*10,p[1]+dy*10]])
     vehicle(M,route,10,1,1,false,false,false,null,false,{own:true,speed:own.speed||0})
     return
    }
    const [u,v]=M.screen(...p),[a,b]=M.screen(p[0]+dx,p[1]+dy),len=Math.hypot(a-u,b-v)||1
    const heading=[(a-u)/len,(b-v)/len],profile={...pedestrianProfile(137,false,!own.moving),coat:'#278fe4',bag:false}
    if(own.mode==='bike'){
     const c=M.c,z=M.z,point=(d,h)=>M.screen(p[0]+dx*d,p[1]+dy*d,h)
     c.save();M.clipStatic?.(M.depthY(...p),u-2*z,v-3*z,u+2*z,v+z)
     const [a,b]=point(-.8,.34),[x,y]=point(.8,.34)
     for(const [x,y] of [[a,b],[x,y]]){c.beginPath();c.ellipse(x,y,Math.max(.7,z*.30),Math.max(.6,z*.27),0,0,Math.PI*2);c.strokeStyle='#243043';c.lineWidth=Math.max(.7,z*.12);c.stroke()}
     const frame=[point(-.8,.34),point(0,.92),point(.8,.34),point(-.15,.34)]
     c.beginPath();frame.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.strokeStyle='#278fe4';c.lineWidth=Math.max(.8,z*.13);c.stroke();c.restore()
     person(M,p,u,v-z*.6,137,time,true,heading,{...profile,seated:true});return
    }
    person(M,p,u,v,137,time,!own.moving,heading,profile)
   }
   parkedDraws.push({p,r:own.mode==='vehicle'?2.4:.6,draw})
  }
  if(!atHome)parkedDraws.push(...winter(time,isChristmasEve(actual)?actual:activity))
  if(december&&s>=1.38&&intersects(walkBounds,[-52,-16,32,20])){
   for(const {p,w,d,kind} of december.props){
    for(const offset of [-.30,0,.30])parkedDraws.push({p:[p[0]+w*offset,p[1]],r:d*.52,draw:()=>{}})
    if(config.motion&&['food','soup','drink'].includes(kind))parkedDraws.push({p,r:0,draw:()=>{
     for(let j=0;j<3;j++){
      const n=(time*.57+j/3)%1,[u,v]=M.screen(p[0]-1.05+.19*Math.sin(n*4+j),p[1],.95+1.2*n)
      c.save();c.globalAlpha=.16*(1-n);haze(c,u,v,Math.max(1,s*(.18+n*.15)),'#fff0dd');c.restore()
     }
    }})
   }
   const occupied=parkedDraws.map(o=>({p:o.p,r:o.r??.7}))
   let present=0
   for(const [i,p] of (atHome?[]:decemberVisitors(december,clearance)).entries()){
    if(present>=(december.crowdLimit??Infinity))break
    if(!inside(p,walkBounds)||!clearance.safe(p,.42)||clearance.inRoad(p)||!roomFor(p,.42,occupied))continue
    const [u,v]=M.screen(...p),profile=pedestrianProfile(950+i,december.key==='stedrodenni-polevka',december.key!=='stedrodenni-polevka')
    if(december.key==='stedrodenni-polevka'){profile.winterCoat=true;profile.soupBowl=i%3===0;if(i%4!==0)profile.coat=['#373f45','#555c66','#596e69','#3d4c61','#774d45','#565456'][i%6]}
    const r=profile.type==='stroller'?.60:.47
    if(!roomFor(p,r,occupied))continue
    const target=december.props.filter(o=>o.kind==='soup'||o.kind==='music'||o.kind==='lantern').sort((a,b)=>Math.hypot(p[0]-a.p[0],p[1]-a.p[1])-Math.hypot(p[0]-b.p[0],p[1]-b.p[1]))[0]
    const [U,V]=target?M.screen(...target.p):[u+(i%3?-1:1),v],L=Math.hypot(U-u,V-v)||1
    const heading=[(U-u)/L,(V-v)/L]
    parkedDraws.push({p,r,draw:()=>person(M,p,u,v,950+i,time,true,heading,profile)})
    occupied.push({p,r});present++
   }
   M.animationStats={...M.animationStats,decemberVisitors:present}
  }
  M.animationStats={...M.animationStats,decemberScene:december?.key??null}
  const previous=s>=1.38?[...agents.values()].filter(a=>a?.active&&!a.finished&&allowed(a.key,a.schoolKind,a.extra,a.profile)&&inside(a.p,walkBounds)&&!walkerIndoors(a)&&!centerUnderpassInterior(a.p)):[]
  if(!atHome&&s>=1.38&&sweeperDaylight(activity.hour)){
   sweeperPaths??=sweeperRoutes(clearance)
   const nextTime=config.motion?sweeperClock+dt:9
   const next=sweeperFrame(sweeperPaths,nextTime)
   const room=[...previous,...parkedDraws].map(o=>({p:o.p,r:o.r||1.15}))
   if(!next||roomFor(next.p,next.r,room)){sweeperClock=nextTime;sweeper=next}
   if(sweeper?.opacity&&inside(sweeper.p,walkBounds)&&roomFor(sweeper.p,sweeper.r,room)){
    const o=sweeper,[u,v]=M.screen(...o.p),[x,y]=M.screen(o.p[0]+o.heading[0],o.p[1]+o.heading[1])
    const L=Math.hypot(x-u,y-v)||1
    parkedDraws.push({...o,draw:()=>{
     c.save();c.globalAlpha*=o.opacity
     person(M,o.p,u,v,1782,time,!config.motion||!o.walking,[(x-u)/L,(y-v)/L],{...sweeperProfile,sweeping:config.motion&&o.sweeping})
     c.restore()
    }})
   }
  }else sweeper=null
  M.animationStats={...M.animationStats,streetSweeper:!!sweeper&&inside(sweeper.p,walkBounds)}
  if(s>=1.38&&christmasEveFamilyTime(actual)&&intersects(walkBounds,[-550,-620,650,700])){
   eveRoutes??=christmasFamilyRoutes(data,clearance).slice(0,1)
   if(eveGroups.length!==eveRoutes.length)eveGroups=eveRoutes.map((route,i)=>({route,b:bounds(route.path.pts),t:3+i%3*3,cast:[]}))
   family=[]
   const others=[...parkedDraws.map(o=>({p:o.p,r:o.r||1.15})),...previous]
   for(const [i,g] of eveGroups.entries()){
    if(!intersects(walkBounds,g.b))continue
    const nextTime=g.t+(config.motion?dt:0)
    const cast=christmasFamilyFrame(g.route,config.motion?nextTime:5+i%3*2,i)
    if(cast.every(o=>roomFor(o.p,o.r,others))){g.t=nextTime;g.cast=cast}
    if(g.cast.some(o=>!roomFor(o.p,o.r,others)))continue
    family.push(...g.cast);others.push(...g.cast)
   }
  }else if(!atHome&&s>=1.38&&!christmasEveFamilyTime(actual)&&familyDaylight(isChristmasEve(actual)?actual.hour:activity.hour)&&intersects(walkBounds,[-56,-19,42,18])){
   // Compute the checked paths once, only when this public area is in view.
   familyRoutes??=squareFamilyRoutes(data.square,clearance)
   const nextTime=familyClock+(config.motion?dt:0)
   const next=familyFrame(familyRoutes,config.motion?nextTime:6)
   const free=[...parkedDraws.map(o=>({p:o.p,r:o.r||1.15})),...previous]
   if(next.every(o=>roomFor(o.p,o.r,free))){
    familyClock=nextTime;family=next
   }
  }else family=[]
  for(const [i,o] of family.entries()){
    if(!inside(o.p,walkBounds)||o.opacity<=0)continue
    const [u,v]=M.screen(...o.p),[x,y]=M.screen(o.p[0]+o.heading[0],o.p[1]+o.heading[1])
    const L=Math.hypot(x-u,y-v)||1
    parkedDraws.push({...o,draw:()=>{
     c.save();c.globalAlpha*=o.opacity
     person(M,o.p,u,v,1730+i,time,!o.walking||!config.motion,[(x-u)/L,(y-v)/L],o.profile)
     c.restore()
    }})
   }
  M.animationStats={...M.animationStats,squareFamily:family.filter(o=>inside(o.p,walkBounds)).length}
  if(atHome){agents.clear();eveGroups=[];family=[];M.animationStats={...M.animationStats,walkers:0,squareFamily:0}}
  if(traffic)traffic(parkedDraws,previous,!atHome&&s>=1.38?walk:null,movingPolice)
  else {
   const draws=parkedDraws.slice()
   if(!atHome&&s>=1.38)walk((p,draw)=>draws.push({p,draw}),()=>true,()=>true)
   for(const item of draws.map(o=>({...o,depth:-M.cam.S*o.p[0]+M.cam.C*o.p[1]})).sort((a,b)=>a.depth-b.depth))item.draw()
  }
  function walk(queue,free,clearTrack,clearEmergency=()=>true){
  const wanted=new Set(),occupied=parkedDraws.map(o=>({p:o.p,r:o.r||1.15}))
  if(krajIsOpen(actual.hour)&&inside([-171,-24],walkBounds)){
   const mascot=krajStep(config.motion?time:0),[u,v]=M.screen(...mascot.p)
   if(free(mascot.p,mascot.r)&&roomFor(mascot.p,mascot.r,occupied)&&clearance.safe(mascot.p,mascot.r)){
    occupied.push(mascot)
    queue(mascot.p,()=>{c.save();M.clipStatic?.(M.depthY(...mascot.p),u-4*s,v-5*s,u+4*s,v+2*s);drawKrajanek(M,mascot);c.restore()})
   }
  }
  // At most one new trip per displayed frame: graph construction and route
  // search must not monopolize the animation during the school rush.
  let budget=1
  const get=(key,l,i,speed,fraction,kind=null,extra=false)=>{
   let a=agents.get(key)
   if(!allowed(key,kind,extra,a?.profile))return
   if(a){
    if(!a.finished&&inside(a.p,walkBounds)){wanted.add(a);a.seen=time}
    return
   }
   if(agents.has(key)||budget<=0)return
   const anchor=along(l,l.len*fraction).slice(0,2)
   if(!inside(anchor,walkBounds))return
   budget--
   let profile=pedestrianProfile(i,l.k!=='steps')
   const rush=schoolRush(activity,kind)
   if(kind&&rush>0&&stableRoll(key,'school-child')<pedestrianActivity(activity,kind).childChance)
    profile={...profile,type:'child',height:kind==='preschool'?.58:.76,speed:.88,bag:kind!=='preschool'}
   if(profile.type==='child'&&(activity.hour<6||activity.hour>=21))return
   const r=walkerRadius(profile),graph=graphAt(anchor,r,profile.type==='stroller'||profile.type==='cane')
   if(!graph)return // Existing actors continue while this route grid is prepared.
   const ids=graph.sources.get(l)||[]
   let node=-1,dd=Infinity
   for(const id of ids){const n=graph.nodes[id],d=Math.hypot(n.p[0]-anchor[0],n.p[1]-anchor[1]);if(n.edges.size&&d<dd&&!clearance.inRoad(n.p)){dd=d;node=id}}
   if(node<0){agents.set(key,null);return}
   const roll=random(i*13421+991)
   if(roll()<.55){let best=35;for(const id of graph.doorNodes){const p=graph.nodes[id].p,d=Math.hypot(p[0]-anchor[0],p[1]-anchor[1]);if(d<best){best=d;node=id}}}
   a={key,i,profile,r,speed:speed*profile.speed,graph,node,p:graph.nodes[node].p.slice(),heading:[1,0],roll,recent:[],wait:0,dwell:0,minDistance:l.id<=-70000&&l.id>-70100?12:24,seen:time,schoolKind:kind,extra}
   if(kind&&rush>.2){
    const arriving=kind==='arts'?activity.hour<16:activity.hour<9
    a.goalBias=n=>schoolNodeKind(n)===kind?(arriving?12:-12):!arriving&&n.entrance?4:0
   }
   if(!planTrip(a)){agents.set(key,null);return}
   agents.set(key,a);wanted.add(a)
  }
  for(const [j,l] of festiveWalks.entries())if(intersects(walkBounds,l.b))for(let i=0;i<2;i++)get('square'+j+':'+i,l,67+j*11+i*7,.75+(i+j)%3*.16,(i+.5)/2)
  for(const l of foot){for(const [i,slot] of pathSlots(l).entries())get('path'+l.id+':'+l.pts[0].join(',')+':'+i,l,l.id+i*5,1.02+i%4*.11,slot.f,slot.kind,slot.extra)}
  // An agent can continue along other streets after leaving its spawn path.
  for(const [key,a] of agents){
   if(!a)continue
   if(!allowed(key,a.schoolKind,a.extra,a.profile)){a.active=false;continue}
   if(a.schoolKind){
    const rush=schoolRush(activity,a.schoolKind),arriving=a.schoolKind==='arts'?activity.hour<16:activity.hour<9
    a.goalBias=rush>.2?n=>schoolNodeKind(n)===a.schoolKind?(arriving?12:-12):!arriving&&n.entrance?4:0:undefined
   }
   if(!a.finished&&inside(a.p,walkBounds)){wanted.add(a);a.seen=time}
   else if(time-a.seen>150)agents.delete(key)
  }
  if(agents.size>700)for(const [key,a] of agents){if(!a||!wanted.has(a)){agents.delete(key);if(agents.size<=500)break}}
  const active=[],index=walkerIndex()
  for(const o of occupied)index.put(o)
  for(const a of wanted){
   // Time indoors passes even if the outdoor doorway is occupied.
   if(walkerIndoors(a)){
    a.active=false
    if(config.motion&&dt>0)advanceTrip(a,dt,[],()=>true)
   }
   a.crossing=clearance.inRoad(a.p)||clearance.inRail(a.p)
   a.crossingAge=a.crossing?(a.crossingAge||0)+Math.min(.18,dt):0
  }
  for(const a of [...wanted].sort((a,b)=>Number(b.crossing)-Number(a.crossing)||Number(!!b.active)-Number(!!a.active))){
   if(a.finished||walkerIndoors(a))continue
   if((centerUnderpassInterior(a.p)||free(a.p,a.r))&&roomFor(a.p,a.r,index.nearby(a.p,a.r+.12))){active.push(a);a.active=true;index.put(a)}
   else a.active=false
  }
  if(config.motion&&dt>0)for(const a of active){
   // Preserve the exact collision checks and opposing-walker lookahead.
   const exiting=a.crossing,leavingRail=clearance.inRail(a.p)
   if(civicTalk?.agent===a&&!exiting){index.put(a);continue}
   if(civicTalk?.agent===a){civicTalk=null;civicCooldown=12}
   advanceTrip(a,dt,index.nearby(a.p,Math.max(3.7,a.r+1),a),
    (p,r)=>(centerUnderpassInterior(p)||free(p,r))&&(leavingRail||clearTrack(p,r))&&(exiting||!clearance.inRoad(p)||clearEmergency(p,r))&&walkSafe(p,r),clearance.safe,p=>clearance.inRoad(p)||clearance.inRail(p))
   if(walkerIndoors(a)){index.remove(a);a.active=false}
   else index.put(a)
  }
  M.animationStats={...M.animationStats,walkers:active.length,walkerGraphs:graphs.size}
  for(const a of active){
   if(portalAt(...a.p)||centerUnderpassInterior(a.p))continue
   const rampHeight=centerUnderpassRampHeight(a.p,M.cam.height)
   const [u,v]=M.screen(...a.p,rampHeight===null?0:(rampHeight-M.cam.height(...a.p))*.68/.89)
   if(walkerIndoors(a))continue
   if(u<0||u>M.w||v<0||v>M.h+26)continue
   const talking=civicTalk?.agent===a, target=talking?civic[1].p:[a.p[0]+a.heading[0],a.p[1]+a.heading[1]]
   const B=M.screen(...target),L=Math.hypot(B[0]-u,B[1]-v)||1
   const heading=[(B[0]-u)/L,(B[1]-v)/L]
   queue(a.p,()=>person(M,a.p,u,v,a.i,time,talking||!config.motion||a.dwell>0||a.wait>0||a.finished,heading,talking?{...a.profile,talking:config.motion&&Math.floor(time/2)%2===0}:a.profile))
  }
  }
 }
 function burst(x,y,n=48){
  for(let i=0;i<n;i++){
   let d=r()*Math.PI*2,m=48+r()*112
   particles.push({x,y,vx:Math.cos(d)*m,vy:Math.sin(d)*m-66,age:0,hue:['#eb3746','#ffd051','#fff7cc','#53d5c6','#ffe477'][i%5]})
  }
 }
 M.celebrate=(x,y,big=false)=>{
  if(config.motion){burst(x,y,big?100:38);if(big)finale=5}
  M.update()
 }
 M.blizzard=()=>{if(config.motion&&config.snow)flurry=5;M.update()}
 M.effect=(time,dt,changed,now)=>{
  if(!config.motion){flurry=finale=particles.length=0}
  if(!config.snow)flurry=0
  if(!config.motion&&!changed&&drawn&&!particles.length&&!finale&&!flurry)return
  let {w,h,z,view:V}=M
  if(ref!==V.spec)update()
  drawn=true;c.clearRect(0,0,w,h)
  const S=V.spec.s*V.k
  drawWater(M,time)
  flags?.(time)
  paintRybnikyFigures(M,time)
  move(time,dt)
  flock(time)
  if(z>1.34){
   const p=V.lights
   for(let i=0;i<p.length;i++){
    let [u,v,R]=p[i],X=V.x+u*V.k,Y=V.y+v*V.k
    if(X<0||Y<0||X>w||Y>h)continue
    let a=Math.sin(time*2.7+u*.379+v*.176)
    if(a>.45){let b=R*V.k;c.globalAlpha=(a-.45)*1.5;rect(c,X-b*.56,Y-b*.56,b*1.16,b*1.16,'#ffffcd')
     if(a>.975&&R>1.44){rect(c,X-2*b,Y,4*b,1,'#fffbc8');rect(c,X,Y-2*b,1,4*b,'#ffffcd')}}
   }
   for(let [u,v] of V.smoke){
    let X=V.x+u*V.k,Y=V.y+v*V.k
    if(X< -40||Y<0||X>w||Y>h+110)continue
    for(let i=0;i<9;i++){
     let f=mod(time*.18+i/9+u*.379,1),B=(f*1.75+.48)*S
     c.globalAlpha=(1-f)*.32
     rect(c,X+S*(f*3+.68*Math.sin(f*6+time*.87))-B*.5,Y-f*S*8-B*.6,B,B*.68,'#f8f3ff')
    }
   }
  }
  c.globalAlpha=1
  const weather=config.weather==='real'?M.weather:null
  const wind=weather?-Math.sin(weather.wind_direction_10m*Math.PI/180)*weather.wind_speed_10m*2:9
  if(weather){
   c.fillStyle='rgba(155,175,199,'+(weather.fog?.27:weather.cloud_cover*.00065)+')';c.fillRect(0,0,w,h)
   if(config.snow&&weather.rain){
    c.strokeStyle='#bddaff99';c.lineWidth=1;c.beginPath()
    for(const [u,v,k]of flakes.slice(0,Math.min(360,w*h/4500))){
     const x=mod(u*w+wind*time,w),y=mod(v*h+time*(175+k*100),h)
     c.moveTo(x,y);c.lineTo(x+wind*.03,y+7)
    }
    c.stroke()
   }
  }
  if(giftSnowActive(Date.now(),config)){
   giftWeather(time)
  }else if(config.snow&&(config.weather==='winter'||weather?.snow)||flurry>0){
   const N=flurry>0?flakes.length:Math.min(flakes.length,Math.round(w*h/5050))
   for(let i=0;i<N;i++){
    let [u,v,k,j]=flakes[i],y=mod(v*h+time*(13+34*k),h+9)-3,x=mod(u*w+time*(wind+k*4)+Math.sin(time*.7+j)*13,w+4)
    c.globalAlpha=.4+k*.55
    const L=k>.92?3:k>.48?2:1
    rect(c,x,y,L,L,'#fffefa')
    if(k>.975){rect(c,x-1,y+1,5,1,'#fffefa');rect(c,x+1,y-1,1,5,'#fffefa')}
   }
   c.globalAlpha=1
  }
  if(config.labels||config.districts){
   const used=[],seen=new Set()
   c.font='600 13px system-ui';c.textAlign='center';c.lineJoin='round'
   const parts=config.districts?districtLabels:[]
   for(let [name,x,y,part] of [...parts,...(config.labels&&z>.42?labels:[])]){
    c.font=part?'800 17px system-ui':'600 12px system-ui'
    let [u,v]=M.screen(x,y,part?Math.min(29,82/z):0),W=labelWidth(name,c.font)
    const margin=Math.abs(v-h*.51)<200?(h<576?94:69):8
    if(part){u=clamp(u,W+6,w-margin-W);if(Math.abs(u-M.screen(x,y)[0])>W+27)continue}
    if(Math.hypot(x+215,y+56)<13||seen.has(name)||u<W||v<(w<860?134:78)||u+W>w-margin+1||v>h-15||used.some(([a,b,R])=>Math.abs(u-a)<R+W&&Math.abs(v-b)<29))continue
    seen.add(name);used.push([u,v,W])
    c.strokeStyle='#162441dc';c.lineWidth=4;c.strokeText(name,u,v+5);c.fillStyle=part?'#ffe5a1':'white';c.fillText(name,u,v+5)
   }
  }
  if(config.labels&&z>.65){
   c.save();c.font='700 13px system-ui';c.textAlign='center';c.lineJoin='round'
   for(const id of ['kostel','vaclav','letiste']){
    if(id!=='letiste'&&z<=1.2)continue
    const p=byId[id], [x,y]=M.screen(p.x,p.y,id==='letiste'?0:25)
    const v=y-12,W=c.measureText(p.name).width/2+5
    if(x-W<4||x+W>w-4||v<80||v>h-15)continue
    c.strokeStyle='#162441';c.lineWidth=4;c.strokeText(p.name,x,v)
    c.fillStyle='#ffe5a1';c.fillText(p.name,x,v)
   }
   c.restore()
  }
  if(M.pin){
   const [x,y]=M.screen(M.pin.x,M.pin.y,M.pin.up||0)
   if(M.followHighlight){
    c.save();c.strokeStyle='#fff5dc';c.lineWidth=2;c.beginPath();c.ellipse(x,y-4,Math.max(12,z*5),Math.max(8,z*2.5),0,0,Math.PI*2);c.stroke();c.restore()
   }else{
   const Y=y-29-Math.sin(time*2.7)*2
   path(c,[[x-9,Y+6],[x,Y+24],[x+9,Y+6]],'#bf303b','#fff5dc',2)
   for(let [R,col] of [[13,'#fff5dc'],[11,'#bf303b'],[4,'#fff5dc']]){
    c.beginPath();c.arc(x,Y,R,0,6.284);c.fillStyle=col;c.fill()
   }
  }
  }
  flurry=Math.max(0,flurry-dt)
  if(finale>0){
   if(Math.floor(finale*3)!==Math.floor((finale-dt)*3))burst((.14+r()*.72)*w,(.16+r()*.41)*h,70)
   finale=Math.max(0,finale-dt)
  }
  for(let q of particles){
   q.age+=dt;q.x+=dt*q.vx;q.y+=dt*q.vy;q.vy+=dt*196
   c.globalAlpha=Math.max(0,1-q.age*.72);rect(c,q.x,q.y,4,5,q.hue)
  }
  c.globalAlpha=1
  particles=particles.filter(q=>q.age<1.4)
 }
}

