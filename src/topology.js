import {druzstevniGarage} from './druzstevni-2.js'
import {elektroComets,photoSquareStar} from './photo-holiday-lights.js'
import {valeaParking} from './castle-court.js'
import {tyrsovaAxis,tyrsovaBells} from './tyrsova-centre.js'
import {streetGarlands} from './street-garlands.js'
import {extraSurveyedSigns} from './bus-stop-design.js'
import {documentedLighting,squareLightAnchors} from './public-lighting.js'
import {splitSurveyedWater} from './water-cover.js'
import {clamp,bounds,along,pointIn,geo,cityData,distancePath} from './geo.js'
import {terminalShelters} from './square-stops.js'
import {railLift,roadId} from './bridge.js'
const roadKinds=new Set(['busway','motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track','cycleway','footway','path','pedestrian','steps','bridleway'])
const motorKinds=new Set(['busway','motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street','service','track'])
export const isRoad=l=>roadKinds.has(l.k)
const isWater=l=>['river','stream','canal'].includes(l.k)
const cell=32
function index(lines){
 const cells=new Map()
 for(const l of lines)for(let i=1;i<l.pts.length;i++){
  const a=l.pts[i-1],b=l.pts[i],e={l,a,b},B=bounds([a,b])
  for(let x=Math.floor(B[0]/cell);x<=Math.floor(B[2]/cell);x++)for(let y=Math.floor(B[1]/cell);y<=Math.floor(B[3]/cell);y++){
   const k=x+','+y
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(e)
  }
 }
 return (p,r=0)=>{
  const out=new Set()
  for(let x=Math.floor((p[0]-r)/cell);x<=Math.floor((p[0]+r)/cell);x++)for(let y=Math.floor((p[1]-r)/cell);y<=Math.floor((p[1]+r)/cell);y++)for(const e of cells.get(x+','+y)||[])out.add(e)
  return out
 }
}
function nearest(p,e){
 const [x,y]=e.a,dx=e.b[0]-x,dy=e.b[1]-y
 const f=clamp(((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy||1),0,1)
 const q=[x+f*dx,y+f*dy]
 return {q,d:Math.hypot(p[0]-q[0],p[1]-q[1]),angle:Math.atan2(dy,dx)}
}
function joins(lines,limit,roads=false){
 const find=index(lines),out=[]
 for(const l of lines)for(const p of [l.pts[0],l.pts.at(-1)]){
  let best=null
  for(const e of find(p,limit)){
   if(e.l===l||e.l.bridge!==l.bridge)continue
   if(roads&&motorKinds.has(l.k)!==motorKinds.has(e.l.k))continue
   const n=nearest(p,e)
   if(n.d>limit||best&&n.d>=best.d)continue
   if(roads&&n.d>.18){const q=p===l.pts[0]?l.pts[1]:l.pts.at(-2),dx=p[0]-q[0],dy=p[1]-q[1];if((dx*(n.q[0]-p[0])+dy*(n.q[1]-p[1]))/(Math.hypot(dx,dy)*n.d||1)<.45)continue}
   best={...n,other:e.l}
  }
  if(best)out.push({a:p,b:best.q,l,other:best.other,bounds:bounds([p,best.q])})
 }
 return out
}
export function segmentCross(a,b,c,d){
 const u=[b[0]-a[0],b[1]-a[1]],v=[d[0]-c[0],d[1]-c[1]],den=u[0]*v[1]-u[1]*v[0]
 if(Math.abs(den)<1e-8)return null
 const x=c[0]-a[0],y=c[1]-a[1],t=(x*v[1]-y*v[0])/den,f=(x*u[1]-y*u[0])/den
 if(t<0||t>1||f<0||f>1)return null
 return [a[0]+t*u[0],a[1]+t*u[1]]
}
// Move retaining walls which follow the edge of a street to the outside of
// the rendered kerb. At paths crossing a wall, leave an opening instead.
function wallParts(wall,find){
 const follows=new Set([851220617,125190373,1378388148,282549733])
 const pts=wall.pts.map(p=>{
  const near=find(p,6)
  for(let n=0;n<3;n++){
   let best
   for(const e of near){
    if(!follows.has(e.l.id))continue
    const {d,q}=nearest(p,e),r=e.l.w/2+1
    if(d>.01&&d<r&&(!best||d<best.d))best={d,q,r}
   }
   if(!best)break
   const {q,d,r}=best
   p=[q[0]+(p[0]-q[0])*r/d,q[1]+(p[1]-q[1])*r/d]
  }
  return p
 })
 const parts=[]
 let run=[]
 const finish=()=>{if(run.length>1)parts.push(run);run=[]}
 for(let i=1;i<pts.length;i++){
  const [x,y]=pts[i-1],[u,v]=pts[i],dx=u-x,dy=v-y,len=Math.hypot(dx,dy)
  if(!len)continue
  const edges=[...find([x+dx/2,y+dy/2],len/2+7)]
  // 0.5 m of stone, 0.15 m of edging and a margin for the sampling step.
  const steps=Math.ceil(len/.3)
  let start=null,last=null
  for(let j=0;j<=steps;j++){
   const p=j===0?pts[i-1]:j===steps?pts[i]:[x+dx*j/steps,y+dy*j/steps]
   if(edges.some(e=>nearest(p,e).d<e.l.w/2+.82)){
    if(last&&start!==last)run.push(last)
    finish();start=last=null
   }else{
    if(!start){start=p;if(!run.length)run.push(p)}
    last=p
   }
  }
  if(last&&start!==last)run.push(last)
 }
 finish()
 return parts
}

// Some source points describe a boarding location on the route. Draw the
// physical pole at the kerb and use that same point for taps and walkers.
function clearFurniture(data,find){
 const radius={bus_stop:.25,post_box:.46,bench:1.13,shelter:1.65}
 const solidFree=polygonIndex([...data.buildings,...data.zones.filter(z=>z.k==='water')])
 const barriers=index(data.lines.filter(l=>l.k==='wall'))
 const used=terminalShelters.flatMap(t=>t.posts.map(p=>({p,r:.24})))
 data.props=data.props.map(prop=>{
  const [k,x,y,...detail]=prop,r=radius[k]
  if(!r||k==='bus_stop'&&detail[1]>=1&&detail[1]<=4)return prop
  const edges=[...find([x,y],14)]
  const open=p=>edges.every(e=>nearest(p,e).d>=e.l.w/2+r+.14)
  const p=[x,y]
  if(!open(p)){
   const walls=[...barriers(p,7)]
   search:for(let d=.25;d<=5.5;d+=.25)for(let j=0;j<24;j++){
    const a=j*Math.PI/12,q=[x+d*Math.cos(a),y+d*Math.sin(a)]
    if(!open(q)||!solidFree(q,r)||walls.some(e=>nearest(q,e).d<.5+r)||
     used.some(o=>Math.hypot(q[0]-o.p[0],q[1]-o.p[1])<o.r+r+.15))continue
    p[0]=q[0];p[1]=q[1];break search
   }
  }
  used.push({p,r})
  return [k,...p,...detail]
 })
}

// Apply the same geometry to rendering and to the pedestrian obstacle map.
export function prepareCity(city,sq,levels={}){
 const data=cityData(city,sq),{lines,buildings}=data
 // Na Vyhlídce / Alšova: ČÚZK and the owner's review show only the
 // north-west zebra across Bártova and one at the chestnut. Remove duplicates.
 data.props=data.props.filter(([k,x,y])=>k!=='crossing'||(Math.hypot(x-600.73,y-44.61)>.2&&Math.hypot(x-686.65,y-109.91)>.2))

 data.zones.push(valeaParking)
 // The attached photographed garage is not in the base extract. Keep
 // the same footway and endpoints, with a short detour around its south side.
 const access=lines.find(l=>l.id===druzstevniGarage.path)
 if(access?.pts.length>2){
  const pts=[...druzstevniGarage.detour,...access.pts.slice(2)]
  Object.assign(access,distancePath(pts),{b:bounds(pts)})
 }
 const ring=druzstevniGarage.ring
 buildings.push({id:druzstevniGarage.id,k:'garage',l:1,x:746.2,y:182.1,b:bounds(ring),rings:[ring],roof:[]})
 for(const row of extraSurveyedSigns)if(!data.props.some(([k,x,y])=>k===row[0]&&Math.hypot(x-row[1],y-row[2])<5))data.props.push(row)
 for(const l of lines){
  const t=levels?.[l.id]
  if(!t)continue
  l.level=t
  if(isWater(l)&&(['culvert','yes','flooded'].includes(t.tunnel)||t.covered==='yes'))l.buried=true
  if(t.bridge&&t.bridge!=='no'&&l.id>0)l.bridge=1
 }
 for(const l of lines){
  if(l.id===147029247||l.id===1041220273)l.level={...l.level,layer:1,bridge:'yes',railing:'yes'}
  if(l.id===1325496506)l.level={...l.level,layer:1,bridge:'yes'}
  if(l.id===1168442912)l.level={...l.level,layer:0}
 }
 const find=index(lines.filter(l=>isRoad(l)||l.k==='rail'||l.k==='platform'))
 const extra=[]
 for(const l of lines)if(l.k==='wall'){
  const parts=wallParts(l,find)
  for(const [i,pts] of parts.entries()){
   const segment={...distancePath(pts),b:bounds(pts)}
   if(!i)Object.assign(l,segment)
   else extra.push({...l,...segment,id:-1800000000-extra.length})
  }
  if(!parts.length)l.hidden=true
 }
 data.lines=lines.filter(l=>!l.hidden).flatMap(splitSurveyedWater).concat(extra)
 data.terminalShelters=terminalShelters
 clearFurniture(data,find)
 // Walks and tracks are stroked, so even a path ending exactly at a door
 // has a round cap inside the building. Keep the centreline and entrances.
 const paths=index(lines.filter(l=>['track','path','footway','cycleway','steps','pedestrian','bridleway'].includes(l.k)))
 for(const b of buildings){
  if(b.id===55935891||b.id===283440818)continue // School passage and covered Fortna stairs.
  const [x,y,X,Y]=b.b
  for(const e of paths([b.x,b.y],Math.max(X-x,Y-y)/2+3)){
   const l=e.l,r=l.w/2+.22
   if(l.cutouts?.includes(b))continue
   if(Math.min(e.a[0],e.b[0])>X+r||Math.max(e.a[0],e.b[0])<x-r||
      Math.min(e.a[1],e.b[1])>Y+r||Math.max(e.a[1],e.b[1])<y-r)continue
   const ring=b.rings[0]
   if(pointIn(e.a,ring)||ring.some((a,i)=>{
    const edge={a,b:ring[(i+1)%ring.length]}
    return nearest(a,e).d<r||nearest(e.a,edge).d<r||nearest(e.b,edge).d<r||segmentCross(a,edge.b,e.a,e.b)
   }))(l.cutouts??=[]).push(b)
  }
 }
 return data
}

export function transportDetails(lines,props=[],buildings=[],zones=[]){
 const roads=lines.filter(isRoad),water=lines.filter(l=>isWater(l)&&!l.buried),motor=roads.filter(l=>motorKinds.has(l.k)&&!l.bridge&&l.id!==roadId)
 const find=index(motor),crossings=[]
 for(const rail of lines.filter(l=>l.k==='rail'&&!l.bridge))for(let i=1;i<rail.pts.length;i++){
  const a=rail.pts[i-1],b=rail.pts[i],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  for(const e of find(mid,Math.hypot(b[0]-a[0],b[1]-a[1])/2)){
   const p=segmentCross(e.a,e.b,a,b)
   if(!p||railLift(...p)>.35||separated(rail.level,e.l.level))continue
   const angle=Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0])
   let old=crossings.find(c=>Math.hypot(c.x-p[0],c.y-p[1])<11&&Math.abs(Math.sin(c.angle-angle))<.45)
   if(old){if(old.points.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<.4))continue;old.points.push(p);old.x=old.points.reduce((n,q)=>n+q[0],0)/old.points.length;old.y=old.points.reduce((n,q)=>n+q[1],0)/old.points.length}
   else crossings.push({x:p[0],y:p[1],angle,w:e.l.w,points:[p],intersectingRoadId:e.l.id})
  }
 }
 // Official Správa železnic inventory (2021), matched by coordinates, never guessed.
 const inventory=[
  [6812,30,51.68512,35,6.36523],[6813,31,15.97262,35,2.17009],
  [6814,32,8.82415,34,35.95286],[6815,32,33.70650,34,12.98788],
  [6816,33,54.41828,33,57.20601],[6817,35,21.65675,32,34.45213],
  [6818,35,29.34524,32,27.15220],[6819,35,38.79827,32,18.10289],
  [6820,36,4.31635,31,57.73888],[6821,36,15.26495,31,52.79405],
  [6822,36,47.32938,31,53.57236]
 ]
 for(const [id,latm,lats,lonm,lons] of inventory){
  const [px,py]=geo([16+lonm/60+lons/3600,49+latm/60+lats/3600])
  const z=crossings.filter(z=>Math.hypot(z.x-px,z.y-py)<20).sort((a,b)=>Math.hypot(a.x-px,a.y-py)-Math.hypot(b.x-px,b.y-py))[0]
  if(z){z.number='P'+id;if(id===6815)z.armLights=true}
 }
 const roadFind=index(motor)
 const propFind=index(roads)
 const propHeadings=new Map()
 for(const [k,x,y,t] of props){
  if(!['bus_stop','bench','shelter','post_box'].includes(k))continue
  let best=null
  for(const e of propFind([x,y],24)){
   if(k==='bus_stop'&&!motorKinds.has(e.l.k))continue
   const n=nearest([x,y],e)
   if(!best||n.d<best.d)best=n
  }
  let nx=Math.cos(t||0),ny=Math.sin(t||0)
  if(best){
   const dx=Math.cos(best.angle),dy=Math.sin(best.angle),side=(x-best.q[0])*(-dy)+(y-best.q[1])*dx>=0?1:-1
   // Stop signs face traffic coming along the adjacent lane; benches face the path.
   if(k==='bus_stop'){nx=-side*dx;ny=-side*dy}
   else {nx=side*dy;ny=-side*dx}
  }
  propHeadings.set(k+':'+x+':'+y,[nx,ny])
 }

 const zebras=props.filter(p=>p[0]==='crossing').map(([,x,y,t])=>{
  let best=null
  for(const e of roadFind([x,y],6)){
   const n=nearest([x,y],e)
   if(Math.hypot(x-593.58,y-38.69)<.4&&e.l.id!==366767628)continue
   if(Math.hypot(x-693.14,y-105.3)<.4&&e.l.id!==36932445)continue
   if(n.d<=Math.max(3,e.l.w/2)&&(!best||n.d<best.d))best={...n,w:e.l.w}
  }
  return best?{x:best.q[0],y:best.q[1],angle:best.angle,w:best.w}:{x,y,angle:t,w:5}
 })
 // Locate each barrier against the actual approaching road rather than
 // extending the tangent at the rail intersection through a bend.
 const railFind=index(lines.filter(l=>l.k==='rail'&&!l.bridge))
 const clearRoad=(p,margin)=>clearOfLines(p,roadFind,margin)
 for(const z of crossings){
  z.approaches={}
  // Full-width estimates: ČÚZK orthophoto (P6818), OSM crossing:barrier=full
  // P6819 (3476687113/4), P6820 (2817509751/2), P6821 (2817509759/60), P6822 (25770933/2817509777).
  // P6813 (1602219891/2784435153).
  const fullWidth=['P6813','P6818','P6819','P6820','P6821','P6822'].includes(z.number)
  const co=Math.cos(z.angle),si=Math.sin(z.angle),spread=crossingSpread(z)
  const world=(u,v)=>[z.x+u*co-v*si,z.y+u*si+v*co]
  for(const sign of [-1,1]){
   let chosen=null
   // Zboněk: clear the platform ends and leave room by the NE station wall.
   const zbonek=z.number==='P6813'
   const edgeStart=zbonek&&sign===-1 ? .5 : .75
   let setback=0
   if(zbonek)setback=sign===-1?4:3
   if(z.number==='P6816')setback=1 // skew tracks
   if(z.number==='P6820'&&sign===-1)setback=6 // building 261121133
   for(let extra=0;extra<=8&&!chosen;extra+=.5){
    const u=sign*(spread+3.3+setback+extra),mid=world(u,0)
    let best=null
    for(const e of roadFind(mid,14)){
     const q=segmentCross(e.a,e.b,world(u,-12),world(u,12))
     if(!q)continue
     const cosine=Math.abs(Math.cos(nearest(q,e).angle-z.angle))
     if(cosine<.55)continue
     const v=-(q[0]-z.x)*si+(q[1]-z.y)*co
     if(!best||Math.abs(v)<Math.abs(best.v))best={v,w:fullWidth?e.l.w/cosine:e.l.w}
    }
    if(!best)continue
    for(let edge=edgeStart;edge<=3.75;edge+=.5){
     const offset=best.w/2+edge,v=best.v-sign*offset,base=world(u,v),signal=world(u+sign*.85,v)
     if(!clearRoad(base,.35)||!clearRoad(signal,.35)||!clearOfLines(base,railFind,.9)||!clearOfLines(signal,railFind,.9))continue
     chosen={u,v,arm:offset+.15,roadWidth:best.w,roadCenter:best.v};break
    }
   }
   if(chosen)z.approaches[sign]=chosen
  }
  const west=z.approaches[-1],east=z.approaches[1]
  if(!west||!east)continue
  if(z.number==='P6814'){
   // SŽ PS 02 lists 6 m and 5.5 m booms on combined masts.
   // Side assignment and edge positions are fitted to the map and panorama.
   z.sharedMast=true
   z.barrierConfig={[-1]:{length:6},1:{length:5.5}}
   east.v=east.roadCenter-east.roadWidth/2-.30
  }
  if(z.number==='P6816'){
   // SŽ PS 03: combined masts, unlit booms. Side assignment and
   // mast positions are estimates fitted to the mapped road.
   z.sharedMast=true
   z.barrierConfig={[-1]:{length:6},1:{length:6.5}}
  }
  if(fullWidth){
   z.barrierConfig={[-1]:{coverage:'full'},1:{coverage:'full'}}
  }
  if(z.number==='P6822'&&z.intersectingRoadId===1178590454){
   // ČÚZK: the west gate spans the south leg before the sharp bend.
   // Estimate distance along the road so routeGates stops at the same arm.
   const road=motor.find(l=>l.id===z.intersectingRoadId)
   const path=distancePath(road.pts),offset=14.5
   const i=path.pts.findIndex((p,k)=>k>0&&nearest([z.x,z.y],{a:path.pts[k-1],b:p}).d<.1)
   if(i>0){
    const [ex,ey]=path.pts[i],at=path.d[i]-Math.hypot(ex-z.x,ey-z.y)
    if(at>offset){
     const [x,y,dx,dy]=along(path,at-offset)
     z.approaches[-1]={center:[x,y],angle:Math.atan2(dy,dx),u:-offset,
      v:road.w/2+.75,roadWidth:road.w,roadCenter:0}
    }
   }
  }
  if(z.number==='P6821'){
   // SŽ: three heads on two posts. Estimate the split toward both
   // directions of the main road on the east (negative local axis).
   z.approaches[-1].mainHead=-Math.PI/3
   z.approaches[-1].sideHead=Math.PI/3
  }
  if(z.number==='P6815'){
   // July 2026 panorama: an opposing pair by the bridge and one longer
   // arm on the east approach. The paired arms share the west stop line.
   z.sharedMast=true
   z.gateSigns=[-1,-2,1]
   z.barrierConfig={1:{coverage:'full'}}
   west.sideHead=Math.PI/3
   z.approaches[-2]={...west,u:west.u+.45,v:west.roadCenter-west.roadWidth/2-.75,armSide:1,sideHead:0}
  }
 }
 // The mapped Sasina road crosses the rails twice around the same junction.
 // Keep both alignments for road/rail matching, and model a single crossing.
 const sasina=crossings.findIndex(z=>z.number==='P6812'&&z.intersectingRoadId===147025594)
 if(sasina>=0){
  const main=crossings[sasina]
  const branch=crossings.find(z=>!z.number&&z.intersectingRoadId===main.intersectingRoadId&&Math.hypot(z.x-main.x,z.y-main.y)<10)
  if(branch){
   branch.signalOwner=sasina
   const north=Math.sin(branch.angle)<0?1:-1
   branch.gateSigns=[north]
   const south=Math.sin(main.angle)>0?1:-1
   // User-supplied WGS84 positions, 17 Dec 2026. Arm lengths estimated from road width.
   const place=(z,sign,coords,signalCoords,full)=>{
    let base=geo(coords);let signal=geo(signalCoords)
    const road=[...roadFind(base,12)].filter(e=>e.l.id===z.intersectingRoadId)
     .map(e=>({...nearest(base,e),width:e.l.w})).sort((a,b)=>a.d-b.d)[0]
    if(!road)return
    let angle=road.angle
    if(sign*((road.q[0]-base[0])*(-Math.sin(angle))+(road.q[1]-base[1])*Math.cos(angle))<0)angle+=Math.PI
    const u=(road.q[0]-z.x)*Math.cos(z.angle)+(road.q[1]-z.y)*Math.sin(z.angle)
    const offset=z===branch?Math.max(road.d,road.width/2+.85):road.d
    if(z===branch){
     base=[base[0]+sign*Math.sin(angle)*(offset-road.d),base[1]-sign*Math.cos(angle)*(offset-road.d)]
     const lateral=(signal[0]-road.q[0])*(-Math.sin(angle))+(signal[1]-road.q[1])*Math.cos(angle)
     const shift=Math.max(0,road.width/2+.85-sign*lateral)
     signal=[signal[0]-sign*Math.sin(angle)*shift,signal[1]+sign*Math.cos(angle)*shift]
    }
    // Keep surveyed posts fixed; select the closest arm heading that clears
    // the rendered rail corridor. Sample the whole closed arm, not only its tip.
    const span=offset+(full?road.width/2:0)
    const rails=[...railFind(base,span/Math.cos(Math.PI/4)+5)]
    const clearance=p=>rails.every(e=>nearest(p,e).d>=Math.max(1.9,e.l.w/2+.25))
    // A diagonal arm needs extra length to span the same road width.
    const safeLength=(a,arm)=>{
     const samples=Math.max(1,Math.ceil(arm/.1))
     for(let i=0;i<=samples;i++){
      const t=i/samples*arm,p=[base[0]-sign*Math.sin(a)*t,base[1]+sign*Math.cos(a)*t]
      if(!clearance(p))return Math.max(0,t-.15)
     }
     return arm
    }
    let heading=angle,arm=span,length=safeLength(angle,span),covered=length
    for(let deg=5;deg<=45&&covered<span-1e-8;deg+=5){
     const turn=deg*Math.PI/180,across=Math.cos(turn),target=span/across
     for(const side of [-1,1]){
      const candidate=angle+side*turn,safe=safeLength(candidate,target)
      if(safe*across>covered+1e-8){
       heading=candidate;arm=target;length=safe;covered=safe*across
      }
     }
    }
    z.approaches[sign]={u,center:base,angle,v:0,roadWidth:road.width,roadCenter:sign*offset,arm,fixedSignal:signal,armAngle:heading,safeArm:length}
   }
   place(main,-south,[16.5850317,49.5143142],[16.5850317,49.5143142],true)
   place(main,south,[16.5852692,49.5142489],[16.5852692,49.5142489],true)
   place(branch,north,[16.5852342,49.5146608],[16.5851806,49.5146650],true)
  }
 }
 return {roadJoins:joins(roads,1.2,true),waterJoins:joins(water,2),crossings,zebras,propHeadings,...streetFurniture(lines,crossings,buildings,zones,props)}
}

