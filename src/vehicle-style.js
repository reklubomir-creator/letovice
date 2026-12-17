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
  shape([[-L,W,.82,high],[.46,W,.83+tilt,high+tilt]],sideColor)
  face([[-L+.1,-W*.9,high],[-L+.1,W*.9,high],[.36,W*.9,high+tilt],[.36,-W*.9,high+tilt]],'#28363e')
  for(const side of [-1,1])for(let u=-3.9;u<.52;u+=.81){
   const t=(u+L)/(L+.46)*tilt
   line3([u,side*W,.88+t],[u,side*W,high+t],sideColor==='#215784'?'#6896bf':'#629e78',.095)
  }
  if(kind==='hook'){
   line3([1.13,0,.83],[.84,0,2.8+tilt],'#333d43',.34)
   line3([.84,0,2.8+tilt],[.22,0,2.8+tilt],'#484f55',.22)
  }
 }else return false
 if(kind!=='refuse')block(2.18,2.53,.71,H*.87,H*.87+.24,'#ef971b')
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
