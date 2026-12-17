// City overview route, local metres; q is in quarter rotations. Slow, continuous
// segments with a soft stop at each view and seamless cyclic endpoint.
export const cityTour=[
 {x:0,y:0,z:5.5,q:0},
 {x:-231,y:-1043,z:4.7,q:.09},
 {x:-135,y:-490,z:4.5,q:.04},
 {x:261,y:-138,z:5.4,q:-.06},
 {x:73,y:386,z:4.8,q:-.13},
 {x:674,y:211,z:4.6,q:-.02},
 {x:215,y:85,z:5.2,q:.06}
]
const mix=(a,b,t)=>a+(b-a)*t
export function shortestBearing(a,b){return ((b-a+2)%4+4)%4-2}
export function cameraBetween(a,b,phase){
 const t=Math.max(0,Math.min(1,phase)),m=t*t*(3-2*t)
 return {x:mix(a.x,b.x,m),y:mix(a.y,b.y,m),z:mix(a.z,b.z,m),q:a.q+shortestBearing(a.q,b.q)*m}
}
export function tourPose(elapsed,origin,route=cityTour,intro=18,segment=38){
 if(elapsed<intro)return cameraBetween(origin,route[0],elapsed/intro)
 const phase=(elapsed-intro)/segment,index=Math.floor(phase)%route.length
 return cameraBetween(route[index],route[(index+1)%route.length],phase%1)
}
