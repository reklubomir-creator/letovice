// Fictional civic cameo based on a supplied group photo, not real whereabouts.
// Find a clear patch on the square-facing side of the town hall.
export const civicProfiles=[
 {name:'Petr Novotný',role:'starosta',coat:'#f2f1ed',trousers:'#777775',skin:'#e3b18d',hair:'#796b60',height:1.04,crossed:true},
 {name:'Drahoslava Královcová',role:'místostarostka',coat:'#242629',shirt:'#f6f5f0',trousers:'#303136',skin:'#eac2a3',hair:'#b8b2a1',height:.94,glasses:true,longHair:true},
 {name:'Petr Stria',role:'místostarosta',coat:'#f4f3ef',trousers:'#d0c8b7',skin:'#e7b997',hair:'#49382f',height:1.12,crossed:true}
].map(p=>({...p,type:'adult',speed:1,hat:0,bag:false,civic:true}))
export function civicLayout(clearance){
 const radius=.49
 // No standing in road, parking, market objects or inside a building.
 const candidates=[]
 for(let y=10;y<=20;y+=.5)for(let x=-37;x<=-13;x+=.5)candidates.push([x,y])
 candidates.sort((a,b)=>Math.hypot(a[0]+25,a[1]-15)-Math.hypot(b[0]+25,b[1]-15))
 for(const [x,y] of candidates){
  const pts=[[x-1.6,y+.15],[x,y],[x+1.6,y+.15]]
  if(pts.every(p=>clearance.safe(p,radius+.25)&&!clearance.inRoad(p)))return pts.map((p,i)=>({p,r:radius,profile:civicProfiles[i]}))
 }
 return []
}
