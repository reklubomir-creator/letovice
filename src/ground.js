import {paintCenterRoadFixes} from './center-road-fixes.js'
import {straniPavedAprons} from './strani-potucky-review.js'
import {reservoirAccess,reservoirParkingTrees,reservoirWalkway,reservoirFacility} from './prehrada-zazemi.js'
import {zastavkyRoadLevel,drawZastavkyBridge} from './zastavky-bridges.js'
import {smrNorthPaves} from './smrzov-sever-review.js'
import {smrSouthPaves,smrEdgeRoads,drawSmrCourt} from './smrzov-jih-review.js'
import {babPaves,babGravelRoads} from './babolky-review.js'
import {podPaves,podBridge,drawPodBusMarking} from './podoli-review.js'
import {kladEastPaves} from './kladoruby-vychod-review.js'
import {kladPaves} from './kladoruby-zapad-review.js'
import {kochPaves} from './kochov-review.js'
import {novChPaved,novChAsphaltRoads} from './novici-chlum-review.js'
import {jasPaves} from './jasinov-review.js'
import {zabPaves} from './zabludov-review.js'
import {lhoKnePaves,lhoAsphaltRoads} from './lhota-knezevisko-review.js'
import {mezPaves} from './meziricko-review.js'
import {borSlatPaves} from './borova-slatinka-review.js'
import {kroupVysluniPaves} from './kroupka-vysluni-review.js'
import {zastChalZahrPaves,zastChalZahrPavedRoads} from './zastavky-chaloupky-zahrady-review.js'
import {bartKostelPaves} from './bartova-kostel-review.js'
import {martHajPaves} from './martinu-hajku-review.js'
import {klevetovPaves,klevetovGravelRoads,zbonekTruckRest} from './klevetov-review.js'
import {zbonekPaves,zbonekGravelRoads,zbonekLandmarkTree} from './zbonek-review.js'
import {brnBrahmPaves} from './brnenska-brahmsova-review.js'
import {albertAreaPaves,albertPaverDividers,albertParkingPavers,albertWestParking,albertBoulevardTrees,albertOldFactoryLoop,albertCourtPavement} from './albert-area-review.js'
import {capPaves,noveMestoMarkings,capFrontMarkings,noveMestoParkingPavers,noveMestoIslands,noveMestoIslandBeds,noveMestoShrubs,fireFrontStreetRing,fireFrontPavingRing,fireFrontGrass,capRoadParkingIds,capAsphaltRing,noveMestoUnifiedRoadIds,noveMestoSouthFootwayId,noveMestoSouthFootwayEnd,noveMestoUnifiedPavement,noveMestoOuterCurb,noveMestoVerge} from './capkova-nove-mesto-review.js'
import {manNerPavedAprons,manNerParkingColors,manNerPavers} from './manesova-nerudova-review.js'
import {hasJirPavers,hasJirPavedAprons,drawHasJirPavilion} from './haska-jiraskova-review.js'
import {drawSchoolCrossingSteps,schoolHiddenWalkStrokes} from './school-crossing-steps.js'
import {drawKomConcreteBlocks,komBezPavers} from './komenskeho-bezrucova-review.js'
import {druzstevniKomTreeClear,druzstevniParkingVergeTrees,druzstevniEstateWalkIds} from './druzstevni-review.js'
import {albinaDruzstevniTreeClear} from './albina-review.js'
import {klasterBendMark,klasterStairsId,hillsideStairFaces} from './pod-klasterem-junction.js'
import {koupalisteClayCourts,koupalisteReviewedPaths,koupalisteLotMouth} from './u-koupaliste-review.js'
import {devatehoKvetnaRoadsideWalks} from './devateho-kvetna-review.js'
import {jevicskaRoadsideWalk} from './jevicska-town-review.js'
import {reviewWalks,reviewSurfaces,reviewHedges,reviewPlanting,reviewRuts,reviewLightRoadSpans} from './trebetin-review.js'
import {ctvrtkyWalk,ctvrtkySurfaces,ctvrtkyHedges,ctvrtkyPlanting} from './na-ctvrtkach.js'
import {trebetinskaSchoolWalk,trebetinskaSchoolYards,trebetinskaSchoolHedges,trebetinskaSchoolPlanting,trebetinskaSchoolCenterPaint} from './trebetinska-school-link.js'
import {trebetinskaWestWalk,trebetinskaWestYards,trebetinskaWestHedges,trebetinskaWestPlanting} from './trebetinska-west.js'
import {purkynovaHedges,purkynovaPlanting} from './purkynova-gardens.js'
import {purkynovaYardSurfaces} from './purkynova-yards.js'
import {purkynovaWest,purkynovaWalkPaint,purkynovaCenterPaint,purkynovaEastWalk} from './purkynova-west.js'
import {naKopeckuSurfaces} from './na-kopecku-infill.js'
import {naPozaruSurfaceIds} from './na-pozaru-infill.js'
import {ceskaKretinkaBridge,drawCeskaKretinkaParapet} from './ceska-west-bridge.js'
import {westStreetAuditTrees,westStreetPavedIds,kralovceCycleSurface} from './west-street-audit.js'
import {trebetinskaStreetTrees} from './trebetinska-front.js'
import {dopazCanopy,dopazForecourt,dopazInteriorAxes,shellCanopy,shellPoint,shellTrees,shellTotem,shellPrazskaPavement,shellForecourt,shellMouthFlares,shellInteriorAxes,shellNorthUnmarked,shellNorthExitSigns} from './prazska-front.js'
import {podlesiBankTrees} from './podlesi-front.js'
import {halasovaUnmarkedRoads} from './halasova-front.js'
import {paintNadrazniFence} from './nadrazni-front.js'
import {pruchodni,paintPruchodniParking} from './pruchodni-front.js'
import {paintPhotoMotif,photoSquareStar} from './photo-holiday-lights.js'
import {fireGardenTrees} from './fire-station.js'
import {valea,paintValeaTerrace,paintCourtRamp} from './castle-court.js'
import {halasovaRoad,halasovaRoadLevel,halasovaFoot,halasovaBankTrees,drawHalasovaBridges} from './halasova-bridges.js'
import {viaductBlockTrees,havelBrickLinks} from './viaduct-block.js'
import {westOfRailTrees} from './west-of-rail.js'
import {tyrsovaTrees} from './tyrsova-trees.js'
import {paintAfkApron} from './afk-front.js'
import {tyrsovaBayMarkings} from './tyrsova-centre.js'
import {drawTyrsovaCentre,tyrsovaBellLamp} from './tyrsova-centre-paint.js'
import {drawTyrsovaSouth} from './tyrsova-south.js'
import {schoolBayMarkings} from './school-parking.js'
import {drawWishingBell} from './wishing-bell.js'
import {drawDecemberScene} from './square-december-events.js'
import {westLampHead,delikasInteriorRoads,iceYardTrees,viaductWalkCurb,viaductPedestrianApron} from './west-square-layout.js'
import {paintDelikasBay,westSquareLamp,paintWestBayMarkings,westDelikasTerrace,paintKarlovPlanters,paintViaductFurniture,paintBednarSteps,paintDelikasSeating,paintWestBalisets,paintPivniceBankRail} from './west-square-furniture.js'
import {squareUnifiedWalkSurfaces} from './square-bridge-layout.js'
import {drawSquareBridges,drawSquareBankRail} from './square-bridges.js'
import {isSquareParkAnchor,isSquareRoadAnchor,squareRingLamp,squareRoadLamp,squareRenewalBins,paintSquareBin,paintSquarePlanters,squareSlatBench,squarePavingBands,paintSquareDryJets} from './square-renewal.js'
import {square679} from './square-679.js'
import {drawStreetGarlands} from './street-garlands.js'
import {drawHavelPaving,havelParkTree,isReplacedHavelParkTree} from './havel-bust.js'
import {yardGround} from './yard.js'
import {drawRiverTerrace} from './river-terrace.js'
import {number as standNumber} from './square-stops.js'
import {drawTyrsova,fieldAxes} from './tyrsova.js'
import {pitchMarkings} from './pitch-markings.js'
import {flowTracks,rippleSites} from './water-life.js'
import {forestStart} from './performance.js'
import {railDepthFaces} from './rail-depth.js'
import {cemeteryLayout,drawCemetery,drawCemeteryWall} from './cemetery.js'
import {railLift,viaduct,otherDecks,spans,roadId,stationBlend,riverBlend} from './bridge.js'
import {railPoint} from './rail.js'
import {random,along,bounds,intersects,inside,pointIn,clamp,TILT,terrainRing,bartovaChestnut,bartovaStairsId,squareParkingRow,squareParkingAngle,squareParkingBays,squareParkingStep,squareBaySkew,squareAccessPaths,squareAccessWidth,zusBoardCurb,zusBoardSidewalk} from './geo.js'
import {spruce,deciduous,lamp,snowman,nativity,decoratedCone} from './winter.js'
import {marketLamps,marketSnowmen,marketPines,marketStatue,marketCones} from './pedestrian-space.js'
import {mix} from './palette.js'
import {surface,artist} from './paint.js'
import {recreation} from './recreation.js'
import {drawSchoolGround} from './school-grounds.js'
import {drawPlaygroundSurfaces} from './playgrounds.js'
import {panel} from './oriented-props.js'
import {drawSurveyedSigns} from './bus-stop-design.js'
// Rasterize the very same opaque sprite geometry used for painting; light halos
// and ground shadows must not hide walkers. Store depth at the object's feet.
function spriteMask(a,x,y,H,draw,depthY){
 const left=Math.floor(x-H*.85-4),top=Math.floor(y-H*1.35-4)
 const w=Math.ceil(H*1.7+10),h=Math.ceil(H*1.45+10)
 if(w<1||h<1)return
 const canvas=surface(w,h),brush=artist(canvas,a.cam,{w,h,u:0,v:0,s:a.s,t:a.t},true)
 brush.glow=()=>{};brush.shadow=()=>{}
 brush.spark=(X,Y,R,col='#ffde75')=>brush.box(X-R*.55,Y-R*.55,R*1.14,R*1.14,col)
 draw(brush,x-left,y-top)
 const rgba=brush.c.getImageData(0,0,w,h).data
 ;(a.spriteMasks??=[]).push({left,top,w,h,y:depthY,rgba})
}
const foot=['path','footway','steps','track','cycleway','pedestrian','bridleway']
const mainRoad=l=>!foot.includes(l.k)&&!['service','platform','rail'].includes(l.k)
const reviewedNorthWalks=[purkynovaEastWalk,trebetinskaWestWalk,trebetinskaSchoolWalk,ctvrtkyWalk,...reviewWalks].map(o=>({...o,b:bounds(o.pts)}))
const purkynovaPlantedGround=[...purkynovaPlanting,...trebetinskaWestPlanting,...trebetinskaSchoolPlanting,...ctvrtkyPlanting,...reviewPlanting].map(o=>({...o,b:bounds(o.ring)}))
const purkynovaHedgePaint=[...purkynovaHedges,...trebetinskaWestHedges,...trebetinskaSchoolHedges,...ctvrtkyHedges,...reviewHedges].map(o=>({...o,b:bounds(o.pts),trace:terrainRing(o.pts,false)}))

