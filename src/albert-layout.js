// Českobratrská 1028/2a, west front, north to south when seen from the road.
export const albert={id:113988594,front:3,entrance:.906,height:4.85,deck:2.28,level:.67,steps:3.88,stairSpan:[.821,.994]}
export function albertFrontPoint(ring,t,d=0){
 const p=ring[albert.front],q=ring[(albert.front+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy)
 return [q[0]+dx*t-d*dy/L,q[1]+dy*t+d*dx/L]
}
export const albertApproach=ring=>albertFrontPoint(ring,albert.entrance,albert.steps+.57)
export const albertPlatform=ring=>[
 [albertFrontPoint(ring,.015,.015),albertFrontPoint(ring,.995,.015),albertFrontPoint(ring,.995,albert.deck),albertFrontPoint(ring,.015,albert.deck)],
 [albertFrontPoint(ring,albert.stairSpan[0],albert.deck),albertFrontPoint(ring,albert.stairSpan[1],albert.deck),albertFrontPoint(ring,albert.stairSpan[1],albert.steps),albertFrontPoint(ring,albert.stairSpan[0],albert.steps)]
]
export const albertParking={id:360010938,ring:[[65.38,-98.1],[71.12,-98.1],[71.05,-71],[65.32,-71]],bays:Array.from({length:9},(_,i)=>[68.13,-96.55+i*2.99,0])}
