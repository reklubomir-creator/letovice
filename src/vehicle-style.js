// Original procedural geometry, inspired by the clear silhouettes and
// directional tonal contrast of OpenGFX. No OpenGFX sprite is embedded.
const cache=new Map()
function tone(hex,k){
 if(!/^#[0-9a-f]{6}$/i.test(hex))return hex
 const n=parseInt(hex.slice(1),16)
 return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('')
}
export function vehiclePalette(base){
 if(cache.has(base))return cache.get(base)
 const value={roof:tone(base,1.10),faces:[tone(base,.93),tone(base,.83),tone(base,.88),tone(base,.98)]}
 cache.set(base,value);return value
}
export function vehicleCabProfile(L,W,H,train){
 const end=train?.99:.99,shoulder=train?.91:.96
 return [[-L*end,W*.87,H*.85,H*.91],[-L*shoulder,W*.90,H*.85,H*.96],[-L*.70,W*.88,H*.85,H],[L*.70,W*.88,H*.85,H],[L*shoulder,W*.90,H*.85,H*.96],[L*end,W*.87,H*.85,H*.91]].sort((a,b)=>a[0]-b[0])
}

// Original metric silhouettes. The small bodies fit the existing collision
// envelopes. Special trucks keep the same wheelbase and route reservation.
const shapes={
 compact:[1.78,.86,1.44,-.92,-.61],sedan:[2.13,.94,1.43,-.66,-.32],
 wagon:[2.13,.96,1.54,-.95,-.80],suv:[2.10,.99,1.79,-.88,-.66],
 van:[2.13,.99,2.24,-.98,-.9],newbeetle:[2.05,.865,1.50,-.83,-.43]
}
const series=['compact','sedan','wagon','suv','sedan','van','wagon','compact']
export function bodyClass(seed,kind){
 return Object.hasOwn(shapes,kind)?kind:kind==='police'?'wagon':series[Math.abs(seed)%series.length]
}
export const carDimensions=type=>shapes[type]
export function specialLoad(kind,g,f=0){
 const {block,shape,line3,face,W,L,H}=g
 if(kind==='refuse'){
  block(-2.78,1.15,W,.91,3.2,'#eeefea')
  shape([[-L,W*.91,1.07,2.25+f*.94],[-3.72+f*.92,W,.74+f*1.72,3.1],[-2.8,W,.84,3.24]],'#f6ca24','#e8e8dd')
  for(const side of [-1,1]){
   const v=side*W
   for(const u of [-2.64,-1.34,.1,1])line3([u,v,1.04],[u,v,3.14],'#c1c6c3',.1)
   line3([-2.55,v,1.45],[1,v,1.45],'#247351',.12)
   line3([-3.97,v,1.05+f*1.77],[-2.7,v,3.18],'#dee2de',.32)
  }
  block(-L,-L+.25,W*.87,.64+f*1.76,.86+f*1.76,'#505d63')
 }else if(kind==='hook'||kind==='container'){
  const high=2.14+(kind==='hook'?.35:0),tilt=f*.78
  const sideColor=kind==='hook'?'#215784':'#32775d'
  const project=g.project||((u,v)=>[u,v])
  for(const item of openCargoFaces(project,-L,.46,W,.82,high,tilt)){
   const col=item.kind==='floor'?'#3b454b':item.kind==='far'?tone(sideColor,.76):sideColor
   face(item.points,col,'#26343c')
  }
  for(const side of [-1,1])for(let u=-3.9;u<.52;u+=.81){
   const t=(u+L)/(L+.46)*tilt
   line3([u,side*W,.88+t],[u,side*W,high+t],sideColor==='#215784'?'#6896bf':'#629e78',.095)
  }
  if(kind==='hook'){
   line3([1.13,0,.83],[.84,0,2.8+tilt],'#333d43',.34)
   line3([.84,0,2.8+tilt],[.22,0,2.8+tilt],'#484f55',.22)
  }
 }else return false
 return true
}
// Distinguish illustrative compositions only. GTFS does not supply a unit number.
export function trainBody(run,engine){
 if(!engine)return 'coach'
 if(run?.line==='R19'||['rj','RJ','EC','IC','Ex','R','EN','NJ'].includes(run?.category))return 'locomotive'
 if(run?.category==='LE'||run?.category==='Os'||run?.category==='Sp')return 'unit'
 if(run?.line==='S2'||run?.line==='S22')return 'unit'
 return 'generic'
}

// Render private cargo volume with only the camera-facing vertical surfaces
// and the opaque top. A far wall can never be painted over the near shell.
export function cargoFaces(project,a,b,w,low,high){
 const end=project(a,0,low)[1]>project(b,0,low)[1]?a:b
 const side=project(0,-w,low)[1]>project(0,w,low)[1]?-w:w
 return [
  {kind:'side',points:[[a,side,low],[b,side,low],[b,side,high],[a,side,high]]},
  {kind:'end',points:[[end,-w,low],[end,w,low],[end,w,high],[end,-w,high]]},
  {kind:'top',points:[[a,-w,high],[b,-w,high],[b,w,high],[a,w,high]]}
 ]
}
export function truckBeacon(kind,seed){return kind==='semi'?Math.abs(seed)%11===0:['hook','container'].includes(kind)&&Math.abs(seed)%3!==2}

// Open container: far two solid walls, lowered floor, then the near walls.
// Wall tops remain at the rim, so no fictitious roof or see-through shell.
export function openCargoFaces(project,a,b,w,low,high,tilt=0){
 const h=u=>high+tilt*(u-a)/(b-a),f=u=>low+tilt*(u-a)/(b-a)
 const side=project(0,-w,low)[1]>project(0,w,low)[1]?-w:w
 const end=project(a,0,low)[1]>project(b,0,low)[1]?a:b
 const sideWall=v=>[[a,v,f(a)],[b,v,f(b)],[b,v,h(b)],[a,v,h(a)]]
 const endWall=u=>[[u,-w,f(u)],[u,w,f(u)],[u,w,h(u)],[u,-w,h(u)]]
 return [
  {kind:'far',points:sideWall(-side)},
  {kind:'far',points:endWall(end===a?b:a)},
  {kind:'floor',points:[[a+.08,-w+.08,f(a+.08)+.12],[b-.08,-w+.08,f(b-.08)+.12],[b-.08,w-.08,f(b-.08)+.12],[a+.08,w-.08,f(a+.08)+.12]]},
  {kind:'near',points:sideWall(side)},
  {kind:'near',points:endWall(end)}
 ]
}