const crossingSpread=z=>Math.max(0,...z.points.map(q=>Math.abs((q[0]-z.x)*Math.cos(z.angle)+(q[1]-z.y)*Math.sin(z.angle))))
const twoGateSigns=[-1,1]
export const crossingGateSigns=z=>z.gateSigns??twoGateSigns
export function gateOffset(z,sign){return Math.abs(z.approaches?.[sign]?.u??(crossingSpread(z)+3.3))}
export function gateGeometry(z,sign,closed){
 const approach=z.approaches?.[sign],angle=approach?.angle??z.angle,co=Math.cos(angle),si=Math.sin(angle)
 const side=Math.sign(sign),armSide=approach?.armSide??side
 const [x,y]=approach?.center??[z.x,z.y],width=approach?.roadWidth??z.w
 const u=approach?.center?0:side*gateOffset(z,sign),v=approach?.v??(-side*(width/2+.75))
 const world=(a,b,h=0)=>[x+a*co-b*si,y+a*si+b*co,h]
 // Per-approach configuration: explicit measured length wins; coverage is a
 // geometry-based estimate, not evidence of the actual crossing type.
 const config=z.barrierConfig?.[sign]
 const edge=Math.abs(v-(approach?.roadCenter??0))-width/2
 const estimate=config?.coverage==='full'?width+Math.max(0,edge):approach?.arm??(z.w/2+.9)
 const arm=Math.min(approach?.safeArm??Infinity,Number.isFinite(config?.length)&&config.length>0?config.length:estimate),theta=(1-clamp(Number(closed),0,1))*Math.PI*.47
 const signalBase=approach?.fixedSignal??world(u+(z.sharedMast?0:side*.85),v)
 return {angle,base:world(u,v),hinge:world(u,v,1.05),tip:approach?.armAngle!=null?[x-armSide*Math.sin(approach.armAngle)*arm*Math.cos(theta),y+armSide*Math.cos(approach.armAngle)*arm*Math.cos(theta),1.05+arm*Math.sin(theta)]:world(u,v+armSide*arm*Math.cos(theta),1.05+arm*Math.sin(theta)),signal:[signalBase[0],signalBase[1],2.4],signalBase}
}
export function crossingClosed(z,trains){return trains.some(p=>Math.hypot(z.x-p[0],z.y-p[1])<110)}
function clearOfLines(p,search,margin){
 return ![...search(p,Math.max(16,margin+10))].some(e=>{
  if(nearest(p,e).d<e.l.w/2+margin)return true
  return e.l.pavement?.some(r=>pointIn(p,r[0])&&!r.slice(1).some(h=>pointIn(p,h))||r.some(ring=>ring.some((a,i)=>nearest(p,{a,b:ring[(i+1)%ring.length]}).d<margin)))
 })
}
function polygonIndex(polygons){
 const cells=new Map(),size=32
 for(const z of polygons){
  const b=z.b||bounds(z.rings[0])
  for(let x=Math.floor(b[0]/size);x<=Math.floor(b[2]/size);x++)for(let y=Math.floor(b[1]/size);y<=Math.floor(b[3]/size);y++){
   const k=x+','+y;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(z)
  }
 }
 return (p,margin=0)=>{
  const candidates=new Set()
  for(let x=Math.floor((p[0]-margin)/size);x<=Math.floor((p[0]+margin)/size);x++)for(let y=Math.floor((p[1]-margin)/size);y<=Math.floor((p[1]+margin)/size);y++)for(const z of cells.get(x+','+y)||[])candidates.add(z)
  return ![...candidates].some(z=>pointIn(p,z.rings[0])&&!z.rings.slice(1).some(h=>pointIn(p,h))||margin>0&&z.rings.some(r=>r.some((a,i)=>nearest(p,{a,b:r[(i+1)%r.length]}).d<margin)))
 }
}
export function furnitureClearance(lines,crossings,buildings=[],zones=[],lamps=[]){
 const motor=index(lines.filter(l=>motorKinds.has(l.k))),rail=index(lines.filter(l=>l.k==='rail')),water=index(lines.filter(isWater))
 const walks=index(lines.filter(l=>['footway','path','pedestrian','cycleway','steps','bridleway'].includes(l.k)))
 const solids=polygonIndex([...buildings,...zones.filter(z=>['parking','water','swimming_pool','bus_station'].includes(z.k))])
 // Keep the gap between garage doors and the street open for vehicles.
 const garages=polygonIndex(buildings.filter(b=>b.k==='garage'||b.k==='garages'||b.k==='carport'))
 const points=crossings.flatMap(z=>crossingGateSigns(z).flatMap(sign=>{const g=gateGeometry(z,sign,1);return [g.base,g.signalBase,g.tip]}))
 const lampIndex=index(lamps.map(l=>({pts:[l.p,l.p],w:0})))
 const nearGate=(p,margin)=>points.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<margin)
 return {
  prop:(p,r)=>clearOfLines(p,motor,r+.25)&&clearOfLines(p,rail,r+1)&&clearOfLines(p,water,r+.3)&&solids(p,r+.25)&&garages(p,3)&&clearOfLines(p,walks,r+.15)&&!nearGate(p,r+2)&&clearOfLines(p,lampIndex,r+.4),
  lamp:p=>clearOfLines(p,motor,1)&&clearOfLines(p,rail,1.5)&&clearOfLines(p,water,.8)&&solids(p,.75)&&garages(p,4)&&clearOfLines(p,walks,.65)&&!nearGate(p,4),
  tree:(p,r=1.5)=>clearOfLines(p,motor,r+.65)&&clearOfLines(p,rail,r+1.25)&&clearOfLines(p,water,.4)&&solids(p,r+.45)&&clearOfLines(p,walks,.95)&&!nearGate(p,r+2)&&clearOfLines(p,lampIndex,r+1)
 }
}
function streetFurniture(lines,crossings,buildings,zones,props){
 const motor=lines.filter(l=>motorKinds.has(l.k))
 const clearance=furnitureClearance(lines,crossings,buildings,zones)
 const lamps=[],used=new Map(),cell=10
 function reserve(p){
  const x=Math.floor(p[0]/cell),y=Math.floor(p[1]/cell)
  for(let i=x-1;i<=x+1;i++)for(let j=y-1;j<=y+1;j++)if((used.get(i+','+j)||[]).some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<10))return false
  const k=x+','+y;if(!used.has(k))used.set(k,[]);used.get(k).push(p);return true
 }
 // The square's existing decorative lanterns and garland attachments stay fixed.
 const squareRoad=motor.find(l=>l.id===69728072)
 for(const [id,x,y,h] of squareLightAnchors){
  const p=[x,y],lamp={p,h,id,name:'Masarykovo náměstí',source:'decoration'}
  if(!clearance.lamp(p)||!reserve(p))continue
  if(squareRoad&&photoSquareStar(lamp)){
   let closest=null
   for(let i=1;i<squareRoad.pts.length;i++){
    const n=nearest(p,{a:squareRoad.pts[i-1],b:squareRoad.pts[i]})
    if(!closest||n.d<closest.d)closest=n
   }
   if(closest?.d>0)lamp.towardRoad=[(closest.q[0]-x)/closest.d,(closest.q[1]-y)/closest.d]
  }
  lamps.push(lamp)
 }
 // Visual reference shows independent bells on both sides, not a joined garland.
 for(const {side,y,offsets} of tyrsovaBells){
  for(const off of offsets){
   const p=tyrsovaAxis(y,side*off)
   if(!clearance.lamp(p)||!reserve(p))continue
   lamps.push({p,h:5.25,id:784328451,name:'Tyršova',source:'tyrsova-bell',side});break
  }
 }
 // The three photographed comets belong to existing west-side curb poles.
 for(const p of elektroComets)if(clearance.lamp(p)&&reserve(p))lamps.push({p,h:5.7,id:36932431,name:'Českobratrská',source:'elektro-comet'})
 // Keep real mapped positions when clear; do not snap the pole into another place.
 for(const [k,x,y] of props){
  const p=[x,y]
  if(k==='street_lamp'&&clearance.lamp(p)&&reserve(p))lamps.push({p,h:4.7,source:'osm'})
 }
 for(const l of motor.slice().sort((a,b)=>b.w-a.w||a.id-b.id)){
  const spans=documentedLighting.get(l.id)
  if(!spans||l.bridge||l.id===roadId||l.pavement||l.level?.lit==='no'||!l.d)continue
  for(const [a,b] of spans){
   const start=clamp(a,0,l.len),end=clamp(b,0,l.len),length=end-start
   if(length<13)continue
   const spacing=l.w>=7?31:37,n=Math.max(1,Math.round(length/spacing))
   for(let i=0;i<n;i++){
    const dist=start+(i+.5)*length/n,[x,y,dx,dy]=along(l,dist)
    let placed=false
    const preferred=l.id%2===0?1:-1
    for(const offset of [2.05,2.65,3.25])for(const side of [preferred,-preferred]){
     if(placed)break
     const p=[x-dy*side*(l.w/2+offset),y+dx*side*(l.w/2+offset)]
     if(!clearance.lamp(p)||!reserve(p))continue
     lamps.push({p,h:l.w>=7?5.8:4.6,id:l.id,name:l.name,source:'estimated',dist});placed=true
    }
   }
  }
 }
 const guardedBridges=new Set(lines.filter(l=>l.bridge&&l.level?.railing==='yes').map(l=>l.id))
 return {lamps,guardedBridges,garlands:streetGarlands(lamps.filter(l=>!photoSquareStar(l)))}
}

export function separated(a={},b={}){
 const buried=t=>t.tunnel&&t.tunnel!=='no'&&t.tunnel!=='building_passage'
 return !!(buried(a)||buried(b)||Number(a.layer||0)!==Number(b.layer||0))
}
