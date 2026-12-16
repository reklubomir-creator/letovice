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