const zoneOrder=['farmland','residential','industrial','cleared','meadow','park','garden','allotments','grass','cemetery','orchard','wood','scrub','school','hospital','parking','paved','bus_station','track','pitch','football','tennis','swimming_pool','water']
// Self-service fuel station: open canopy, red columns, blue fascia.
function prazskaFuel(a){
 const {point,poly,line,s,add,visible}=a,{center:[x,y],angle,halfWidth:W,halfDepth:D}=dopazCanopy
 const [u,v]=point(x,y);if(!visible(u,v,37*s))return
 const C=Math.cos(angle),S=Math.sin(angle)
 const base=a.cam.height(x,y)
 const p=(u,v,h=0)=>point(x+C*u-S*v,y+S*u+C*v,h,base)
 const rect=(u,v,w,d,h)=>[[u-w,v-d],[u+w,v-d],[u+w,v+d],[u-w,v+d]].map(([u,v])=>p(u,v,h))
 const block=(u,v,w,d,h,col,top)=>{
  const low=rect(u,v,w,d,0),high=rect(u,v,w,d,h)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(low[j][0]<low[i][0])poly([low[i],low[j],high[j],high[i]],col)}
  poly(high,top)
 }
 add(v,()=>{
  for(const u of [-5,0,5]){
   block(u,0,.20,.20,4.7,'#c63728','#ef5439')
   if(u!==0){block(u+.95,0,.55,.42,1.65,'#d53e2b','#1675bc');block(u+.95,0,.38,.44,1.05,'#344b61','#344b61')}
  }
  const low=rect(0,0,W,D,4.7),high=rect(0,0,W,D,5.15)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(low[j][0]<low[i][0])poly([low[i],low[j],high[j],high[i]],'#0875bd','#084c86',.1*s)}
  poly(high,'#b7c8d6','#126baa',.12*s)
  for(const u of [-4,0,4])line([p(u,-D,5.17),p(u,D,5.17)],'#859bad',.09*s)
 })
}
// Shell Pražská 1050/84b; canopy footprint and translucent strip from ČÚZK.
function shellFuel(a){
 const {point,poly,s,add,visible}=a,{center:[x,y],halfWidth:W,halfDepth:D}=shellCanopy
 const [u,v]=point(x,y);if(!visible(u,v,40*s))return
 const base=a.cam.height(x,y)
 const p=(u,v,h=0)=>point(...shellPoint(u,v),h,base)
 const rect=(u,v,w,d,h)=>[[u-w,v-d],[u+w,v-d],[u+w,v+d],[u-w,v+d]].map(([u,v])=>p(u,v,h))
 const block=(u,v,w,d,h,col,top)=>{
  const lo=rect(u,v,w,d,0),hi=rect(u,v,w,d,h)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(lo[j][0]<lo[i][0])poly([lo[i],lo[j],hi[j],hi[i]],col)}
  poly(hi,top)
 }
 add(v,()=>{
  for(const u of [-8,0,8])for(const v of [-4,4]){
   block(u,v,.24,.24,4.8,'#dedede','#f3f3f3')
   block(u+1,v,.65,.38,1.65,'#e5e5e5','#f5c52c')
  }
  const lo=rect(0,0,W,D,4.8),mid=rect(0,0,W,D,5.05),hi=rect(0,0,W,D,5.65)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(lo[j][0]<lo[i][0]){
   poly([lo[i],lo[j],mid[j],mid[i]],'#dc3027')
   poly([mid[i],mid[j],hi[j],hi[i]],'#f6c52d')
  }}
  poly(hi,'#d7e0e5','#f5f4ed',.12*s)
  const ridge=[p(0,-D,6.42),p(0,D,6.42)]
  poly([p(-1.7,-D,5.65),p(-1.7,D,5.65),ridge[1],ridge[0]],'#9baec1')
  poly([ridge[0],ridge[1],p(1.7,D,5.65),p(1.7,-D,5.65)],'#b8c9d6')
 })
}
function paintShellExitSigns(a){
 const {point,s,add,visible,line,poly}=a
 for(const [x,y] of shellNorthExitSigns){
  const [X,Y]=point(x,y);if(!visible(X,Y,7*s))continue
  const p=(u,z)=>point(x+.52*u,y+.854*u,z)
  add(Y,()=>{
   line([[X,Y],p(0,2.38)],'#949c9d',.09*s)
   const face=.854*a.cam.S+.52*a.cam.C>0
   poly(Array.from({length:16},(_,i)=>{const f=i*Math.PI/8;return p(.33*Math.cos(f),2.38+.33*Math.sin(f))}),face?'#c83228':'#888f90', '#d2d3cd',.045*s)
   if(face)poly([p(-.235,2.43),p(.235,2.43),p(.235,2.33),p(-.235,2.33)],'#fff8e9')
  })
 }
}
function paintShellTotem(a){
 const {point,poly,s,add,visible,c}=a,{position:[x,y],angle,width,depth,height}=shellTotem
 const [tx,ty]=point(x,y);if(!visible(tx,ty,16*s))return
 const C=Math.cos(angle),S=Math.sin(angle),base=a.cam.height(x,y)
 const p=(u,v,h)=>point(x+C*u-S*v,y+S*u+C*v,h,base)
 const w=width/2,d=depth/2
 const ends=[[-w,-d],[w,-d],[w,d],[-w,d]]
 add(ty,()=>{
  const lo=ends.map(([u,v])=>p(u,v,0)),hi=ends.map(([u,v])=>p(u,v,height))
  for(let i=0;i<4;i++){
   const j=(i+1)%4,[u,v]=ends[i]
   if(lo[j][0]>=lo[i][0])continue
   poly([lo[i],lo[j],hi[j],hi[i]],i%2?'#b9bdbe':'#f1f0e9')
   if(i%2)continue
   const face=(u1,u2,z1,z2)=>[p(u1,v,z1),p(u2,v,z1),p(u2,v,z2),p(u1,v,z2)]
   poly(face(-.64,.64,.65,4.35),'#292d2e')
   for(const z of [1.1,1.77,2.44,3.11]){
    poly(face(-.49,-.16,z,z+.28),'#e7e7e1')
    for(let k=0;k<4;k++)poly(face(-.03+k*.13,.05+k*.13,z,z+.20),'#f24935')
   }
   poly(face(-.6,.6,3.76,4.20),'#247158')
   const shape=[[-.54,5.50],[-.44,5.79],[-.22,5.96],[0,6.01],[.22,5.96],[.44,5.79],[.54,5.50],[.35,5.09],[.10,5.08],[0,4.99],[-.10,5.08],[-.35,5.09]]
   poly(shape.map(([u,z])=>p(u,v,z)),'#faca31','#cd362b',.10*s)
   c.strokeStyle='#cd362b';c.lineWidth=.07*s
   for(const [u,z] of [[-.36,5.64],[-.22,5.80],[0,5.87],[.22,5.80],[.36,5.64]]){
    c.beginPath();c.moveTo(...p(0,v,5.10));c.lineTo(...p(u,v,z));c.stroke()
   }
  }
  poly(hi,'#f8f6ec')
 })
}

