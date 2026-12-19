// North Tyršova only. Ortho and street photos are recorded in docs/TYRSOVA.md.
// Metres in the city's east/south axes; positive offset is the east curb.

export const tyrsovaAxis=(y,offset=0)=>[
 (y<=-10?-125.2-(y+10)*1.5/9.3:y<=113.2?-125.2-(y+10)*21.2/123.2:-146.4-(y-113.2)*12.6/75.9)+offset,y
]
export const tyrsovaBells=[[-1,[3,26,52,79,100,124,150]],[1,[10,32,55,80,104,129,155]]]
 .flatMap(([side,ys])=>ys.map(y=>({side,y,offsets:[6.5,6.95,7.4,6.08]})))
export const tyrsovaWalks=[
 {id:-171021,side:1,a:2,b:165,w:1.75,pts:[2,32,70,113.2,165].map(y=>tyrsovaAxis(y,4.55))},
 {id:-171022,side:-1,a:114,b:165,w:1.8,pts:[114.3,136,153,165].map(y=>tyrsovaAxis(y,-4.55))}
]
export const tyrsovaPaving=[
 {side:-1,a:2,b:27},{side:-1,a:35,b:107},{side:-1,a:115,b:165},
 {side:1,a:1,b:43},{side:1,a:51,b:99},{side:1,a:105,b:140},{side:1,a:146,b:165}
]
export const tyrsovaHedges=[
 {side:1,a:79,b:100,offset:7.34},{side:1,a:115,b:124,offset:7.38},
 {side:1,a:130,b:140,offset:7.36},{side:1,a:146,b:155,offset:7.36}
]
export const tyrsovaFences=[
 {side:-1,a:116,b:146,offset:7.38},{side:-1,a:154,b:165,offset:7.42}
]
// Short west-side paved apron between the library and school. Do not pave the
// school lawn or mark a continuous parallel row on the opposite curb.
const bayCoord=(y,off)=>tyrsovaAxis(y,off)
export const tyrsovaParking={
 id:-171023,ring:[bayCoord(98.8,-21.0),bayCoord(107.9,-21.0),bayCoord(107.9,-14.5),bayCoord(98.8,-14.5)],
 bays:[103.3,106.15].map(y=>[...bayCoord(y,-17.8),.16])
}
export const tyrsovaBayMarkings=tyrsovaParking.bays.map(([x,y,a])=>[[-2.47,-1.30],[2.47,-1.30],[2.47,1.30],[-2.47,1.30]].map(([u,v])=>
 [x+Math.cos(a)*u-Math.sin(a)*v,y+Math.sin(a)*u+Math.cos(a)*v]))
// Closest house fronts visible from the street; estimates from supplied photo
// and roof silhouettes on the ortho. Keep surveyed footprints.
export const tyrsovaFacades=new Map([
 [113989758,['#ddd8ce','#737675',2,7.6,'tyrsova-front']],
 [113990214,['#e2ddcb','#7a7772',2,7.2,'tyrsova-front']],
 [113989202,['#ded4c0','#825643',2,6.9,'tyrsova-front']],
 [113988788,['#e7d8bd','#a15f4f',2,6.4,'tyrsova-front']],
 [113989293,['#ede9df','#626569',2,7.0,'tyrsova-front']]
])
export const tyrsovaFlat=new Set([113989758])
