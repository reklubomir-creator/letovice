// Fictional civic cameo based on a supplied group photo, not real whereabouts.
// Find a clear patch on the square-facing side of the town hall.
export const civicProfiles=[
 {name:'Petr Novotný',role:'starosta',coat:'#f2f1ed',trousers:'#777775',skin:'#e3b18d',hair:'#796b60',height:1.04,crossed:true},
 {name:'Drahoslava Královcová',role:'místostarostka',coat:'#242629',shirt:'#f6f5f0',trousers:'#303136',skin:'#eac2a3',hair:'#b8b2a1',height:.94,glasses:true,longHair:true},
 {name:'Petr Stria',role:'místostarosta',coat:'#f4f3ef',trousers:'#d0c8b7',skin:'#e7b997',hair:'#49382f',height:1.12,crossed:true}
].map(p=>({...p,type:'adult',speed:1,hat:0,bag:false,civic:true}))
const segmentGap=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
}
export const civicWalkClear=(p,r,group)=>group.every(o=>Math.hypot(p[0]-o.p[0],p[1]-o.p[1])>=r+o.r+.22)
export function civicLayout(clearance,network=[]){
 const radius=.49
 // No standing in road, parking, market objects or inside a building.
 const candidates=[]
 for(let y=-4;y<=22;y+=.5)for(let x=-42;x<=-10;x+=.5)candidates.push([x,y])
 candidates.sort((a,b)=>Math.hypot(a[0]+25,a[1]-15)-Math.hypot(b[0]+25,b[1]-15))
 const segments=network.flatMap(l=>l.pts.slice(1).map((b,i)=>[l.pts[i],b])).filter(([a,b])=>Math.min(a[0],b[0])<=-5&&Math.max(a[0],b[0])>=-48&&Math.min(a[1],b[1])<=28&&Math.max(a[1],b[1])>=4)
 // Reserve a full passing corridor around every pedestrian centreline.
 let fallback=[],best=-Infinity
 for(const [x,y] of candidates){
  const pts=[[x-1.6,y+.15],[x,y],[x+1.6,y+.15]]
  if(!pts.every(p=>clearance.safe(p,radius+.25)&&!clearance.inRoad(p)))continue
  const group=pts.map((p,i)=>({p,r:radius,profile:civicProfiles[i]}))
  const gap=Math.min(Infinity,...pts.flatMap(p=>segments.map(([a,b])=>segmentGap(p,a,b))))
  if(gap>=2.45)return group
  if(gap>best){best=gap;fallback=group}
 }
 return best>=1.8?fallback:[]
}

// Find a sampled, obstacle-free stroll for the whole three-person formation.
// The return uses the same checked corridor; pauses are part of the animation.
export function civicStroll(group,clearance){
 if(!group.length)return {dx:0,dy:0,len:0}
 let best={dx:0,dy:0,len:0}
 for(let i=0;i<32;i++){
  const dx=Math.cos(i*Math.PI/16),dy=Math.sin(i*Math.PI/16)
  let len=0
  for(let d=.4;d<=20;d+=.4){
   if(!group.every(o=>{
    const p=[o.p[0]+dx*d,o.p[1]+dy*d]
    return p[0]>-51&&p[0]<32&&p[1]>-17&&p[1]<21&&clearance.safe(p,o.r+.3)&&!clearance.inRoad(p)
   }))break
   len=d
  }
  if(len>best.len)best={dx,dy,len}
 }
 return best
}
export function civicFrame(group,route,elapsed){
 const travel=route.len/.85,pause=5,period=2*(travel+pause)
 if(route.len<1||!period)return group.map(o=>({...o,walking:false,heading:[1,0]}))
 const t=((elapsed%period)+period)%period,back=t>=travel+pause,age=back?t-travel-pause:t
 const fraction=Math.min(1,age/travel),distance=route.len*(back?1-fraction:fraction)
 return group.map(o=>({...o,p:[o.p[0]+route.dx*distance,o.p[1]+route.dy*distance],walking:age<travel,heading:[route.dx*(back?-1:1),route.dy*(back?-1:1)]}))
}