// Two-bay touchless wash opposite Prazska 558/85; approximate footprint from street photo.
function prazskaWash(a,data){
 const {point,poly,line,s,add,visible,c}=a,x=58,y=-1393
 const C=.40,S=.916515
 // Road-facing edge sets one horizontal foundation, not a separate elevation for every corner.
 const world=(u,v)=>[x+C*u*1.35+S*v*1.25,y+S*u*1.35-C*v*1.25]
 // Find the nearest actual Pražská road segment rather than guessing a connection.
 let access=null,best=Infinity
 for(const l of data.lines.filter(l=>l.name==='Pražská'&&mainRoad(l)))for(let i=1;i<l.pts.length;i++){
  const A=l.pts[i-1],B=l.pts[i],dx=B[0]-A[0],dy=B[1]-A[1]
  const t=clamp(((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1),0,1)
  const q=[A[0]+t*dx,A[1]+t*dy],d=Math.hypot(q[0]-x,q[1]-y)
  if(d<best){best=d;access=q}
 }
 const base=a.cam.height(...world(0,-7.6))
 const p=(u,v,h=0)=>point(...world(u,v),h,base)
 const [X,Y]=p(0,0);if(!visible(X,Y,35*s))return
 const rect=(u,v,w,d,h=0)=>[p(u-w,v-d,h),p(u+w,v-d,h),p(u+w,v+d,h),p(u-w,v+d,h)]
 const block=(u,v,w,d,h,col,top)=>{
  const lo=rect(u,v,w,d),hi=rect(u,v,w,d,h)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(lo[j][0]<lo[i][0])poly([lo[i],lo[j],hi[j],hi[i]],col)}
  poly(hi,top)
 }
 // Keep the forecourt open towards the road, retaining wall uphill.
 add(Y,()=>{
  // Level the visible apron and join its rear edge to the uphill terrain.
  poly(rect(0,-1.2,8.2,6.4),'#777a7b')
  if(access&&best<75){
   const A=world(-4,-7.6),B=world(4,-7.6),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1
   const Q=[access[0]-dx/L*4,access[1]-dy/L*4],R=[access[0]+dx/L*4,access[1]+dy/L*4]
   poly([p(-4,-7.6),p(4,-7.6),point(...R),point(...Q)],'#777a7b')
  }
  const rear=[-8.2,8.2].map(u=>point(...world(u,5.2)))
  poly([p(-8.2,5.2),p(8.2,5.2),rear[1],rear[0]],'#929493','#777e82',.08*s)
  block(0,4.7,8,.35,1.1,'#929493','#b4b5b2')
  for(const u of [-7,0,7])for(const v of [-3.1,3.8])block(u,v,.18,.18,3.3,'#dc3b29','#ef6044')
  for(const u of [-7,0,7]){
   poly([p(u,-.2,.25),p(u,3.6,.25),p(u,3.6,2.85),p(u,-.2,2.85)],'#aab1b4','#777e82',.08*s)
  }
  block(0,2.7,.7,.45,2.25,'#555b60','#c4c6c7')
  for(const u of [-3.5,3.5]){
   line([p(u,-2.8,.03),p(u,3.2,.03)],'#555c60',.13*s)
   line([p(u,3.4,2.8),p(u,1.1,3.05),p(u,0,3.05)],'#c6c9ca',.1*s)
  }
  const lo=rect(0,.35,7.35,3.65,3.3),hi=rect(0,.35,7.35,3.65,3.85)
  for(let i=0;i<4;i++){const j=(i+1)%4;if(lo[j][0]<lo[i][0])poly([lo[i],lo[j],hi[j],hi[i]],i%2?'#e3422f':'#e2e4e3')}
  poly(hi,'#c7cdd0','#e4e6e5',.1*s)
  if(s>2.5){
   const A=p(-6.5,-3.31,3.57),B=p(6.5,-3.31,3.57)
   c.save();c.translate(...A);c.rotate(Math.atan2(B[1]-A[1],B[0]-A[0]));c.font='bold '+Math.max(3,.34*s)+'px sans-serif';c.fillStyle='#c93223';c.textBaseline='middle';c.fillText('BEZKONTAKTNÍ MYČKA',0,0,Math.hypot(B[0]-A[0],B[1]-A[1]));c.restore()
  }
 })
}
const joinedApronIds=new Set([...reviewSurfaces.filter(z=>z.joinRoads).map(z=>z.id),reservoirAccess.id])
const yardSurfaceIds=new Set([...naPozaruSurfaceIds,...[...naKopeckuSurfaces,...purkynovaYardSurfaces,...trebetinskaWestYards,...trebetinskaSchoolYards,...ctvrtkySurfaces,...reviewSurfaces].map(({id})=>id)])
export function ground(a,data,trees){
 prazskaFuel(a)
 shellFuel(a)
 paintShellTotem(a)
 paintShellExitSigns(a)
 prazskaWash(a,data)
 const {c,P,cam,point,s,w,h,poly,line,box,shadow,visible,add,glow,ellipse}=a
 const near=z=>intersects(a.bounds,z.b)
 const brick=mix('#b3856e',P.snow,.57+.12*a.t)
 const zones=data.zones.filter(near).sort((a,b)=>zoneOrder.indexOf(a.k)-zoneOrder.indexOf(b.k))
 const proj=([x,y])=>point(x,y)
 let planted=false
 const plantedGround=()=>{
  if(planted)return
  planted=true
  // Paint planted ground before street strokes; all paths and yards keep their existing paint.
  for(const {kind,ring,b} of purkynovaPlantedGround){
   if(!intersects(a.bounds,b))continue
   const projected=terrainRing(ring).map(proj)
   const colour=kind==='soil'?mix(P.stone,P.snow,.57):mix(P.leaf,P.snow,kind==='estate-verge'?.49:.76)
   poly(projected,colour,kind==='soil'?mix(P.stone,P.snow,.45):undefined,.08*s)
  }
 }
 for(const z of zones){
  if(joinedApronIds.has(z.id)||z.id===437497579)continue
  if(zoneOrder.indexOf(z.k)>=zoneOrder.indexOf('parking'))plantedGround()
  const k=z.k,wet=k==='water'||k==='swimming_pool',court=['pitch','football','tennis','track'].includes(k)
  const yardPaving=k==='paved'&&yardSurfaceIds.has(z.id)
  const col=z.id===reservoirWalkway.id?mix('#a4a29b',P.snow,.32):z.id===shellForecourt.id?P.road:yardPaving?mix('#a99d90',P.snow,.30+.12*a.t):z.id===47198367?P.snow:wet?P.water:k==='wood'?P.wood+'ba':koupalisteClayCourts.has(z.id)&&k==='tennis'?mix('#ab6b49',P.snow,.30+.32*a.t):court?P.park:k==='bus_station'?P.road:k==='parking'?(z.id===zbonekTruckRest.id?P.road:capRoadParkingIds.has(z.id)||z.id===437497579?P.road:manNerParkingColors.has(z.id)?manNerParkingColors.get(z.id)==='road'?P.road:mix(manNerParkingColors.get(z.id)==='brick'?'#ad7468':'#969795',P.snow,.44):z.unmarked?mix('#95897b',P.snow,.49):P.pave):k==='paved'?(z.id===dopazForecourt.id||westStreetPavedIds.has(z.id))?mix(P.road,P.snow,.24):mix(P.pave,P.snow,.66):k==='cleared'?mix(P.stone,P.snow,.66):k==='residential'?P.snow+'3e':k==='farmland'?P.field+'75':k==='industrial'?P.stone+'56':P.park+'95'
  c.beginPath()
  for(let ring of z.rings){
   let f=true
   for(const [x,y] of ring){let [X,Y]=point(x,y);if(f)c.moveTo(X,Y);else c.lineTo(X,Y);f=false}
   c.closePath()
  }
  c.fillStyle=col;c.fill('evenodd')
  if(yardPaving){c.lineWidth=Math.max(.16*s,.65);c.strokeStyle=mix('#726b63',P.snow,.42);c.stroke()}
  if(wet||court&&z.id!==47198367||k==='parking'&&z.id!==reservoirFacility.parkingId&&!capRoadParkingIds.has(z.id)||k==='farmland'){
   c.lineWidth=wet?Math.max(s*.83,1):Math.max(s*.22,.6);c.strokeStyle=wet?P.ice:court?P.bright:P.shade+'60';c.stroke()
  }
  if(wet){
   c.save();c.clip('evenodd')
   const r=random(z.id)
   for(let j=0;j<Math.min(2600,Math.abs((z.b[2]-z.b[0])*(z.b[3]-z.b[1]))*s);j++){
    let X=r()*w,Y=r()*h,L=1+r()*s*2
    box(X,Y,L,.6,r()>.5?P.water2+'ad':P.deep+'96')
   }
   c.restore()
   if(k==='water')a.water.ripples.push(...rippleSites(z,a))
  }
  if(z.id===47198367){drawTyrsova(a,z);continue}
  if(court&&s>.6){
   const marks=pitchMarkings(k,z.rings[0])
   if(marks){
    // Preserve the actual polygon boundary, including irregular school courts.
    c.save();c.beginPath()
    for(const ring of z.rings){
     ring.forEach((p,i)=>{const [x,y]=proj(p);if(i)c.lineTo(x,y);else c.moveTo(x,y)})
     c.closePath()
    }
    c.clip('evenodd')
    const chalk=Math.max(.6,s*.13)
    line(marks.halfway.map(proj),P.bright,chalk)
    if(marks.circle)line(marks.circle.map(proj),P.bright,chalk)
    c.restore()
   }
  }
 }
 if(intersects(a.bounds,[9,-126,55,-78]))poly(terrainRing(albertCourtPavement).map(proj),mix('#a9a69c',P.snow,.45))
 const burial=data.zones.find(z=>z.id===47198373)
 if(burial&&near(burial))drawCemetery(a,data,burial)
 if(visible(...point(743,205),32*s))paintPruchodniParking(a,zones.find(z=>z.id===pruchodni.parking))
 drawSchoolGround(a,data)
 drawPlaygroundSurfaces(a)
 recreation(a,data)
 if(intersects(a.bounds,[99,62,185,151])){
  // Wide apron against the neighbouring wall, with a triangular lawn to the east.
  const pad=(pts,col)=>poly(pts.map(proj),col,P.stone,.12*s)
  pad([[127.6,127.2],[138.6,130.4],[141.4,130.6],[140.2,134.8],[123,138],[121.1,136.6],[124,126.2]],mix(P.park,P.snow,.32))
  pad([[130.2,102],[133.6,91.8],[149.8,96.3],[146.8,109],[143.6,113.4],[132.4,110.2],[127.6,111]],mix(P.road,P.pave,.42))
  pad([[114,96.9],[119,80],[135,84],[130.2,102]],P.park)
  if(s>1){
   for(let j=0;j<3;j++){
    const x=121+j*3.55,y=98+j*1.03
    for(let i=0;i<6;i++){
     const u=x+i*.35,v=y-i*1.19
     line([[u,v],[u+2.55,v+.73]].map(proj),'#875f45',.42*s)
    }
   }
  }
 }
 if(s>.66&&intersects(a.bounds,[120,60,185,146]))for(const [x,y,h,pine] of fireGardenTrees){
  const [u,v]=point(x,y),H=h*s,seed=Math.round(x*391+y*31)
  if(!visible(u,v,H))continue
  const paint=pine?spruce:deciduous
  spriteMask(a,u,v,H,(brush,X,Y)=>paint(brush,X,Y,H,seed),a.depthY(x,y))
  ellipse(u,v,H*.33,H*.14,P.shadow+'53')
  add(v,()=>paint(a,u,v,H,seed))
 }
 if(intersects(a.bounds,[-68,103,-5,157])){
  const pad=(x,y,w,d,col)=>poly([[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(proj),col,P.stone,.12*s)
  const path=ps=>line(ps.map(proj),mix(P.pave,P.snow,.36),1.45*s)
  poly([[-34,125.9],[-10,126.3],[-7,125],[-7,129],[-24,131],[-24,129],[-34,129]].map(proj),'#83a7a0',P.pave,.42*s)
  path([[-42,123],[-42,139],[-43,140],[-47,140],[-48,139],[-48,134],[-47,133],[-42,132],[-24,131]])
  pad(-26,133,14,6,'#cec9b6')
  for(const [x,y] of [[-48,117],[-51,121]]){
   pad(x,y,3.5,4,'#edb746')
   line([[x,y],[x+3.5,y+4]].map(proj),'#ffe090',.16*s)
  }
  for(const [x,y] of [[-37,137],[-56,146]]){
   poly(Array.from({length:16},(_,i)=>point(x+3.8*Math.cos(i*Math.PI/8),y+3.6*Math.sin(i*Math.PI/8))),'#dcc399',P.pave,.2*s)
   if(s<.9)continue
   const pt=(dx,dy,z)=>point(x+dx,y+dy,z)
   add(pt(0,0,0)[1],()=>{
    for(const d of [-1,1])line([pt(d*1.6,-.9,0),pt(d*1.6,0,2.4),pt(d*1.6,.9,0)],'#98502a',.19*s)
    line([pt(-1.6,0,2.4),pt(1.6,0,2.4)],'#cd482e',.23*s)
    for(const d of [-.5,.5])line([pt(d,0,2.4),pt(d,0,.54)],P.ink,.07*s)
    line([pt(-.56,0,.54),pt(.56,0,.54)],'#ed9c26',.33*s)
   })
  }
  for(const y of [142,144])line([[-46,y],[-44,y]].map(proj),'#9d5736',.48*s)
  for(const ps of [[[-65,107],[-63,154],[-36,155]], [[-8,130],[-8,141],[-32,141]]]){
   line(ps.map(proj),'#416556',.86*s)
   line(ps.map(proj),P.snow,.34*s)
  }
 }
 yardGround(a)
 const lines=data.lines.filter(near).map(l=>{
  if(l.k==='rail'){
   const n=Math.max(1,Math.ceil(l.len/(s>1?2:6)))
   return {...l,path:Array.from({length:n+1},(_,i)=>point(...railPoint(l,l.len*i/n,0,cam.height),329))}
  }
  let pts=[]
  const project=(x,y)=>point(x,y,l.k==='rail'?railLift(x,y):0,l.id===halasovaRoad.id?(halasovaRoadLevel(cam.height,x,y)??cam.height(x,y)):(zastavkyRoadLevel(cam.height,x,y,l.id)??undefined))
  for(let i=1;i<l.pts.length;i++){
   let A=l.pts[i-1],B=l.pts[i],n=Math.min(300,Math.max(1,Math.ceil((l.d[i]-l.d[i-1])/(l.id===halasovaRoad.id?1:s>1?4:12))))
   for(let j=0;j<n;j++){let t=j/n;pts.push(project(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t))}
  }
  pts.push(project(...l.pts.at(-1)))
  const ringPath=ring=>(s>1?terrainRing(ring):ring).map(proj)
  const shellPavement=shellPrazskaPavement(l)
  return {...l,path:pts,walkPavers:!!l.walkPavers||l.id===jevicskaRoadsideWalk,gravelWalk:devatehoKvetnaRoadsideWalks.has(l.id)||koupalisteReviewedPaths.has(l.id),shellPavement:!!shellPavement,surface:shellPavement?[[ringPath(shellPavement)]]:l.pavement?.map(rings=>rings.map(ringPath)),
   masks:l.cutouts?.map(b=>b.rings.map(ringPath))}
 })
 const at=(l,dist,side=0)=>{
  if(l.k==='rail')return point(...railPoint(l,dist,side,cam.height),329)
  let [x,y,dx,dy]=along(l,dist)
  if(l.profile){
   const t=clamp(dist/l.len,0,1)*(l.profile.length-1),i=Math.min(l.profile.length-2,Math.floor(t)),f=t-i
   const A=l.profile[i],B=l.profile[i+1],u=A[0]+(B[0]-A[0])*f,v=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f
   const L=Math.hypot(B[0]-A[0],B[1]-A[1])||1
   return point(u-(B[1]-A[1])/L*side,v+(B[0]-A[0])/L*side,z,329)
  }
  const X=x-dy*side,Y=y+dx*side
  return point(X,Y,l.k==='rail'?railLift(x,y):0,l.id===halasovaRoad.id?(halasovaRoadLevel(cam.height,X,Y)??cam.height(X,Y)):(zastavkyRoadLevel(cam.height,X,Y,l.id)??undefined))
 }
 const water=lines.filter(l=>!l.buried).filter(l=>['stream','river','canal'].includes(l.k))
 const details=data.transport||{roadJoins:[],waterJoins:[],crossings:[],zebras:[]}
 // Waterway centrelines continue below reservoirs. Clip these channel strokes
 // to the land so that the surface is continuous even at the dam.
 const lakes=zones.filter(z=>z.k==='water')
 if(lakes.length){
  c.save();c.beginPath();c.rect(0,0,w,h)
  for(const z of lakes)for(const ring of z.rings){
   c.moveTo(...proj(ring[0]))
   for(let j=1;j<ring.length;j++)c.lineTo(...proj(ring[j]))
   c.closePath()
  }
  c.clip('evenodd')
 }
 // Draw each bank/surface pass for the entire network before the next.
 const waterLinks=details.waterJoins.filter(j=>!j.l.buried&&!j.other.buried&&intersects(a.bounds,j.bounds))
 for(const [color,extra,factor] of [[P.snow,2.7,1],[P.edge,1.15,1],[P.ice,.5,1],[P.deep,0,1],[P.water,0,.81]]){
  for(const l of water)line(l.path,color,(l.w*factor+extra)*s)
  for(const j of waterLinks){
   const W=Math.min(j.l.w,j.other.w)
   line([proj(j.a),proj(j.b)],color,(W*factor+extra)*s)
  }
 }
 // Subtle static texture lies along the channel, not along screen axes.
 for(const l of water){
  a.water.flows.push(...flowTracks(l,a,lakes))
  if(l.k!=='river'||s<.65)continue
  const r=random(l.id)
  for(let d=0;d<l.len;d+=Math.max(3,5/s)){
   const side=(r()-.5)*l.w*.55,L=.45+r()*1.25
   const A=at(l,Math.max(0,d-L/2),side),B=at(l,Math.min(l.len,d+L/2),side)
   if(visible(...A,4*s))line([A,B],r()>.2?P.water2+'70':P.deep+'70',Math.max(.45,.11*s))
  }
 }
 if(lakes.length)c.restore()
 const dry=lines.filter(l=>!l.buried&&!water.includes(l)&&!['wall','row'].includes(l.k)&&(!foot.includes(l.k)||s>.34))
 // Paths are already projected. Undo vertical foreshortening for the
 // centreline while stroking, so the pen has the same tilt as the ground.
 const streetLine=(path,color,width,dash)=>{
  c.save()
  c.scale(1,TILT)
  c.beginPath()
  for(const [x,y] of path)c.lineTo(x,y/TILT)
  c.strokeStyle=color;c.lineWidth=Math.max(.35,width)
  if(dash)c.setLineDash(dash)
  c.stroke();c.restore()
 }
 const ringsPath=rings=>{
  for(const ring of rings){
   c.moveTo(...ring[0])
   for(let i=1;i<ring.length;i++)c.lineTo(...ring[i])
   c.closePath()
  }
 }
 const road=(l,pass)=>{
  if(!l.masks)return paintRoad(l,pass)
  c.save()
  for(const rings of l.masks){
   c.beginPath();c.rect(0,0,w,h);ringsPath(rings);c.clip('evenodd')
  }
  paintRoad(l,pass)
  c.restore()
 }
 plantedGround()
 const walkPavers=mix(P.pave,P.snow,.66),roadsideWalk=mix('#a59e8f',P.snow,.49)
 const purkynovaRoad=lines.find(l=>l.id===purkynovaWest.road)
 const paintRoad=(l,pass)=>{
  if(l.tunnel)return
  if(noveMestoUnifiedRoadIds.has(l.id)||albertOldFactoryLoop.has(l.id))return
  if(l.id===noveMestoSouthFootwayId){
   const pts=[...l.pts.filter(p=>p[1]>noveMestoSouthFootwayEnd[1]),noveMestoSouthFootwayEnd]
   if(pts.length>1)streetLine(terrainRing(pts,false).map(proj),pass===0?P.edge:P.road,(l.w+(pass===0?.22:0))*s)
   return
  }
  const path=l.path,k=l.k,W=l.w*s,rail=k==='rail',walk=foot.includes(k),major=l.w>=6.3&&!halasovaUnmarkedRoads.has(l.id)
  const stroke=rail||k==='platform'?line:streetLine
  const markBorovaEdge=()=>{
   if(s<1.05||![503949221,503949222,39116458,39578245].includes(l.id))return
   const from=l.id===39116458?7:l.id===39578245?Math.max(0,l.len-30):0
   const to=l.id===39116458?Math.min(l.len,67):l.id===503949221?l.len-7:l.len
   if(to<=from)return
   const n=Math.max(2,Math.ceil((to-from)/2))
   for(const side of [-.42,.42])stroke(Array.from({length:n+1},(_,i)=>at(l,from+(to-from)*i/n,side*l.w)),P.snow+'dd',.16*s)
  }
  const markCenter=()=>{
   if(l.id===podBridge)return
   const reach=trebetinskaSchoolCenterPaint(l)??purkynovaCenterPaint(l)
   if(reach===null||reach.length>1)stroke(reach===null?path:terrainRing(reach,false).map(proj),P.snow+'b0',.18*s,[2.8*s,3.8*s])
  }
  if(l.id===1325496506||l.id===halasovaFoot.id||spans.includes(l.id)||squareUnifiedWalkSurfaces.has(l.id)||schoolHiddenWalkStrokes.has(l.id)||delikasInteriorRoads.has(l.id)||dopazInteriorAxes.has(l.id)||shellInteriorAxes.has(l.id))return
  if(l.surface){
   if(l.shellPavement&&pass===0)return
   for(const rings of l.surface){
    c.beginPath();ringsPath(rings)
    if(l.id===-113989789||l.id===1168439642){
     if(pass===0){c.lineWidth=.25*s;c.strokeStyle=P.stone;c.stroke()}
     else{c.fillStyle=P.road;c.fill()}
     continue
    }
    if(pass===0){c.strokeStyle=P.edge;c.lineWidth=.22*s;c.stroke()}
    else{
     c.fillStyle=havelBrickLinks.has(l.id)?brick:(k==='service'&&!lhoAsphaltRoads.has(l.id)&&!novChAsphaltRoads.has(l.id))||['paving_stones','sett','gravel'].includes(l.detail?.[1])?P.pave:P.road
     c.fill('evenodd')
     if(major&&s>1){c.save();c.clip('evenodd');markCenter();markBorovaEdge();c.restore()}
    }
   }
   return
  }
  if(k==='platform'){
   if(s<.5)return
   if(pass===0){stroke(path,P.edge,W+.4*s);return}
   const side=sign=>l.pts.map((_,i)=>at(l,l.d[i],sign*l.w*.5))
   stroke(path,P.stone,W);stroke(path,mix(P.pave,P.snow,.32),W*.84)
   if(s>.85){
    for(const sign of [-1,1]){
     line(side(sign),P.wall,.23*s)
     line(l.pts.map((_,i)=>at(l,l.d[i],sign*l.w*.36)),'#d7bd76',.14*s)
    }
    for(let d=2;d<l.len-1;d+=3.8)line([at(l,d,-l.w*.3),at(l,d,l.w*.3)],P.shade+'65',.08*s)
   }
   return
  }
  if(pass===0){
   if(l.bridge){c.lineCap='butt';stroke(path,P.dark,W+(rail?2.1:.62)*s)}
   if(rail)stroke(path,P.edge,W+2.1*s)
   else if(walk)stroke(path,P.shade+'ba',W+.22*s)
   else stroke(path,P.edge,W+.26*s)
   c.lineCap='round'
   return
  }
  if(rail){
   stroke(path,P.stone,W)
   if(s<=1.3){stroke(path,P.dark,W*.59);stroke(path,P.shade,W*.48);stroke(path,P.edge,W*.38)}
  }else if(walk){
   stroke(path,l.id===1168442912?mix('#a4a39e',P.snow,.30):l.bridge?P.wall:(klevetovGravelRoads.has(l.id)||babGravelRoads.has(l.id))?mix(P.road,P.snow,.46):k==='track'?P.pave:havelBrickLinks.has(l.id)?brick:l.gravelWalk?roadsideWalk:(druzstevniEstateWalkIds.has(l.id)||komBezPavers.has(l.id)||hasJirPavers.has(l.id)||manNerPavers.has(l.id))?mix(P.pave,P.snow,.30):l.walkPavers?walkPavers:P.snow,W)
   const purkynova=purkynovaWalkPaint(l,purkynovaRoad)
   if(purkynova.length>1)stroke(terrainRing(purkynova,false).map(proj),mix(P.pave,P.snow,.30),W)
   if(k==='steps'){
    if(l.id===klasterStairsId&&s>.9){
     // The existing slope-linked stairway is a sequence of actual horizontal
     // treads and short vertical risers, not a dashed ramp.
     const faces=hillsideStairFaces(l,cam.height).map(f=>({...f,pp:f.vertices.map(([x,y,z])=>point(x,y,0,z))}))
     faces.sort((a,b)=>a.pp.reduce((t,p)=>t+p[1],0)-b.pp.reduce((t,p)=>t+p[1],0))
     for(const f of faces)poly(f.pp,f.kind==='tread'?mix(P.pave,P.snow,.32):mix(P.stone,P.shade,.24),P.shade,Math.max(.35,.07*s))
    }else if(l.id!==klasterStairsId)stroke(path,P.shade,W,[.18*s,.42*s])
   }
   if(l.id===kralovceCycleSurface.id&&k==='cycleway'){
    const end=Math.min(l.len,kralovceCycleSurface.length),n=Math.max(2,Math.ceil(end/2))
    // Only the surveyed paved reach changes colour; use the existing route and width.
    stroke(Array.from({length:n+1},(_,i)=>at(l,end*i/n)),mix(P.road,P.snow,.66),W)
   }
  }else{
   stroke(path,havelBrickLinks.has(l.id)?brick:(klevetovGravelRoads.has(l.id)||babGravelRoads.has(l.id))?mix(P.road,P.snow,.46):(k==='service'&&!lhoAsphaltRoads.has(l.id)&&!novChAsphaltRoads.has(l.id))||zastChalZahrPavedRoads.has(l.id)||zbonekGravelRoads.has(l.id)||['paving_stones','sett','gravel'].includes(l.detail?.[1])?P.pave:P.road,W)
   if(major&&s>1){markCenter();markBorovaEdge()}
   if(major&&s>2){for(let side of [-.32,.32]){
    const p=l.pts.map((_,i)=>at(l,l.d[i],side*l.w))
    stroke(p,P.edge+'4d',.25*s)
   }}
  }
  if(s>1&&smrEdgeRoads.has(l.id)){
   const pts=l.pts
   for(let j=1;j<pts.length;j++){
    if(Math.max(pts[j][1],pts[j-1][1])<(l.id===490650833?-6670:-5680)||Math.min(pts[j][1],pts[j-1][1])>-4430)continue
    for(const sign of [-1,1])stroke([at(l,l.d[j-1],sign*(l.w*.5-.09)),at(l,l.d[j],sign*(l.w*.5-.09))],P.snow+'dd',.13*s)
   }
  }
  if(l.id===podBridge&&s>.6){
   for(const sign of [-1,1]){
    const path=l.pts.map((_,i)=>at(l,l.d[i],sign*(l.w*.5-.55)))
    stroke(path,mix(P.pave,P.snow,.33),1.08*s)
    const rails=[],bottom=[]
    const n=Math.ceil(l.len/.24)
    for(let i=0;i<=n;i++){const [x,y]=at(l,l.len*i/n,sign*(l.w*.5-.04));rails.push([x,y-1.10*s]);bottom.push([x,y-.12*s]);line([[x,y-.12*s],[x,y-1.10*s]],'#315b9a',.085*s)}
    line(rails,'#315b9a',.20*s);line(bottom,'#315b9a',.13*s)
   }
  }else if(l.bridge&&s>.9&&details.guardedBridges?.has(l.id)&&![147029247,1041220273].includes(l.id)){
   for(let sign of [-1,1]){
    let pts=[]
    for(let j=0;j<=l.len+.8;j+=1.3){
     const [x,y]=at(l,j,sign*(l.w*.5+.35))
     line([[x,y],[x,y-s*1.16]],P.ink,.21*s);pts.push([x,y-s*1.16])
    }
    if(pts.length>1){line(pts,P.ink,.39*s);line(pts.map(([x,y])=>[x,y-s*.12]),P.snow,.16*s)}

   }
  }
 }
 // Draw the embankment below both track beds.
 for(const l of dry)if(l.k==='rail'&&!l.bridge){
  for(let j=1;j<l.path.length;j++){
   const A=l.path[j-1],B=l.path[j]
   const [x,y]=point(-215,-56)
   if(Math.hypot(A[0]-x,A[1]-y)>s*96)continue
   const D=cam.inverse((A[0]-a.ox)/s,(A[1]-a.oy)/s)
   const R=railLift(...D)
   if(R>.1)line([A,B],P.stone,4.1*s+R*s*.43)
  }
 }
 const roadLinks=details.roadJoins.filter(j=>!albertOldFactoryLoop.has(j.l.id)&&!albertOldFactoryLoop.has(j.other.id)&&!noveMestoUnifiedRoadIds.has(j.l.id)&&!noveMestoUnifiedRoadIds.has(j.other.id)&&!((j.l.id===noveMestoSouthFootwayId||j.other.id===noveMestoSouthFootwayId)&&Math.min(j.a[1],j.b[1])<218)&&intersects(a.bounds,j.bounds)&&!squareUnifiedWalkSurfaces.has(j.l.id)&&!squareUnifiedWalkSurfaces.has(j.other.id)&&!schoolHiddenWalkStrokes.has(j.l.id)&&!schoolHiddenWalkStrokes.has(j.other.id)&&!delikasInteriorRoads.has(j.l.id)&&!delikasInteriorRoads.has(j.other.id)&&!dopazInteriorAxes.has(j.l.id)&&!dopazInteriorAxes.has(j.other.id)&&!shellInteriorAxes.has(j.l.id)&&!shellInteriorAxes.has(j.other.id))
 const roadColor=l=>havelBrickLinks.has(l.id)?brick:(klevetovGravelRoads.has(l.id)||babGravelRoads.has(l.id))?mix(P.road,P.snow,.46):foot.includes(l.k)?l.bridge?P.wall:l.k==='track'?P.pave:l.gravelWalk?roadsideWalk:(druzstevniEstateWalkIds.has(l.id)||komBezPavers.has(l.id)||hasJirPavers.has(l.id)||manNerPavers.has(l.id))?mix(P.pave,P.snow,.30):l.walkPavers?walkPavers:P.snow:(l.k==='service'&&!lhoAsphaltRoads.has(l.id)&&!novChAsphaltRoads.has(l.id))||zastChalZahrPavedRoads.has(l.id)||zbonekGravelRoads.has(l.id)||klevetovGravelRoads.has(l.id)||['paving_stones','sett','gravel'].includes(l.detail?.[1])?P.pave:P.road
 paintAfkApron(a)
 if(intersects(a.bounds,[66,125,109,149]))poly(terrainRing(fireFrontStreetRing).map(proj),P.road)
 if(intersects(a.bounds,[43,26,54,115]))poly(terrainRing(capAsphaltRing).map(proj),P.road)
 for(let bridge of [0,1]){
  if(bridge){drawSquareBridges(a,dry,false);drawZastavkyBridge(a,dry,false)}
  const list=dry.filter(l=>l.bridge===bridge)
  const links=roadLinks.filter(j=>j.l.bridge===bridge&&(!foot.includes(j.l.k)||s>.34)&&(!foot.includes(j.other.k)||s>.34)&&Math.hypot(j.a[0]-j.b[0],j.a[1]-j.b[1])>.18)
  for(const l of list)road(l,0)
  for(const j of links)streetLine([proj(j.a),proj(j.b)],P.edge,(Math.min(j.l.w,j.other.w)+.26)*s)
  for(const l of list.filter(l=>foot.includes(l.k)))road(l,1)
  for(const l of list.filter(l=>l.k==='service'||l.k==='platform'))road(l,1)
  for(const j of links){
   const narrow=j.l.w<=j.other.w?j.l:j.other
   c.lineCap='butt';streetLine([proj(j.a),proj(j.b)],roadColor(narrow),Math.min(j.l.w,j.other.w)*s);c.lineCap='round'
  }
  // Excavate and detail the underpass after its surface footways, but
  // before the real carriageway. The same road renderer then occludes
  // depressed faces at every interpolated camera orientation.
  if(!bridge&&intersects(a.bounds,[155,-34,216,-4])){
   paintCenterRoadFixes(a,"underpass",list.filter(mainRoad))
   // Restore the exact road curb/edge strokes as well as the road fill.
   // Redraw just the adjacent carriageways/roundabout segment.
   for(const l of list.filter(l=>[784325667,1370663845,1582479119,1582479120].includes(l.id)))road(l,0)
  }
  for(const l of list.filter(mainRoad).sort((a,b)=>a.w-b.w))road(l,1)
  if(!bridge)paintCenterRoadFixes(a,"surfaces")
  if(!bridge&&intersects(a.bounds,[-167,-1812,-93,-1721]))for(const ring of shellMouthFlares)poly(terrainRing(ring).map(proj),P.road)
  // One fill across the joined apron erases interior road strokes, not the route graph.
  if(!bridge)for(const z of zones)if(joinedApronIds.has(z.id)){
   const tone=z.id===-173215||hasJirPavedAprons.has(z.id)||manNerPavedAprons.has(z.id)||straniPavedAprons.has(z.id)||capPaves.has(z.id)||albertAreaPaves.has(z.id)||brnBrahmPaves.has(z.id)||zbonekPaves.has(z.id)||klevetovPaves.has(z.id)||martHajPaves.has(z.id)||bartKostelPaves.has(z.id)||zastChalZahrPaves.has(z.id)||kroupVysluniPaves.has(z.id)||borSlatPaves.has(z.id)||mezPaves.has(z.id)||lhoKnePaves.has(z.id)||zabPaves.has(z.id)||jasPaves.has(z.id)||novChPaved.has(z.id)||kochPaves.has(z.id)||kladPaves.has(z.id)||kladEastPaves.has(z.id)||podPaves.has(z.id)||babPaves.has(z.id)||smrSouthPaves.has(z.id)||smrNorthPaves.has(z.id)?P.pave:z.id===koupalisteLotMouth?mix('#95897b',P.snow,.49):z.k==='cleared'?mix('#b4a58c',P.snow,.48):P.road
   for(const ring of z.rings)poly(terrainRing(ring).map(proj),tone)
  }
  if(!bridge&&intersects(a.bounds,[74,126,105,143])){
   poly(terrainRing(fireFrontPavingRing).map(proj),mix(P.pave,P.snow,.36))
   poly(terrainRing(fireFrontGrass).map(proj),mix(P.leaf,P.snow,.42),mix(P.pave,P.snow,.35),.22*s)
  }
  if(!bridge&&intersects(a.bounds,[69,139,145,217])){
   poly(terrainRing(noveMestoVerge).map(proj),mix(P.leaf,P.snow,.66))
   poly(terrainRing(noveMestoUnifiedPavement).map(proj),P.road)
   // The curb only follows the real outside edge, never the join seams.
   line(terrainRing(noveMestoUnifiedPavement.slice(18),false).map(proj),mix(P.edge,P.snow,.30),.15*s)

   for(const ring of noveMestoParkingPavers)poly(terrainRing(ring).map(proj),mix(P.pave,P.snow,.43))
   line(terrainRing(noveMestoOuterCurb,false).map(proj),mix(P.edge,P.snow,.25),.19*s)
   for(const ring of noveMestoIslandBeds)poly(terrainRing(ring).map(proj),mix(P.pave,P.snow,.32),mix(P.edge,P.snow,.25),Math.max(.7,.29*s))
   for(const ring of noveMestoIslands)poly(terrainRing(ring).map(proj),mix(P.leaf,P.snow,.43))
   for(const [x,y,r] of noveMestoShrubs){const p=point(x,y);ellipse(p[0],p[1],r*s,r*s*.55,mix(P.leaf,P.snow,.26))}
  }
  if(!bridge&&intersects(a.bounds,[55,-126,73,-62])){
   poly(terrainRing(albertParkingPavers).map(proj),mix('#a9a09a',P.snow,.5))
   for(const pts of albertPaverDividers)line(terrainRing(pts,false).map(proj),mix('#ad756a',P.snow,.40),.28*s)
   for(const z of albertWestParking){
    poly(terrainRing(z.ring).map(proj),mix('#aa9c99',P.snow,.48))
    for(const [x,y] of z.bays)for(const d of [-2.7,2.7])line([[z.ring[0][0],y+d],[z.ring[1][0],y+d]].map(proj),mix(P.snow,'#ffffff',.4),.15*s)
   }
  }
  // Follow the surveyed through bend instead of leaving a sharp T-shaped
  // centre mark at Komenského / Zámecká.
  if(!bridge&&s>1&&intersects(a.bounds,[313,357,344,384]))
   streetLine(terrainRing(klasterBendMark,false).map(proj),P.snow+'b0',.18*s,[2.8*s,3.8*s])
  // The light, compacted service surfaces here are full-width, not two ruts.
  for(const l of list){
   const q=reviewLightRoadSpans.get(l.id)
   if(!q)continue
   const steps=Math.max(2,Math.ceil((q.to-q.from)/2.3))
   streetLine(Array.from({length:steps+1},(_,i)=>at(l,q.from+(q.to-q.from)*i/steps)),mix(P.pave,'#b4a58c',.48),l.w*s)
  }
  // The mapped axes and junctions are unchanged; show only the observed unpaved reaches.
  for(const l of list){
   const r=reviewRuts.get(l.id)
   if(!r)continue
   const n=Math.max(2,Math.ceil((r.to-r.from)/2)),offset=Math.min(l.w*.25,.74)
   const part=side=>Array.from({length:n+1},(_,i)=>at(l,r.from+(r.to-r.from)*i/n,side))
   streetLine(part(0),mix(P.leaf,P.snow,.72),(l.w+.25)*s)
   for(const side of [-offset,offset])streetLine(part(side),mix('#a69b83',P.snow,.36),.59*s)
  }
  for(const l of list.filter(l=>l.k==='rail'))road(l,1)
  if(bridge){drawSquareBridges(a,dry,true);drawZastavkyBridge(a,dry,true)}
 }
 paintCenterRoadFixes(a,"markings")
 drawPodBusMarking(a)
 drawSmrCourt(a)
 if(visible(...point(302,408),58*s))paintValeaTerrace(a,data.buildings.find(b=>b.id===valea.id))
 paintCourtRamp(a)
 drawHalasovaBridges(a,lines)
 drawCeskaKretinkaParapet(a,lines.find(l=>l.id===ceskaKretinkaBridge.id))
 if(s>.58)for(const {b,pts,width:W,style} of reviewedNorthWalks){
  if(!intersects(a.bounds,b))continue
  const path=terrainRing(pts,false).map(proj),width=W*s
  if(style==='tire'){streetLine(path,mix('#8f7a5d',P.snow,.30),width);continue}
  streetLine(path,mix(P.edge,P.snow,.40),width+.23*s)
  streetLine(path,mix(P.pave,P.snow,.30),width)
 }
 drawKomConcreteBlocks(a)
 drawSchoolCrossingSteps(a,data)
 drawHasJirPavilion(a)
 drawTyrsovaSouth(a)
 drawTyrsovaCentre(a)
 paintWestBayMarkings(a)
 paintWestBalisets(a)
 paintPivniceBankRail(a)
 westDelikasTerrace(a)
 paintKarlovPlanters(a)
 paintViaductFurniture(a)
 paintBednarSteps(a)
 paintDelikasSeating(a)
 if(intersects(a.bounds,[-213,-54,-120,-8])&&data.zones.some(z=>z.id===69728111)){
  // Fill the narrow gap between the OSM road stroke and the curb at the west approach.
  const west=zusBoardCurb.slice(0,3)
  poly(terrainRing([...west,[-195,-44],[-205,-47.7],[-212,-51.1]]).map(proj),P.road)
  poly(terrainRing(zusBoardSidewalk).map(proj),mix(P.pave,P.snow,.77))
  line(terrainRing(zusBoardCurb,false).map(proj),mix(P.edge,P.snow,.24),.21*s)
  const area=(pts,col)=>poly(pts.map(proj),col,P.stone,.12*s)
  area([[-174,-39.7],[-159,-39.1],[-135,-35.1],[-128.4,-32.8],[-131,-30.7],[-158.5,-35.4]],P.pave)
  if(s>1){
    const [A,B]=squareParkingRow,co=Math.cos(squareParkingAngle),si=Math.sin(squareParkingAngle)
    const p=(u,v)=>proj([A[0]+u*co-v*si,A[1]+u*si+v*co])
    const length=Math.hypot(B[0]-A[0],B[1]-A[1]),paint=mix(P.snow,'#ffffff',.4)
    const half=squareParkingStep/2,count=Math.floor(length/squareParkingStep)+1
    const lean=2.44*Math.tan(squareBaySkew),width=Math.max(.5,.10*s)
    line([p(-half+lean,-2.44),p((count-.5)*squareParkingStep+lean,-2.44)],paint,width)
    for(let i=0;i<=squareParkingBays.length;i++){
     const d=(i-.5)*squareParkingStep
     line([p(d+lean,-2.44),p(d-lean,2.44)],paint,width)
    }
   for(let i=0;i<8;i++){
    const [x,y]=point(-153+i*2.85,-36.25+i*.49)
    ellipse(x,y,.85*s,.53*s,mix('#bdb9ac',P.snow,.5))
    ellipse(x,y-.28*s,.87*s,.44*s,mix('#c8c2b5',P.snow,.63))
    ellipse(x,y-.42*s,.77*s,.38*s,mix(P.spruce,P.snow,.17))
    ellipse(x-.23*s,y-.57*s,.36*s,.15*s,mix(P.spruce,P.snow,.47))
   }
  }
 }
 if(intersects(a.bounds,[93,-31,108,-26])){
  poly(terrainRing(square679.walk).map(proj),mix(P.pave,P.snow,.66))
  line(terrainRing([square679.walk[3],square679.walk[2]],false).map(proj),mix(P.edge,P.snow,.51),.12*s)
 }
 // Short concrete stairs with metal handrails, fixed to the world coordinates.
 const cornerStairs=data.lines.find(l=>l.id===bartovaStairsId)
 if(cornerStairs&&s>.65&&intersects(a.bounds,cornerStairs.b)){
  const l=cornerStairs,at=(d,side,h=0)=>{const [x,y,dx,dy]=along(l,d);return point(x-dy*side,y+dx*side,h)}
  for(let d=.12;d<l.len;d+=.34)line([at(d,-.82),at(d,.82)],P.stone,Math.max(.5,.10*s))
  for(const side of [-.94,.94]){
   const posts=Array.from({length:5},(_,i)=>l.len*i/4)
   for(let i=0;i<posts.length;i++){
    const d=posts[i],base=at(d,side),top=at(d,side,.95)
    add(base[1],()=>{line([base,top],P.dark,.095*s)
     if(i)line([at(posts[i-1],side,.95),top],P.dark,.12*s)})
   }
  }
 }
 paintDelikasBay(a)
 if(intersects(a.bounds,[-240,-71,-205,-43])){
  poly(terrainRing(viaductPedestrianApron).map(proj),mix(P.pave,P.snow,.77))
  line(terrainRing(viaductWalkCurb,false).map(p=>point(...p,.095)),mix(P.edge,P.snow,.24),.21*s)
 }
 viaduct(a)
 otherDecks(a)
 // All railways use the same physical gauge and transverse sleepers, including
 // the two bridge spans. Draw these after the deck so nothing gets covered.
 for(const l of dry.filter(l=>l.k==='rail')){
  const samples=Math.max(2,Math.ceil(l.len/(s>1.3?2:6))+1)
  const side=offset=>Array.from({length:samples},(_,i)=>at(l,l.len*i/(samples-1),offset))
  // Repaint opaque approach ballast after the bridge faces. In this area
  // use the actual projected width, not a screen-space thick stroke.
  const n=Math.max(1,Math.ceil(l.len/1.5))
  let run=[]
  const bed=()=>{if(run.length>1){
   const ring=half=>[...run.map(d=>at(l,d,-half)),...run.slice().reverse().map(d=>at(l,d,half))]
   poly(ring((l.w||3)/2+.45),P.edge);poly(ring((l.w||3)/2),P.stone)
  }run=[]}
  for(let i=0;i<=n;i++){
   const d=l.len*i/n,[x,y]=along(l,d)
   if(stationBlend(x,y)>.001||riverBlend(x,y)>.001)run.push(d)
   else bed()
  }
  bed()
  if(s>1.3){
   for(let d=.4;d<l.len;d+=.8){
    const p=at(l,d)
    if(visible(...p,4*s))line([at(l,d,-1.28),at(l,d,1.28)],P.bark,.27*s)
   }
  }
  for(const offset of [-.72,.72]){
   const ps=side(offset)
   line(ps,P.ink,Math.max(.45,.23*s))
   if(s>1.3)line(ps.map(([x,y])=>[x,y-.08*s]),P.shade,.10*s)
  }
 }
 // Cache only visible raised rail faces for the building pass.
 a.prepareRailDepth=()=>{
  const faces=dry.filter(l=>l.k==='rail').flatMap(l=>railDepthFaces(l,a))
  if(!faces.length)return
  // Save the already painted opaque track before ground-level building
  // shadows are laid down. Only the small visible rail bounding box is copied.
  let x0=w,y0=h,x1=0,y1=0
  const clip=new Path2D()
  for(const face of faces){
   clip.moveTo(face[0][0],face[0][1])
   for(const [x,y] of face){clip.lineTo(x,y);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
   clip.closePath()
  }
  x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0))
  x1=Math.min(w,Math.ceil(x1));y1=Math.min(h,Math.ceil(y1))
  const W=x1-x0,H=y1-y0
  const saved=W>0&&H>0?surface(W,H):null
  if(saved)saved.getContext('2d').drawImage(c.canvas,x0,y0,W,H,0,0,W,H)
  return ()=>{
   if(saved){
    c.save();c.clip(clip);c.drawImage(saved,x0,y0);c.restore()
   }
   for(const face of faces)a.zbuf.face(0,face)
  }
 }
 // Zebra bars are measured along the actual road axis and span its carriageway.
 if(s>.85)for(const z of details.zebras){
  if(shellNorthUnmarked(z)||!visible(...point(z.x,z.y),s*10))continue
  const p=(u,v)=>point(z.x+u*Math.cos(z.angle)-v*Math.sin(z.angle),z.y+u*Math.sin(z.angle)+v*Math.cos(z.angle))
  const half=Math.max(.7,z.w/2-.28),count=Math.max(2,Math.floor(half*2/.68))
  for(let i=0;i<count;i++){
   const v=-half+(i+.5)*2*half/count,hw=Math.min(.21,half/count*.7)
   poly([p(-1.45,v-hw),p(1.45,v-hw),p(1.45,v+hw),p(-1.45,v+hw)],mix(P.snow,'#ffffff',.4))
  }
 }
 // The dynamic arms are rendered in traffic.js.
 if(s>.65)for(const z of details.crossings){
  if(!visible(...point(z.x,z.y),s*18))continue
  const co=Math.cos(z.angle),si=Math.sin(z.angle)
  const p=(u,v)=>point(z.x+u*co-v*si,z.y+u*si+v*co)
  const spread=Math.max(0,...z.points.map(q=>Math.abs((q[0]-z.x)*co+(q[1]-z.y)*si)))
  const length=spread+2.25,deck=[p(-length,-z.w/2),p(length,-z.w/2),p(length,z.w/2),p(-length,z.w/2)]
  poly(deck,mix(P.road,P.stone,.24))
  for(const l of dry.filter(l=>l.k==='rail'&&!l.bridge&&intersects(l.b,[z.x-18,z.y-18,z.x+18,z.y+18]))){
   c.save();a.path(deck);c.clip()
   for(const side of [-.72,.72]){
    const rail=l.pts.map((_,i)=>at(l,l.d[i],side))
    line(rail,P.dark,.25*s);line(rail,P.wall,.11*s)
   }
   c.restore()
  }
 }
 // Outline only individual mapped polygons accepted by the parking solver.
 if(s>.85)for(const ring of [...(data.parkingMarkings||[]),...schoolBayMarkings,...tyrsovaBayMarkings,...noveMestoMarkings,...capFrontMarkings]){
  if(!ring.some(p=>inside(p,a.bounds)))continue
  line([...ring,ring[0]].map(proj),mix(P.snow,'#ffffff',.4),Math.max(.7,.12*s))
 }
 if(s>1)for(const [k,x,y,t,stand]of data.props){
  let [u,v]=point(x,y)
  if(!visible(u,v,10*s))continue
  if(k==='crossing'||k==='street_lamp')continue // Mapped lamps are resolved and drawn once with street furniture.
  if(['waste_basket','fire_hydrant','bicycle_parking'].includes(k)){
   const h=k==='waste_basket'?1:.85
   const dx=Math.cos(t||0),dy=Math.sin(t||0)
   const draw=(brush,X,Y)=>{
    const at=(d,e,z)=>{const p=point(x+dx*d-dy*e,y+dy*d+dx*e,z);return [X+p[0]-u,Y+p[1]-v]}
    const stroke=(p,q,col,width)=>brush.line([p,q],col,Math.max(.65,width*s))
    if(k==='bicycle_parking'){
     for(const d of [-.6,0,.6]){
      const A=at(d,-.28,0),B=at(d,-.28,.72),C=at(d,.28,.72),D=at(d,.28,0)
      brush.line([A,B,C,D],'#4b5964',Math.max(1,.14*s))
      brush.line([B,C],'#c4d2d7',Math.max(.5,.065*s))
     }
    }else if(k==='fire_hydrant'){
     stroke(at(0,0,.03),at(0,0,.67),'#a3423f',.27)
     stroke(at(-.23,0,.46),at(.23,0,.46),'#b74a46',.19)
     stroke(at(0,0,.65),at(0,0,.79),'#e7d7c6',.31)
    }else{
     stroke(at(0,0,0),at(0,0,.68),'#34424a',.19)
     const A=at(-.22,-.19,.25),B=at(.22,-.19,.25),C=at(.22,-.19,.83),D=at(-.22,-.19,.83)
     brush.poly([A,B,C,D],'#4c6059','#283b36',.08*s)
     const top=[at(-.25,-.22,.84),at(.25,-.22,.84),at(.25,.22,.84),at(-.25,.22,.84)]
     brush.poly(top,'#263b37','#a1b4ad',.07*s)
    }
   }
   add(v,()=>draw(a,u,v))
   spriteMask(a,u,v,Math.max(h*s,1.3*s),draw,a.depthY(x,y))
   continue
  }
  else add(v,()=>{
   const [nx,ny]=details.propHeadings?.get(k+':'+x+':'+y)||[Math.cos(t||0),Math.sin(t||0)]
   const pole=(h)=>line([point(x,y),point(x,y,h)],P.ink,.16*s)
   const plate=(h,W,H,D,front,back)=>panel(c,point,cam,x,y,h,nx,ny,W,H,D,front,back)
   const solid=col=>(ctx,w,h)=>{ctx.fillStyle=col;ctx.fillRect(-w,-h,2*w,2*h)}
   if(k==='bus_stop'){
    if(drawSurveyedSigns(a,{x,y,stand,nx,ny,plate}))return
    if(stand){
     pole(3.2)
     const label=(ctx,w,h)=>{
      solid('#194b84')(ctx,w,h)
      ctx.fillStyle='#fffcf0';ctx.font='bold 1.1px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.fillText(standNumber(stand),0,0,1.64)
     }
     plate(3.15,1.96,1.48,.13,label,label)
     return
    }
    pole(2.8)
    plate(2.8,1.05,1.05,.10,(ctx,w,h)=>{
     solid('#27579f')(ctx,w,h);ctx.fillStyle='#fffada';ctx.fillRect(-w*.72,-h*.65,w*1.44,h*1.13)
     ctx.fillStyle=P.ink;ctx.fillRect(-w*.5,-h*.34,w,h*.4)
    },solid('#8d9198'))
   }else if(k==='reservoir_log'){
    const co=Math.cos(t),si=Math.sin(t),at=(u,v,z)=>point(x+co*u-si*v,y+si*u+co*v,z)
    for(const u of [-1.4,1.4])line([at(u,-.28,.15),at(u,.28,.15)],'#a0845b',.26*s)
    line([at(-2.05,0,.43),at(2.05,0,.43)],'#bd9c6d',.43*s)
    line([at(-1.95,0,.57),at(1.95,0,.57)],mix('#d6b988',P.snow,.28),.24*s)
   }else if(k==='bench'||k==='shelter'){
    const shelter=k==='shelter',h=shelter?2.6:.78,half=shelter?1.35:1.05
    const at=(u,v,z)=>point(x+ny*u+nx*v,y-nx*u+ny*v,z)
    for(const i of [-half,half])line([at(i,-.23,0),at(i,-.23,h)],P.ink,.16*s)
    if(!shelter)poly([at(-half,-.26,.46),at(half,-.26,.46),at(half,.36,.46),at(-half,.36,.46)],P.bark)
    plate(shelter?1.3:.73,half*2,shelter?2.4:.38,.09,solid(shelter?'#7993a5':P.bark),solid(shelter?'#667d8c':P.bark))
    if(shelter)poly([at(-half-.15,-.48,h),at(half+.15,-.48,h),at(half+.15,.65,h),at(-half-.15,.65,h)],P.snow)
   }else if(k==='post_box'){
    pole(1.3)
    plate(1.3,.8,.85,.25,(ctx,w,h)=>{
     solid('#f77c32')(ctx,w,h);ctx.fillStyle=P.ink;ctx.fillRect(-w*.78,-h*.2,w*1.56,h*.28)
    },solid('#c76b2c'))
   }else {box(u,v-4*s,.16*s,4*s,P.ink);a.spark(u,v-4*s,.65*s)}
  })
 }
 if(s>1){
  for(const l of lines)if(l.k==='wall'){streetLine(l.path,P.stone,s);streetLine(l.path.map(([X,Y])=>[X,Y-s*.67]),P.snow,s*.83);if(l.id<=-471983730&&l.id>=-471983732)drawCemeteryWall(a,l)}
  drawStreetGarlands(a,details.garlands||[])
  paintNadrazniFence(a)
  for(const {p,h,attachment,source,id,side,towardRoad} of details.lamps||[]){
   if(!inside(p,a.bounds))continue
   const [x,y]=proj(p),H=attachment?y-point(...p,attachment+.3)[1]:h*s
   if(!visible(x,y,s*10))continue
   if(source==='tyrsova-bell'){
    const draw=(brush,X,Y)=>tyrsovaBellLamp(brush,X,Y,H,side)
    add(y,()=>draw(a,x,y));spriteMask(a,x,y,H,draw,a.depthY(...p));continue
   }
   const star=photoSquareStar({p,source,id}),comet=source==='elektro-comet'
   const inPark=!star&&isSquareParkAnchor(p,source,data.square?.square),road=!inPark&&(star||comet||isSquareRoadAnchor(p,source,id))
   const west=westLampHead(p,source),draw=west?((a,x,y,H)=>westSquareLamp(a,x,y,H,west)):inPark?squareRingLamp:road?squareRoadLamp:lamp
   if(inPark||road||west){if(a.t>.18)glow(x,y,2.1*s,'#ead6a9',.19*a.t)}
   else if(source==='estimated'){if(a.t>.1)glow(x,y,4.2*s,'#ffb040',.19*a.t)}
   else glow(x,y,6*s,'#ffb040',.2+.22*a.t)
   add(y,()=>{draw(a,x,y,H);if(star||comet)paintPhotoMotif(a,p,comet?'comet':'star',towardRoad)})
   spriteMask(a,x,y,H,(b,X,Y)=>draw(b,X,Y,H),a.depthY(...p))

  }
 }
 if(s>.66)for(const {b,trace,width,height:H} of purkynovaHedgePaint){
  if(!intersects(a.bounds,b))continue
  const base=trace.map(([x,y])=>point(x,y))
  const top=trace.map(([x,y])=>point(x,y,H))
  line(base,mix(P.spruce,P.shade,.25),(width+.42)*s)
  line(top,mix(P.needle,P.leaf,.30),width*s)
  line(top,mix(P.snow,P.leaf,.38),Math.max(.26,width*.49)*s)
 }
 const westPavedHere=zones.filter(z=>westStreetPavedIds.has(z.id)||yardSurfaceIds.has(z.id))
 const sprites=new Map()
 const plant=(X,Y,H,seed,pine,landmark=false)=>{
  if(X>236&&X<257&&Y>-72&&Y<-43)return // unplanted Freitag forecourt and canopy
  if(X>=9&&X<=55.3&&Y>=-125&&Y<=-78&&pointIn([X,Y],albertCourtPavement))return
  if(westPavedHere.some(z=>inside([X,Y],z.b)&&pointIn([X,Y],z.rings[0])))return
  if(!landmark&&Math.hypot(X-bartovaChestnut.p[0],Y-bartovaChestnut.p[1])<bartovaChestnut.clear)return
  // No trunks or crowns within the wash apron and its road approach.
  const wx=X-58,wy=Y+1393,wu=.40*wx+.916515*wy,wv=.916515*wx-.40*wy
  if(Math.abs(wu)<15+H*.4&&wv>-32-H*.4&&wv<9+H*.4)return
  if(X>104&&X<129&&Y>118&&Y<148||X>130&&X<150&&Y>94&&Y<112)return
  if(X>-52&&X<-10&&Y>116&&Y<141)return
  const clearance=data.furnitureClearance
  const radius=H*(pine?.26:.38)
  if(!landmark&&(!albinaDruzstevniTreeClear(X,Y,radius)||!druzstevniKomTreeClear(X,Y,radius)))return
  if(!landmark&&clearance&&!clearance.tree([X,Y],radius)){
   // Keep small roadside greenery only if its reduced crown still fits.
   H=Math.min(H,3.5)
   if(!clearance.tree([X,Y],H*(pine?.26:.38)))return
  }
  let [x,y]=point(X,Y),b=H*s
  if(!visible(x,y,b))return
  if(s<.6){if(seed%3===0)box(x-b*.26,y-b*.56,b*.54,b*.61,P.needle+'b0');return}
  if(!pine&&H>7&&Math.abs(X)<60&&Math.abs(Y)<25)b*=.7
  // Small-scale trees share pixel sprites within this frame.
  if(s<3.6){
   let R=Math.ceil(b*.6)+2,K=R*2+2,key=R*2+Number(pine)
   let sprite=sprites.get(key)
   if(!sprite){
    sprite=surface(K,K+R)
    const brush=artist(sprite,cam,{w:K,h:K+R,u:0,v:0,s,t:a.t},true)
    // Shadow is drawn separately and never contributes to the opaque mask.
    if(pine)spruce(brush,R,K,b,seed)
    else deciduous(brush,R,K,b,seed)
    sprites.set(key,sprite)
   }
   const left=Math.round(x)-R,top=Math.round(y)-K
   if(!sprite.maskPixels)sprite.maskPixels=sprite.getContext('2d').getImageData(0,0,sprite.width,sprite.height).data
   ;(a.spriteMasks??=[]).push({left,top,w:sprite.width,h:sprite.height,y:a.depthY(X,Y),rgba:sprite.maskPixels})
   shadow(x,y,b*.35,b*.148)
   const draw=()=>c.drawImage(sprite,left,top)
   if(s<1.1)draw()
   else add(y,draw)
   return
  }
  spriteMask(a,x,y,b,(brush,X,Y)=>pine?spruce(brush,X,Y,b,seed):deciduous(brush,X,Y,b,seed),a.depthY(X,Y))
  shadow(x,y,b*.35,b*.148)
  add(y,()=>pine?spruce(a,x,y,b,seed):deciduous(a,x,y,b,seed))
 }
 const B=a.bounds
 const stadium=zones.find(z=>z.id===47198367)
 if(stadium){
  const at=fieldAxes(stadium.rings[0])
  for(const v of [-52,-44,-36,-28,-20,-12,28,37,46,54]){
   const [x,y]=at(41,v)
   plant(x,y,9+Math.abs(v)%4,7400+v,false)
  }
  for(const [x,y] of [[-176,366],[-173,377],[-171,388],[-170,400],[-169,411],[-169,421],[-154,389],[-145,395],[-136,403],[-129,413],[-134,432]]){
   plant(x,y,8,Math.abs(x*47+y),false)
  }
 }
 const cemeteryTrees=burial&&intersects(B,[103,-410,340,-205])?cemeteryLayout(data,burial).trees:[]
 // Remove only nearby generic forest samples for trees actually drawn at a
 // reviewed position. Ground furniture/rail clearance still applies.
 const reviewedTrees=[...cemeteryTrees,...reservoirParkingTrees,...tyrsovaTrees,...westOfRailTrees,...iceYardTrees,...viaductBlockTrees,...halasovaBankTrees,...podlesiBankTrees,...shellTrees,...trebetinskaStreetTrees,...westStreetAuditTrees].filter(([x,y,h,pine])=>
  inside([x,y],B)&&(!data.furnitureClearance||data.furnitureClearance.tree([x,y],h*(pine?.26:.38))))
 const estateVerge=[...druzstevniParkingVergeTrees,...albertBoulevardTrees,zbonekLandmarkTree].filter(([x,y])=>inside([x,y],B))
 const exclusionTrees=[...(intersects(B,[120,60,185,146])?[...reviewedTrees,...fireGardenTrees]:reviewedTrees),...estateVerge]
 const hasReviewedTree=(x,y)=>(burial&&pointIn([x,y],burial.rings[0]))||exclusionTrees.some(([X,Y])=>Math.hypot(X-x,Y-y)<5.5)
 for(const [x,y,h,pine] of reviewedTrees)plant(x,y,h,Math.abs(Math.round(x*391+y*31)),pine)
 for(const [x,y,h] of estateVerge)plant(x,y,h,Math.abs(Math.round(x*391+y*31)),false,true)
 // Forest samples sorted by y with a 9 m jitter band.
 for(let i=forestStart(trees,B[1]-10);i<trees.length;i+=2){
  let Y=trees[i+1],X=trees[i]
  if(Y>B[3]+10)break
  if(Y<B[1]||Y>B[3]||X<B[0]||X>B[2]||isReplacedHavelParkTree(X,Y)||hasReviewedTree(X,Y))continue
  let n=(Math.imul(X,593)+Math.imul(Y,1171))>>>0
  plant(X,Y,5+n%8,n,n%5<3)
 }
 for(let [X,Y] of data.trees)if(inside([X,Y],B)&&!hasReviewedTree(X,Y))plant(X,Y,8,X*117|0,false)
 if(inside(bartovaChestnut.p,B))plant(...bartovaChestnut.p,bartovaChestnut.height,473128,false,true)
 if(inside(havelParkTree.position,B))plant(...havelParkTree.position,havelParkTree.height,(Math.imul(-153,593)+Math.imul(36,1171))>>>0,false,true)
 drawHavelPaving(a)
 if(!intersects(B,[-95,-45,60,55]))return
 const sq=data.square
 poly(sq.square.map(proj),mix(P.pave,P.snow,.35),mix(P.pave,P.snow,.67),s*.27)
 squarePavingBands(a,sq.square)
 // Restore only the part hidden by the square's paving. Outside this polygon,
 // the regular road renderer owns the surface and its junctions (including the bridge).
 c.save();c.beginPath();for(const [i,p] of sq.square.map(proj).entries()){if(i===0)c.moveTo(...p);else c.lineTo(...p)}c.closePath();c.clip()
 const accessHalf=squareAccessWidth/2,accessFill=P.pave
 for(const path of squareAccessPaths){
 for(let i=1;i<path.length;i++){
  const A=path[i-1],B=path[i],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L*accessHalf,ny=dx/L*accessHalf
  const side=(t,k)=>[A[0]+dx*t+nx*k,A[1]+dy*t+ny*k]
  poly([side(0,-1),side(1,-1),side(1,1),side(0,1)].map(proj),accessFill)
 }
 for(const p of path)poly(Array.from({length:12},(_,i)=>[p[0]+Math.cos(i*Math.PI/6)*accessHalf,p[1]+Math.sin(i*Math.PI/6)*accessHalf]).map(proj),accessFill)
 if(s>1)for(let i=1;i<path.length;i++){
  const A=path[i-1],B=path[i],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L*accessHalf,ny=dx/L*accessHalf
  for(let d=1.2;d<L-.5;d+=1.2){const x=A[0]+dx*d/L,y=A[1]+dy*d/L;line([[x-nx,y-ny],[x+nx,y+ny]].map(proj),P.shade+'55',.09*s)}
 }
 }
 c.restore()
 drawRiverTerrace(a)
 drawDecemberScene(a)
 drawWishingBell(a)
 drawSquareBankRail(a)
 paintSquareDryJets(a,sq.water)
 paintSquarePlanters(a,sq.beds)
 for(let [x,y] of sq.trees)plant(x,y,x<-40&&y>2?8:3.3+Math.abs(x)%1.3,x*300|0,false)
 for(let [X,Y] of sq.benches)squareSlatBench(a,X,Y)
 for(const [X,Y] of squareRenewalBins)paintSquareBin(a,X,Y)
 if(s>.45){
  const on=([X,Y],fn)=>{const [x,y]=point(X,Y);add(y,()=>fn(x,y));shadow(x,y,2.4*s,1.2*s)}
  for(let p of marketLamps)if(!data.furnitureClearance||data.furnitureClearance.lamp(p)){
   on(p,(x,y)=>squareRingLamp(a,x,y,4.8*s))
   const [x,y]=point(...p),H=4.8*s
   spriteMask(a,x,y,H,(b,X,Y)=>squareRingLamp(b,X,Y,H),a.depthY(...p))
  }
  on(sq.nativityApprox,()=>nativity(a,...sq.nativityApprox))
  for(const [i,p] of marketCones.entries())on(p,()=>decoratedCone(a,...p,728+i))
  for(let p of marketSnowmen)on(p,(x,y)=>snowman(a,x,y,2.65*s))
  on(marketStatue,(x,y)=>{box(x-.81*s,y-s*2,s*1.62,2*s,P.stone);box(x-s,y-s*2.15,s*2,.3*s,P.snow);box(x-.45*s,y-s*3.9,.9*s,s*1.8,P.spruce);ellipse(x,y-4.1*s,.37*s,.44*s,P.spruce)})
 }
 for(let [X,Y] of marketPines){
  plant(X,Y,6.8+Math.abs(X)%3,X*137,true)
 }
 const [tx,ty]=proj(sq.xmasTree)
 shadow(tx,ty,s*7,s*3);glow(tx,ty,s*10,'#b7e9ff',.28)
 spriteMask(a,tx,ty,21.5*s,(b,X,Y)=>spruce(b,X,Y,21.5*s,1214,true),a.depthY(...sq.xmasTree))
 add(ty+.4*s,()=>spruce(a,tx,ty,21.5*s,1214,true))
}
