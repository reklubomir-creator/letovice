import {mix} from './palette.js'

// Pale edge above the northern bank, seen from above in ČÚZK imagery.
// Shape and dimensions are illustrative; leave the opposite edge unchanged.
export const ceskaKretinkaBridge={id:503949241,height:.85,width:.48,setback:.55}
export function ceskaKretinkaParapet(road){
 if(!road?.bridge||road.id!==ceskaKretinkaBridge.id)return null
 const [x,y]=road.pts[0],[X,Y]=road.pts.at(-1),length=Math.hypot(X-x,Y-y)
 const dx=(X-x)/length,dy=(Y-y)/length
 const inner=road.w/2+.24,outer=inner+ceskaKretinkaBridge.width
 const pt=(u,v)=>[x+dx*u+dy*v,y+dy*u-dx*v]
 const e=ceskaKretinkaBridge.setback
 return [pt(e,inner),pt(length-e,inner),pt(length-e,outer),pt(e,outer)]
}
export function drawCeskaKretinkaParapet(a,road){
 if(a.s<.64)return
 const ring=ceskaKretinkaParapet(road)
 if(!ring||!a.visible(...a.point(...ring[0]),36*a.s))return
 const base=ring.map(p=>a.point(...p)),top=ring.map(p=>a.point(...p,ceskaKretinkaBridge.height))
 const P=a.P,side=mix(P.wall,P.stone,.58),rim=mix(P.wall,P.snow,.66)
 for(let i=0;i<4;i++){const j=(i+1)%4;if(base[j][0]<base[i][0])a.poly([base[i],base[j],top[j],top[i]],side)}
 a.poly(top,rim)
}
