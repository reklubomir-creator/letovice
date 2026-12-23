import {rekreacniBlocks,rekreacniProfile} from './rekreacni-apartments.js'
import {capHouseProfile} from './capkova-nove-mesto-review.js'
import {manNerHouseProfile} from './manesova-nerudova-review.js'
import {hasJirProfiles,hasJirRoof,hasJirGarageIds} from './haska-jiraskova-review.js'
import {komBezMansards,komNewBlockIds} from './komenskeho-bezrucova-review.js'
import {clamp,intersects} from './geo.js'
// Identified residential blocks: retain the recorded footprint and storeys.
const blocks=new Set([113989100,394959889,55936014,55936007,849119749,849119750,849119751,849119752,1484771677,1484771678,1484771882,1484771883,113989049,113989190,394959846,113989508,113989669,113990236,113989863,113989361,55936038,412609056,412609057,55936099])
// Address-matched register entries: mapped footprints lack building:levels.
 // Albína Krejčího 795, 796, 797; Družstevní 865–867; Komenského 868, 889, 892, 846; J. Haška 781.
export const estateLevels=new Map([[55935885,4],[55935889,4],[55935892,4],[282549742,4],[282549744,4],[282549746,4],[282549743,4],[55936016,4],[55935883,4],[113988781,4],[113990030,4]])
// Smaller apartment houses: retain recorded roof shape, not automatically a panel block.
const lowApartments=new Map([[113989062,3],[113988491,2],[113990270,2]])
// Untagged, address-free narrow footprints adjacent to matching garage bays or in a matching row.
export const inferredGarages=new Set([113989708,113990047,218660905,218660906,218660907,218660910,218660912,282549755,1084272377,1243669433])
export const manualBuildingProfile=id=>rekreacniBlocks.has(id)||capHouseProfile.has(id)||manNerHouseProfile.has(id)||hasJirGarageIds.has(id)||hasJirProfiles.has(id)||komBezMansards.has(id)||blocks.has(id)||estateLevels.has(id)||lowApartments.has(id)||inferredGarages.has(id)||[113988580,283440818,1193193125,640382215,273805369].includes(id)
const blockColors=['#d0cdc3','#d8cdbb','#d4d8d0','#ded5c7','#c7ccd1'], garageColors=['#b5b0a7','#c7b9a3','#aeb6b7','#c9c5b9','#b7a99a']
export function buildingProfile(b){
 const {id,k,l,roof}=b
 if(rekreacniBlocks.has(id))return rekreacniProfile(id)
 if(capHouseProfile.has(id))return capHouseProfile.get(id)
 if(manNerHouseProfile.has(id))return manNerHouseProfile.get(id)
 if(hasJirGarageIds.has(id))return {kind:'garage',levels:1,H:2.8,color:'#ddd7cc',roofColor:'#855349',flat:false}
 if(hasJirProfiles.has(id))return hasJirProfiles.get(id)
 const kom=komBezMansards.get(id)
 if(kom)return {kind:'apartments',subtype:'slab',levels:2,H:kom.wall,color:kom.color,roofColor:kom.roof,flat:false,mansard:true}
 const area=Math.abs(b.rings[0].reduce((sum,p,i,r)=>sum+p[0]*r[(i+1)%r.length][1]-p[1]*r[(i+1)%r.length][0],0))/2
 if(blocks.has(id)||estateLevels.has(id)||lowApartments.has(id)||k==='apartments'||k==='dormitory'||(['residential','yes'].includes(k)&&l>=4&&area>=100)){
  const levels=estateLevels.get(id)||lowApartments.get(id)||l||(k==='dormitory'?3:4)
  // Use footprint orientation, not the axis-aligned bounding box, to identify compact blocks.
  const ring=b.rings[0],edge=ring.reduce((best,p,i)=>{
   const q=ring[(i+1)%ring.length],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)
   return len>best.len?{dx,dy,len}:best
  },{dx:1,dy:0,len:0})
  const dx=edge.dx/(edge.len||1),dy=edge.dy/(edge.len||1)
  const u=ring.map(p=>p[0]*dx+p[1]*dy),v=ring.map(p=>-p[0]*dy+p[1]*dx)
  const a=Math.max(...u)-Math.min(...u),bwidth=Math.max(...v)-Math.min(...v)
  const short=Math.min(a,bwidth),long=Math.max(a,bwidth)
  const subtype=levels>=5&&short>=10&&long/short<1.85?'tower':'slab'
  return {kind:'apartments',subtype,levels,H:levels*2.85+.65,color:komNewBlockIds.has(id)?'#e5e5e1':blockColors[Math.abs(id)%blockColors.length],roofColor:komNewBlockIds.has(id)?'#b4b8ba':'#67737b',modern:komNewBlockIds.has(id),flat:estateLevels.has(id)||blocks.has(id)||levels>=4||!roof.length,long,short}
 }
 if(k==='garage'||k==='garages'||k==='carport'||inferredGarages.has(id)){
  const levels=l>1&&area>220&&!inferredGarages.has(id)?l:1
  return {kind:'garage',levels,H:levels*2.55+.28,color:garageColors[Math.abs(id)%garageColors.length],roofColor:'#777a79',flat:true}
 }
 if(['shed','hut','barn','farm_auxiliary','service','cabin','outbuilding'].includes(k))
  return {kind:'utility',levels:1,H:k==='barn'?3.8:k==='cabin'?2.9:2.6,color:'#b3a28c',roofColor:'#77706b',flat:!roof.length}
 if(k==='chapel'||k==='church'||k==='bell_tower')
  return {kind:'small-sacred',levels:1,H:k==='chapel'?clamp(Math.sqrt(area)*.65,2.4,5):k==='bell_tower'?5.5:clamp(Math.sqrt(area)*.48,4.2,10),color:'#eee6d4',roofColor:'#956050',flat:false}
 return null
}
const dist2=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
 return (p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dy)**2
}
export function garageDoorEdges(b,lines){
 const ring=b.rings[0],edges=ring.map((p,j)=>{const q=ring[(j+1)%ring.length];return {j,len:Math.hypot(p[0]-q[0],p[1]-q[1]),mid:[(p[0]+q[0])/2,(p[1]+q[1])/2]}})
 const longest=Math.max(...edges.map(e=>e.len)),shortest=Math.min(...edges.filter(e=>e.len>=2.2).map(e=>e.len))
 const row=b.k==='garages'||(longest>=12&&longest>=shortest*1.65)
 const eligible=edges.filter(e=>e.len>=2.2&&(row?e.len>=longest*.68:e.len<=shortest*1.65+.2))
 if(!eligible.length)return new Set([edges.sort((a,b)=>b.len-a.len)[0].j])
 const [x,y,X,Y]=b.b,near=lines.filter(l=>['service','residential','living_street','unclassified','tertiary','secondary','primary','track'].includes(l.k)&&intersects([x-35,y-35,X+35,Y+35],l.b))
 for(const e of eligible){
  e.d=Infinity
  for(const l of near)for(let i=1;i<l.pts.length;i++)e.d=Math.min(e.d,dist2(e.mid,l.pts[i-1],l.pts[i]))
 }
 eligible.sort((a,b)=>a.d-b.d||b.len-a.len||a.j-b.j)
 return new Set([eligible[0].j])
}
export function prepareBuildingTypes(data){
 for(const b of data.buildings){
  b.profile=buildingProfile(b)
  if(b.profile?.kind==='garage')b.doorEdges=garageDoorEdges(b,data.lines)
 }
 return data
}

// Empty geometry is the renderer's explicit horizontal roof representation.
export function roofGeometry(b,profile=buildingProfile(b)){
 return hasJirRoof(b)??b.osm?.mesh??(profile?.flat?[]:b.roof)
}
