import {haskaFacadeLayout,paintHaskaDoublehouse,paintHaskaDormer} from './haska-doublehouse.js'
import {paintRekreacniFacade,rekreacniBlocks} from './rekreacni-apartments.js'
import {paintSouthIndustrialRoof} from './south-industrial-roof.js'
import {northGap50Styles,paintNorthGap50Roof,paintSkbWall,drawSkbStacks} from './north-gap-50-review.js'
import {potuckyApartments,potuckyBase,paintPotuckyFacade,potuckyParts} from './potucky-apartments.js'
import {northIndustrialStyles} from './prazska-industry-review.js'
import {westGapStyles} from './west-gap-review.js'
import {drawStolmatGuard,drawPennyTotem} from './prazska-stred-review.js'
import {cemeteryGarage,cemeteryGarageSpec,paintCemeteryGarage,drawCemeteryContainer} from './cemetery-garage.js'
import {tylexHeatingStack} from './strani-potucky-review.js'
import {reservoirFacility,paintReservoirFacilityWall,paintReservoirRoof} from './prehrada-zazemi.js'
import {smrNorthStyles,drawSmrNorthDetails} from './smrzov-sever-review.js'
import {smrSouthStyles,drawSmrSouthDetails} from './smrzov-jih-review.js'
import {babStyles,drawBabDetails} from './babolky-review.js'
import {podStyles,drawPodDetails} from './podoli-review.js'
import {kladEastStyles} from './kladoruby-vychod-review.js'
import {kladStyles,kladChapel,kladChapelRoof,drawKladDetails} from './kladoruby-zapad-review.js'
import {kochStyles,kochChurch,kochTower,drawKochDetails} from './kochov-review.js'
import {novChStyles,novChapel,novChapelRoof} from './novici-chlum-review.js'
import {jasStyles,jasChapel,jasChapelRoof,drawJasDetails} from './jasinov-review.js'
import {zabStyles,zabChapel,zabChapelRoof,drawZabDetails} from './zabludov-review.js'
import {lhoKneStyles,lhoKneChapels,lhoChapel,kneChapel,lhoKneRoof,drawLhoKneDetails,lhoGuesthouseId,lhoGuestRoof} from './lhota-knezevisko-review.js'
import {mezStyles,mezChapel,mezChapelRoof,mezShelterId,drawMezDetails} from './meziricko-review.js'
import {borSlatStyles,slatChapel,slatChapelRoof,drawBorSlatDetails,paintBorovaSolar} from './borova-slatinka-review.js'
import {kroupVysluniStyles,drawKroupVysluniDetails,paintVysluniRoof,paintVysluniFacade,vysluniUnbuilt} from './kroupka-vysluni-review.js'
import {drawZastChalZahrDetails,zastChalZahrStyles} from './zastavky-chaloupky-zahrady-review.js'
import {bartKostelStyles,drawBartKostelWall,paintBartKostelSolar,freitagMain,freitagLow,freitagAnnexSpec,drawFreitagCanopy} from './bartova-kostel-review.js'
import {martHajStyles} from './martinu-hajku-review.js'
import {drawKlevetovDetails,klevetovStyles} from './klevetov-review.js'
import {drawZbonekNotice,paintZbonekSolar,zbonekStyles} from './zbonek-review.js'
import {drawTylexOverpass} from './tylex-overpass.js'
import {brnBrahmStyles,brnHipIds,brnBrahmHipRoof,paintBrnIndustrialRoof} from './brnenska-brahmsova-review.js'
import {parcelLockers,lockerSpec,paintParcelLockerWall,paintLockerAdjacentWall,drawLockerSiteDetails} from './parcel-lockers.js'
import {alberAreaStyles,paintAlbertAreaWall,paintAlbertAreaFence,albertMetalGarages} from './albert-area-review.js'
import {paintCapVillaWall,drawCapVillaTerrace,capYellowRoof,capTanRoof} from './capkova-nove-mesto-review.js'
import {paintHasJirSolar} from './haska-jiraskova-review.js'
import {komBezMansards} from './komenskeho-bezrucova-review.js'
import {drawRefuseShelters,refuseShelterIds} from './estate-refuse-shelters.js'
import {druzstevniDoorRows,estateRearDoorRows,estateFrontColors,estateSouthBlocks,drawEstateEntranceDetails} from './druzstevni-review.js'
import {poolRestaurant,paintPoolRestaurantWall,paintPoolGable,poolRestaurantRoof,poolRestaurantRoofDetails} from './koupaliste-restaurant.js'
import {havirnaFront,paintHavirnaFront,paintHavirnaTower,paintHavirnaDormers} from './havirna-front.js'
import {reviewSheds,reviewFlatRoofs} from './trebetin-review.js'
import {ctvrtkyRowSpecs,ctvrtkySheds,ctvrtkyBlock,ctvrtkyBlockRoof,paintCtvrtkyWestRow} from './na-ctvrtkach.js'
import {trebetinskaSchoolInfill} from './trebetinska-school-link.js'
import {trebetinskaWestInfill} from './trebetinska-west.js'
import {purkynovaYardInfill} from './purkynova-yards.js'
import {naKopeckuInfill} from './na-kopecku-infill.js'
import {naPozaruInfill} from './na-pozaru-infill.js'
import {ceskaServiceHall,ceskaFolerWorkshops,ceskaFerrokontHalls,ceskaFerrokontRooflights} from './ceska-services.js'
import {westStreetAuditRoofs,kralovceGreenGarage} from './west-street-audit.js'
import {trebetinskaStreetRoofs} from './trebetinska-front.js'
import {trebetinChapel,trebetinChapelRoof} from './trebetin-chapel.js'
import {paintStationFront,stationCanopy,stationFront} from './station-building.js'
import {nadrazniFront,nadrazniStyles,paintNadrazniFront,noNadrazniStreetDoor,nadrazniTerrainWall} from './nadrazni-front.js'
import {pruchodni,paintPruchodniFront,pruchodniParts,paintPruchodniSolar} from './pruchodni-front.js'
import {elektroStyles,paintElektro} from './photo-holiday-lights.js'
import {drawFlorian} from './fire-station.js'
import {valea,castleCourtSpecs,farmHip,paintValeaWall,valeaLanding,paintValeaRail,paintCourtGate,paintNorthBarnGable} from './castle-court.js'
import {ceskaFronts,drawCeskaFront,paintCeskaFences} from './ceska-front.js'
import {artsSchoolVolumes,artsCourtyardInfill,viaductLowVolumes,viaductSolarId,viaductSolarRoof,paintViaductSolar} from './viaduct-block.js'
import {westOfRailRoofs} from './west-of-rail.js'
import {mrazekWorks,mrazekStack,paintMrazekFront} from './mrazek-works.js'
import {afkClub,paintAfkFacade} from './afk-front.js'
import {tyrsovaFacades,tyrsovaFlat} from './tyrsova-centre.js'
import {tyrsovaSouthRoofs} from './tyrsova-south.js'
import {schoolBuildingSpecs,flatSchoolRoof,trebetinskaRoof,secondaryVolumes,schoolWingRoof,spektrumRoofDetails,schoolPorch,drawReviewedSchool} from './school-buildings.js'
import {westSquareHouses,iceHouseId,iceYardAnnexId} from './west-square-layout.js'
import {drawWestSquareFront,westSquareGable} from './west-square-front.js'
import {paintTownHallGable,townHallGableOffset} from './town-hall-ornament.js'
import {northSquareRow} from './north-square-row-layout.js'
import {drawNorthSquareFront,paintNorthSquareRoofObjects} from './north-square-row-front.js'
import {townRow} from './town-row-layout.js'
import {drawTownRowFront,drawTownHallPoles} from './town-row-front.js'
import {square1065,square1065Opening} from './square-1065-layout.js'
import {drawSquare1065Wall,drawSquare1065Details} from './square-1065.js'
import {albert} from './albert-layout.js'
import {drawAlbertWall,drawAlbertFront,drawAlbertRearSign} from './albert-front.js'
import {square215,drawSquare215Awning} from './square-215.js'
import {square216,drawSquare216Facade,drawSquare216Balconies} from './square-216.js'
import {squareCrossHouses,drawCrossFacade,crossRoof,crossRoofDetails} from './square-cross-houses.js'
import {hasSquareFrontGarland,drawSquareFrontGarland} from './square-front-garland.js'
import {square148,drawSquare148Facade} from './square-148.js'
import {square679,drawSquare679Facade} from './square-679.js'
import {busTerminal,busTerminalRoof,drawBusTerminalFacade,drawBusTerminalGable,drawBusTerminalSkylights} from './bus-terminal-building.js'
import {drawCeramicChimney} from './ceramic-chimney.js'
import {drawElps,squareElpReflection} from './elp.js'
import {square150,drawSquare150Facade,drawSquare150Chimney} from './square-150.js'
import {drawHavelBust,drawHavelBenches} from './havel-bust.js'
import {drawMasarykStatue} from './masaryk-statue.js'
import {drawSurveyedShelters,isSurveyedShelterBuilding} from './bus-stop-design.js'
import {drawShellStalls} from './shell-stalls.js'
import {drawSchoolObjects} from './school-grounds.js'
import {drawPublicPlayEquipment} from './playgrounds.js'
import {drawDruzstevni2,druzstevni2,drawDruzstevniGarage,druzstevniGarage} from './druzstevni-2.js'
import {retailWall,retailRoof} from './retail.js'
import {makeDepth} from './depth.js'
import {buildingProfile,roofGeometry} from './building-types.js'
import {UP,RELIEF,terrainRing,clamp,random,intersects,pointIn} from './geo.js'
import {mix} from './palette.js'
import {garland,wreath} from './winter.js'
import {clockHands} from './clock-time.js'
import {litWindow,pickNightWindows,deepNight,stableRoll,windowRate} from './day-rhythm.js'
const plaster=['#e6b486','#f4e3bf','#ec9992','#f9ce87','#d1d9ca','#bbadaf','#fae2cf','#dfafa1','#f5d69c','#d29c7b','#9abcbf','#efd4b1']
const tiles=['#ad5144','#bc543f','#8b4744','#98403d','#ad5144','#75505b','#555169','#8a4550']
const artsSchoolId=113988539
const artsSchoolAnnex=['#ece4d4','#a3a29b',1,3.8,'arts-annex']
const artsStreetWing=['#eee7d7','#a8aba7',1,4.45,'arts-street-wing']
const artsBays=10,artsEntranceBay=6
const shops={
 113990097:[3,'SALENAtéka','#4c2946','#7c9a64'],
 113988674:[0,'MORAVEC','#8e412a','#ffc16d'],
}
export const special=new Map([
 [cemeteryGarage.id,cemeteryGarageSpec],
 [potuckyApartments.id,[potuckyApartments.wall,potuckyApartments.roof,potuckyApartments.levels,potuckyApartments.eaves,'potucky-apartments']],
 [reservoirFacility.id,[reservoirFacility.wall,reservoirFacility.roof,1,reservoirFacility.eaves,'reservoir-facility']],
 [poolRestaurant.id,[poolRestaurant.wall,poolRestaurant.roof,poolRestaurant.levels,poolRestaurant.eaves,'pool-restaurant']],
 [poolRestaurant.annex,[poolRestaurant.annexWall,poolRestaurant.annexRoof,1,poolRestaurant.annexEaves,'pool-annex']],
 [havirnaFront.id,[havirnaFront.wall,havirnaFront.roof,havirnaFront.levels,havirnaFront.height,'havirna-front']],
 [394959474,['#c5c28d','#8b4e41',2,5.75,'house']], // Purkyňova 123/19, striped two-storey frontage.
 ...[...naPozaruInfill,...naKopeckuInfill].map(({id,wall,tiles,height})=>[id,[wall,tiles,1,height,'utility']]),
 ...[...purkynovaYardInfill,...trebetinskaWestInfill,...trebetinskaSchoolInfill,...ctvrtkySheds,...reviewSheds].map(({id,wall,tiles,height})=>[id,[wall,tiles,1,height,'purkynova-outbuilding']]),
 ...ctvrtkyRowSpecs,
 [ctvrtkyBlock.id,['#b1a08a','#9b5743',2,6.35,'ctvrtky-block']],
 ...schoolBuildingSpecs,
 ...ceskaFolerWorkshops,
 ...ceskaFerrokontHalls,
 [ceskaServiceHall.id,[ceskaServiceHall.wallTone,ceskaServiceHall.roofTone,ceskaServiceHall.levels,ceskaServiceHall.wall,ceskaServiceHall.kind]],
 ...castleCourtSpecs,
 [pruchodni.id,['#e4e0d8','#797b7c',pruchodni.levels,pruchodni.eave,'apartments']],
 ...elektroStyles,
 ...alberAreaStyles,
 ...brnBrahmStyles,
 ...zbonekStyles,
 ...klevetovStyles,
 ...martHajStyles,
 ...bartKostelStyles,
 ...zastChalZahrStyles,
 ...kroupVysluniStyles,
 ...borSlatStyles,
 ...mezStyles,
 ...lhoKneStyles,
 ...zabStyles,
 ...jasStyles,
 ...novChStyles,
 ...kochStyles,
 ...kladStyles,
 ...kladEastStyles,
 ...podStyles,
 ...babStyles,
 ...smrSouthStyles,
 ...northIndustrialStyles,
 ...northGap50Styles,
 ...westGapStyles,
 ...smrNorthStyles,
 ...parcelLockers.map(o=>[o.id,[o.color,o.roof||'#7c8585',1,o.height||2.0,'parcel-locker']]),
 ...albertMetalGarages.map(o=>[o.id,['#a6adac','#666e73',1,2.45,'garage']]),
 ...nadrazniStyles,
 ...viaductLowVolumes,
 ...Array.from(ceskaFronts,([id,m])=>[id,[m.wall,m.roof,m.levels,m.H,'ceska-front']]),
 ...tyrsovaFacades,
 [mrazekWorks.id,['#e2d5b9','#757776',3,10.22,'mrazek-works']],
 [afkClub.id,[afkClub.wall,afkClub.roof,2,afkClub.height,'afk-club']],
 ...Array.from(squareCrossHouses,([id,p])=>[id,['#e3dda8','#8e5140',2,p.eave,'square-cross']]),
 [square148.id,['#8d8069','#965342',square148.levels,square148.eave,'square-148']],
 [square679.id,['#e3e1da','#79504c',2,square679.eave,'square-679']],
 [square150.id,['#e1d3bb','#514f52',square150.levels,square150.eave,'square-150']],
 [113989799,['#e7c2bd','#87544d',3,10.8,'post-office']],
 [113989493,['#ead8be','#865443',3,12.4,'mas7']],
 [113988516,['#edcfb2','#8c4537',1,4.35,'mas9']],
 [square1065.id,['#d9b7ac','#7c7472',3,10.7,'mas11']],
 [113988941,['#e2d9a8','#a7aaab',1,3.8,'school-workshops']],
 [albert.id,['#e7e8e4','#394651',1,albert.height,'albert']],
 [570907968,['#f2dfc0','#a84e38',1,5.35,'penny']],
 [640382219,['#f3e5ce','#a84e38',1,5.35,'retail-east']],
 [273805440,['#735747','#5a5047',1,3.10,'coop-annex']],
 [273805369,['#e7d8c6','#777b70',1,4.3,'coop']],
 [113989527,['#e8a36f','#536451',1,3.8,'coop']],
 [113988425,['#ecebe7','#8e5e44',2,7.2,'bartova']],
 [iceYardAnnexId,['#cfb699','#b04c37',1,2.65,'ice-yard-annex']],
 [113990097,['#f6deb7','#804632',2,7.1,'wine']],
 [113988674,['#f1dea9','#9c5035',2,7.4,'bread']],
 // id OSM, fasáda, krytina, počet viditelných podlaží, výška po římsu, druh výzdoby
 ...Array.from(westSquareHouses,([id,m])=>[id,[m.wall,m.roof,m.levels,m.H,'west-square-row']]),
 ...Array.from(northSquareRow,([id,m])=>[id,[m.wall,m.roof,m.levels,m.H,'north-square-row']]),
 ...Array.from(townRow,([id,m])=>[id,[m.wall,m.roof,m.levels,m.H,m.style==='town'?'town':'town-row']]),
 [282549739,['#f6d69d','#c35130',3,13,'castle']],
 [282983784,['#ffe7ca','#bb5137',2,8,'arcade']],
 [1193193124,['#fae3c2','#bc5136',2,8,'arcade']],
 [113989518,['#eee9d6','#55534f',3,10.2,'monastery']],
 [trebetinChapel.id,['#eeeae0','#46454b',1,trebetinChapel.height,'small-sacred']],
 [282549737,['#eee9d6','#55534f',1,13,'chapel']],
 [283440785,['#f5f0e2','#a94732',1,12.4,'church']],
 [artsSchoolId,['#eee4c9','#a13d39',2,9.3,'arts']],
 [55935891,['#e9a08c','#93483b',2,7.4,'primary']],
 [113990104,['#777e78','#55594f',1,1.58,'station-shed']],
 [273611448,['#e2d29a','#505454',2,8.4,'station']],
 [busTerminal.id,busTerminal.spec],
 [113989789,['#b7b9b4','#424a4e',1,4.4,'firestation']],
 [113988467,['#f4ebcb','#6c5261',2,8,'hospital']],
 [113988606,['#eabe85','#995043',2,9,'museum']]
])
const xy=(A,B,f)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]
function clock(a,x,y,R){
 const {ellipse,line,P}=a
 ellipse(x,y,R,R,P.dark);ellipse(x,y,.86*R,.86*R,'#fff6c2')
 for(let j=0;j<12;j++)ellipse(x+Math.sin(j*.5236)*R*.7,y+Math.cos(j*.5236)*R*.7,.075*R,.075*R,P.ink)
 const {short,long}=clockHands(a.clockMinute)
 line([[x+short[0]*R,y-short[1]*R],[x,y]],P.ink,R*.15)
 line([[x,y],[x+long[0]*R,y-long[1]*R]],P.ink,R*.10)
 ellipse(x,y,.075*R,.075*R,P.ink)
}
function spire(a,x,y,s,kind){
 const {P,poly,line,box,ellipse,spark}=a
 const b=kind==='onion'
 let H=(b?10.4:15.5)*s,R=(b?3.9:3.3)*s
 if(b){
  box(x-R*.29,y-H*.88,R*.58,H*.85,P.ink)
  for(let i of [-1,1])box(x+i*R*.22,y-H*.79,R*.1,H*.33,P.leaf)
  for(let [Y,h,r] of [[y,H*.61,R],[y-H*.73,H*.27,R*.49]]){
   const ps=[[-.42,0],[-.64,-.11],[-1,-.28],[-1,-.43],[-.81,-.59],[-.28,-.8],[0,-1],[.28,-.8],[.81,-.59],[1,-.43],[1,-.28],[.64,-.11],[.42,0]]
   poly(ps.map(([u,v])=>[x+u*r,Y+v*h]),P.needle,P.ink)
   line(ps.slice(2,7).map(([u,v])=>[x+u*r,Y+v*h]),P.snow,s*.29)
   line([[x-r*.21,Y-h*.12],[x-r*.55,Y-h*.4],[x,Y-h]],P.leaf,s*.4)
  }
 }else{
  poly([[x-R,y],[x,y-H],[x+R,y],[x+.32*R,y+.8*s]],P.spruce,P.ink)
  poly([[x-R,y],[x,y-H],[x+.32*R,y+.8*s]],P.leaf)
  line([[x-R,y],[x,y-H],[x+.29*R,y+.72*s]],P.snow,.26*s)
  line([[x-R*.59,y],[x,y-H]],P.needle,.22*s)
 }
 let Y=y-H
 line([[x,Y+.2*s],[x,Y-3.5*s]],P.ink,s*.37);line([[x-s,Y-2.37*s],[x+s,Y-2.37*s]],P.ink,s*.38)
 line([[x,Y],[x,Y-3.5*s]],P.gold,s*.19);line([[x-s,Y-2.37*s],[x+s,Y-2.37*s]],P.gold,s*.2);spark(x,Y,s*.6)
}
function belfry(a,x,y,S,onion){
 const {box,poly,P,line,ellipse,glow}=a
 const h=(onion?19:22)*S,w=(onion?6.5:7.8)*S,Y=y-h,L=x-w*.61,R=x+w*.58,M=x+.23*w
 const g=onion?1.8:1.35
 
 poly([[L,y],[L,Y],[M,Y+S*g],[M,y+S]],onion?'#f4e5cb':'#f5f0e2',P.ink)
 poly([[R,y-.3*S],[R,Y-.18*S],[M,Y+S*g],[M,y+S]],onion?'#b8a18b':'#bcb8ad',P.ink)
 for(let j of [0,5.6,13]){
  line([[L-S*.24,Y+j*S],[M,Y+S*(j+g)],[R+.24*S,Y+(j-.18)*S]],P.wall,.7*S)
  line([[L-S*.22,Y+(j-.26)*S],[M,Y+S*(j+g-.26)],[R+.24*S,Y+(j-.42)*S]],P.snow,.35*S)
 }
 for(let [X,A] of [[(L+M)/2,1.44],[(R+M)/2,.77]]){
  poly([[X-S*A*.52,Y+4.6*S],[X-S*A*.52,Y+2.6*S],[X,Y+1.79*S],[X+S*A*.52,Y+2.6*S],[X+S*A*.52,Y+4.6*S]],P.dark,P.bark,.23*S)
  box(X,Y+2.8*S,.1*S,1.48*S,'#aa7247')
 }
 if(onion){clock(a,(L+M)/2,Y+1.05*S,S*1.1);clock(a,(R+M)/2,Y+1.4*S,S*.8)}
 else {ellipse((L+M)/2,Y+11.6*S,1.18*S,1.18*S,P.ink);ellipse((L+M)/2,Y+11.6*S,.8*S,.8*S,'#804e3e');for(let j=0;j<6;j++){let X=L+(M-L)*(j+.5)/6;line([[X-.3*S,Y+1.3*S],[X,Y+.9*S],[X+.3*S,Y+1.3*S]],'#d2c9b8',.22*S)}}
 glow((L+M)/2,y-2*S,10*S,'#ffae46',.52)
 spire(a,x,Y+.46*S,S,onion?'onion':'spire')
}
function roundTower(a,x,y,R,H,castle){
 const {box,P,line,poly,ellipse,s}=a,Y=y-H
 for(let j=0;j<12;j++){
  const t=(j+.5)/12
  const X=x-R+R*j/6,d=Math.sin(t*Math.PI)*R*.44
  box(X,Y+d,R/6+1,H,mix(castle?'#ffebc4':'#c9794c',P.shadow,.1+.57*t*t))
 }
 ellipse(x,y,R,R*.44,castle?'#fae3ba':'#b57650')
 ellipse(x,Y,R*1.14,R*.58,P.snow)
 if(castle){
  ellipse(x,Y,R*.75,R*.38,P.stone)
  for(let j=0;j<12;j++){
   let f=j*Math.PI/6,X=x+R*Math.cos(f),y0=Y+R*.5*Math.sin(f)
   box(X-R*.15,y0-R*.32,R*.34,R*.41,'#efd5ae');box(X-R*.16,y0-R*.38,R*.37,.6*s,P.snow)
  }
 }else poly([[x-R*1.17,Y],[x,Y-4*s],[x+R*1.17,Y]],P.ink,P.snow,.31*s)
 for(let i=3;i<H/s-1;i+=4)box(x-s*.56,Y+i*s,s*.82,1.45*s,P.dark)
}
// The southern extension of the west wing contains the passage.
// Match the actual outer-ring edges, not the camera-facing direction.
export function monasteryGate(p,q){
 const matches=(a,b)=>Math.hypot(p[0]-a[0],p[1]-a[1])<.2&&Math.hypot(q[0]-b[0],q[1]-b[1])<.2
 const ends=[[344.3,204.9],[361.2,248.3]],back=[[367.2,234.2],[370.8,244.5]]
 for(const [a,b,t] of [[...ends,.88],[...back,.5]]){
  if(matches(a,b))return 1-t
  if(matches(b,a))return t
 }
 return null
}
// Komenského: entrance positions matched to the address points in data/search.json.
const komenskehoDoors=new Map([
 ...druzstevniDoorRows,
 [849119749,[10,.526]],[849119750,[10,.488]],[849119752,[11,.506]],[849119751,[11,.482]],
 [1484771677,[11,.676]],[1484771678,[11,.515]],[1484771882,[7,.471]],[1484771883,[3,.465]],
 [282549743,[13,.878,.451,.122]],[55936016,[5,.8,.5,.205]],[55935883,[10,.86,.51,.21]]
])
export function komenskehoEntrances(id,j){
 const row=komenskehoDoors.get(id)
 return row?.[0]===j?row.slice(1).map(t=>1-t):[]
}
// A building-wide axis prevents each fragment of a long wall from inventing
// a different entrance count. Fractions use the renderer's q -> p direction.
export function apartmentFacadeLayout(b,j){
 const haska=haskaFacadeLayout(b,j);if(haska)return haska
 const ring=b.rings[0],edges=ring.map((p,i)=>{
  const q=ring[(i+1)%ring.length],dx=p[0]-q[0],dy=p[1]-q[1]
  return {p,q,dx,dy,len:Math.hypot(dx,dy),i}
 })
 const axis=edges.reduce((a,e)=>e.len>a.len?e:a,edges[0]),e=edges[j]
 if(!e||!e.len||!axis.len)return {windows:[],doors:[],stairs:[],blank:true}
 const ax=axis.dx/axis.len,ay=axis.dy/axis.len,project=p=>p[0]*ax+p[1]*ay
 const us=ring.map(project),min=Math.min(...us),max=Math.max(...us),span=max-min
 const tower=b.profile?.subtype==='tower',mapped=komenskehoDoors.has(b.id)||komBezMansards.has(b.id)
 const parallel=Math.abs(e.dx*ax+e.dy*ay)/e.len>.87
 const start=project(e.q),end=project(e.p),delta=end-start
 const local=u=>(u-start)/delta,inside=f=>f*e.len>.65&&(1-f)*e.len>.65
 const points=(a,z,step)=>{const n=Math.max(1,Math.round((z-a)/step));return Array.from({length:n},(_,i)=>a+(z-a)*(i+.5)/n)}
 const cross=ring.map(p=>-p[0]*ay+p[1]*ax),width=Math.max(...cross)-Math.min(...cross)
 const blank=!(b.profile?.multiWing&&e.len>=5)&&!parallel&&(!tower||span>width*1.25)&&!(b.profile?.modern&&e.len>=5)
 const windows=blank?[]:parallel&&!tower&&!b.profile?.multiWing?points(min,max,2.65).map(local).filter(inside).sort((a,b)=>a-b):points(0,1,1/Math.max(1,Math.round(e.len/2.65)))
 let doors=[],stairs=[]
 if(komBezMansards.has(b.id)){
  doors=(komBezMansards.get(b.id).doors.find(r=>r[0]===j)||[]).slice(1).map(t=>1-t);stairs=doors.slice()
 }else if(mapped){
  doors=[...komenskehoEntrances(b.id,j),...(estateRearDoorRows.get(b.id)||[]).filter(([edge])=>edge===j).map(([,t])=>1-t)]
  const row=komenskehoDoors.get(b.id),front=edges[row[0]]
  if(front&&parallel){stairs=komenskehoEntrances(b.id,row[0]).map(f=>local(project(front.q)+f*(project(front.p)-project(front.q)))).filter(inside)}
  else stairs=doors.slice()
 }else if(tower){
  if(j===axis.i)doors=[.5]
  stairs=doors.slice()
 }else if(parallel&&span>=5&&!b.profile?.multiWing){
  const sections=points(min,max,17)
  stairs=sections.map(local).filter(inside)
  doors=stairs.slice()
 }
 if(!mapped&&b.osm?.entrances){doors=b.osm.entrances[j]||[];stairs=doors.slice()}
 return {windows,doors,stairs,blank,rear:estateSouthBlocks.has(b.id)&&e.dx<0,front:estateSouthBlocks.has(b.id)&&e.dx>0}
}
// The two existing footway endpoints meet the opposite walls of the school.
export function schoolPassage(id,p,q){
 if(id!==55935891)return null
 const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)
 if(len<2.8)return null
 for(const [x,y] of [[587.5,289.1],[588.7,294.9]]){
  const t=((x-p[0])*dx+(y-p[1])*dy)/(len*len)
  if(t>0&&t<1&&Math.hypot(x-p[0]-t*dx,y-p[1]-t*dy)<.5)
   return {t:1-t,width:3.4,height:2.75}
 }
 return null
}
// Entrance on the mapped Komenského footway endpoint.
export function schoolEntrance(id,p,q){
 if(id!==55935891)return null
 const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)
 if(len<12)return null
 const t=((538.3-p[0])*dx+(309.3-p[1])*dy)/(len*len)
 return t>.08&&t<.92&&Math.hypot(538.3-p[0]-t*dx,309.3-p[1]-t*dy)<.35?1-t:null
}
function schoolCanopy(a,b){
 const ring=b.rings[0],{s,point,P,zbuf}=a
 for(let j=0;j<ring.length;j++){
  const p=ring[j],q=ring[(j+1)%ring.length],t=schoolEntrance(b.id,p,q)
  if(t===null)continue
  const [x,y]=xy(q,p,t),len=Math.hypot(p[0]-q[0],p[1]-q[1]),ux=(p[0]-q[0])/len,uy=(p[1]-q[1])/len
  const sign=(-uy*(539.6-x)+ux*(323.3-y))>=0?1:-1,nx=-uy*sign,ny=ux*sign
  const zh=(b.base-329)*RELIEF*s,faces=[]
  const v=(u,d,z)=>[...point(x+u*ux+d*nx,y+u*uy+d*ny,z,b.base),zh+z*s*UP]
  const face=(pts,col)=>{const ps=pts.map(p=>v(...p));faces.push({ps,col,key:zbuf?.face(b.id,ps)})}
  const prism=(u0,u1,d0,d1,z0,z1,col,top)=>{
   const r=[[u0,d0],[u1,d0],[u1,d1],[u0,d1]]
   face(r.map(([u,d])=>[u,d,z1]),top)
   for(let i=0;i<4;i++){const [u,d]=r[i],[U,D]=r[(i+1)%4];face([[u,d,z0],[U,D,z0],[U,D,z1],[u,d,z1]],mix(col,P.shadow,i%2?.15:.04))}
  }
  prism(-4.3,4.3,0,2.1,2.9,3.35,'#c7603b',mix('#b94b2e',P.snow,.66))
  for(const u of [-3.85,3.85])prism(u-.18,u+.18,1.65,2.02,0,2.9,'#a8a39c','#d2cdc4')
  return ()=>{for(const f of faces)a.paint(f.key,()=>a.poly(f.ps,f.col,P.ink+'70',.075*s))}
 }
}
// A concave wall polygon omits the opening down to ground level.
export function passageOutline(L,h,opening,s){
 if(!opening)return [[0,0],[L,0],[L,-h],[0,-h]]
 const x=L*opening.t,w=Math.min(opening.width*s/2,x*.9,(L-x)*.9),z=Math.min(opening.height*s*UP,h*.8)
 return [[0,0],[x-w,0],[x-w,-z],[x+w,-z],[x+w,0],[L,0],[L,-h],[0,-h]]
}
// Keep floors level while the visible bottom edge follows the same terrain
// as the pavement. Share the outline with depth testing and pointer picking.
export function slopeOutline(a,b,base,height,H,s){
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),n=Math.ceil(len/4)
 const L=len*s,h=H*UP*s,outline=[]
 for(let j=0;j<=n;j++){
  const t=j/n,z=height(a[0]+dx*t,a[1]+dy*t)
  outline.push([t*L,Math.max(-h*.85,(base-z)*RELIEF*s)])
 }
 return [...outline,[L,-h],[0,-h]]
}
function wallVertices({A,B,outline},zh){
 const L=outline.at(-2)[0]
 return outline.map(([x,y])=>[A[0]+(B[0]-A[0])*x/L,A[1]+(B[1]-A[1])*x/L+y,zh-y])
}
// Ground plan: 206/25 faces the square on edge 0, 208/23 on edge 5.
export function pharmacyFrontEdge(id){
 return id===113988631?0:id===113988508?5:null
}
// On these two buildings the former ground-floor garland crossed signage.
// Keep a small, shallow garland at the cornice around the building.
export function facadeGarlandPlacement(id,h,hw,s){
 if(pharmacyFrontEdge(id)!==null)return {y:-h+.42*s,bend:Math.min(.30*s,.035*h)}
 return {y:-hw*.94,bend:Math.min(s*.84,hw*.18)}
}
function facade(a,b,f){
 let {s,P,c,glow,line,box,poly,spark,ellipse}=a
 let {color,levels,kind,H,roof,rng,trim}=b
 let {A,B,len}=f
 const dx=B[0]-A[0],dy=B[1]-A[1],L=len*s,h=H*s*UP,heavy=['school','primary','bus'].includes(kind),church=kind==='church'||kind==='chapel'
 let shaded=mix(color,P.shadow,clamp(.015+.44*(1-dx/L)+.14*a.t+(dy<0?.09:0),.04,.7))
 const fac=f.outline,slope=dy/L,estate=komenskehoDoors.has(b.id)||komBezMansards.has(b.id),block=kind==='apartments'
 c.save();c.transform(dx/L,slope,0,1,A[0],A[1])
 poly(fac,shaded,P.ink+'bf',Math.min(1.05,s*.34))
 if(paintHaskaDoublehouse(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintRekreacniFacade(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintCtvrtkyWestRow(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintPotuckyFacade(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintSkbWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintCemeteryGarage(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintVysluniFacade(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintLockerAdjacentWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintParcelLockerWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintAlbertAreaWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintCapVillaWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintReservoirFacilityWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintPoolRestaurantWall(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintHavirnaFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(kind==='ceska-front'&&drawCeskaFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(paintStationFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(westSquareHouses.has(b.id)&&drawWestSquareFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(northSquareRow.has(b.id)&&drawNorthSquareFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(townRow.has(b.id)){
  if(drawTownRowFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 }
 // Keep decoration inside the actual facade even at overview zoom,
 // where the per-pixel building depth mask is not available.
 if(f.passage||f.sloped||!a.zbuf){a.path(fac);c.clip()}
 if(b.id===kralovceGreenGarage.id){
  // The actual stone front has a single sectional door, not a row of generic bays.
  a.path(fac);c.clip()
  const g=kralovceGreenGarage, stone=mix(g.wall,shaded,.24)
  box(0,-h,L,h*1.35,stone)
  if(s>2){
   const rowH=.13*s
   for(let j=1;j*rowH<h*1.1;j++){
    const y=-h+j*rowH, tint=mix(stone,j%3===0?P.bright:P.ink,j%3===0?.12:.17)
    box(0,y,L,Math.max(.35,.035*s),tint)
    for(let i=1;i*.46*s<L;i++)box((i*.46+(j%2)*.22)*s,y,.028*s,rowH,tint)
   }
  }
  box(0,-h,L,.095*s,mix(g.coping,P.shade,.24))
  if(f.j===g.frontEdge){
   const x=L*g.doorStart,W=L*(g.doorEnd-g.doorStart),D=Math.min(.76*h,2.1*s*UP)
   const z=f.outline.slice(0,-2).reduce((p,q)=>Math.abs(q[0]-x-W/2)<Math.abs(p[0]-x-W/2)?q:p)[1]
   box(x-.06*s,z-D-.055*s,W+.12*s,D+.06*s,mix(g.wall,P.ink,.38))
   box(x,z-D,W,D,mix(g.door,P.shade,.11+.27*a.t))
   if(s>1.3){
    for(let j=1;j<5;j++)box(x,z-D+j*D/5,W,.033*s,mix(g.door,g.wall,.53))
    for(const dy of [.14,.44,.74])box(x+.72*W,z-D+dy*D,.13*W,.075*D,g.glass)
   }
  }
  c.restore();return
 }
 if(f.sloped&&fac.some(p=>p[1]>0))box(0,0,L,Math.max(...fac.map(p=>p[1])),mix(shaded,P.stone,.55))
 if(dx<(block?.45:2)||s<(block?.35:.48)||len<1.6){c.restore();return}
 if(['purkynova-outbuilding','station-shed','ice-yard-annex','viaduct-low','viaduct-solar','ceska-workshop','ceska-ferrokont',ceskaServiceHall.kind].includes(kind)){c.restore();return}
 if(paintPruchodniFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(drawReviewedSchool(a,b,f,{L,h,tint:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(kind==='ctvrtky-block'&&f.j===ctvrtkyBlock.front){
  a.path(fac);c.clip()
  box(0,-.29*s,L,.29*s,mix('#6c5646',P.ink,.27*a.t))
  for(const u of ctvrtkyBlock.regular)for(const y of [-.78*h,-.38*h]){
   const x=L*u,W=Math.min(.064*L,2.1*s),D=.193*h
   box(x-W/2,y,W,D,mix('#f4eadc',P.shade,.25*a.t))
   box(x-W*.44,y+.08*D,W*.88,D*.83,mix('#526575',P.shadow,.36*a.t))
   for(const j of [-1,1])box(x+j*W*.155,y+.045*D,.07*s,D*.93,mix('#edeae3',P.shade,.28*a.t))
  }
  for(const u of ctvrtkyBlock.entrances){
   const x=L*u,W=.060*L,y=-.79*h,D=.45*h
   box(x-W/2,y,W,D,mix('#52645e',P.ink,.25*a.t))
   for(let j=0;j<5;j++)for(let k=0;k<8;k++)box(x-W/2+j*W/5+.05*s,y+k*D/8+.05*s,W/5-.085*s,D/8-.085*s,mix('#829590',P.shade,.18+.20*a.t))
   box(x-.039*L,-.316*h,.078*L,.042*h,mix('#93533f',P.ink,.29*a.t))
   box(x-.023*L,-.262*h,.046*L,.262*h,mix('#efece4',P.shade,.27*a.t))
   box(x-.016*L,-.238*h,.031*L,.119*h,mix('#425869',P.ink,.23*a.t))
  }
  c.restore();return
 }
 if(kind==='nadrazni-annex'){
  if(b.id===-170434&&f.j===2){
   const x=L*.46,w=Math.min(L*.41,1.9*s)
   box(x-w/2,-h*.72,w,h*.48,mix('#f4eddd',P.shadow,.16))
   box(x-w*.45,-h*.68,w*.90,h*.40,mix('#576872',P.shadow,.25))
   for(const f of [-1,1])box(x+f*w/6,-h*.70,.06*s,h*.44,mix('#f8ebd0',P.shadow,.17))
  }
  if(b.id===-170432&&f.j===3){
   box(L*.37,-h*.68,L*.22,h*.43,mix('#7e7259',P.shadow,.26))
   box(L*.41,-h*.65,L*.14,h*.35,mix('#626f78',P.shadow,.25))
  }
  c.restore();return
 }
 if(b.id===nadrazniFront.back&&f.westFacing){c.restore();return}
 if((kind==='nadrazni-six'||kind==='nadrazni-eight'||kind==='nadrazni-four')&&paintNadrazniFront(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)})){c.restore();return}
 if(kind==='elektro'){paintElektro(a,b,f,{L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});c.restore();return}
 if(kind==='valea'){paintValeaWall(a,f,L,h,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65));c.restore();return}
 if(kind==='mrazek-works'&&paintMrazekFront(a,f,L,h,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65))){c.restore();return}
 if(kind==='afk-club'){paintAfkFacade(a,f,L,h,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65));c.restore();return}
 if(kind==='bus-terminal'){
  drawBusTerminalFacade(a,L,h,f.j,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65));c.restore();return
 }
 if(kind==='square-cross'){
  drawCrossFacade(a,b,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='square-148'){
  drawSquare148Facade(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='square-679'){
  drawSquare679Facade(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='square-150'){
  drawSquare150Facade(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='arts-street-wing'){
  if(f.j===3){
   // The May 2026 Tyršova panorama shows a plain cream wall and the small,
   // close-set air/light openings in its northern third.
   for(const t of [.59,.616,.68,.704,.763,.785,.824,.854,.885]){
    const x=t*L,sz=(t>.81?.34:.46)*s,y=-h*(t>.81?.32:.35)
    box(x-sz*.56,y-.041*s,sz*1.14,(t>.81?.38:.63)*s,'#b29b8c')
    box(x-sz*.44,y,sz*.87,(t>.81?.31:.55)*s,'#593e39')
   }
  }
  c.restore();return
 }
 if(kind==='arts'||kind==='arts-annex'){
  const tone=col=>mix(col,P.shadow,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65))
  const frame=tone('#742f30'),glass=tone('#43545b'),cream=tone('#f4ead5'),stone=tone('#a69b8a')
  const front=f.j===civicFrontEdge(b.id)
  box(0,-.55*s,L,.55*s,stone)
  const pane=(X,Y,W,D,arch,lit)=>{
    const spring=arch?W*.45:0
    const shape=arch?[[X-W/2,Y+D],[X-W/2,Y+spring],[X-W*.35,Y+W*.12],[X,Y],[X+W*.35,Y+W*.12],[X+W/2,Y+spring],[X+W/2,Y+D]]:[[X-W/2,Y],[X+W/2,Y],[X+W/2,Y+D],[X-W/2,Y+D]]
    poly(shape,cream,cream,.28*s)
   poly(shape,lit?P.gold:glass,frame,.15*s)
    box(X-.045*s,Y+spring,.09*s,D-spring,frame)
    box(X-W/2,Y+D*.54,W,.085*s,frame)
  }
  if(front){
    const pitch=L/artsBays,W=Math.min(pitch*.56,1.8*s)
    // Rusticated joints sit behind the arched surrounds and the door.
    for(let j=1;j<=6;j++){
     const Y=-h*.46+j*h*.061
     line([[0,Y],[L,Y]],stone,.055*s)
     for(let k=j%2?0:1;k<artsBays;k+=2){
      const X=pitch*(k+.5)
      line([[X,Y],[X,Y+h*.061]],stone,.055*s)
     }
    }
    for(let j=0;j<artsBays;j++){
     const X=pitch*(j+.5),door=j===artsEntranceBay
    pane(X,-h*.83,W,h*.30,false,litWindow(b.id,kind,f.j,j,1,a.activity,a.t))
    box(X-W*.65,-h*.86,W*1.3,.16*s,cream)
     pane(X,-h*.43,door?W*1.12:W,door?h*.43:h*.33,true,!door&&litWindow(b.id,kind,f.j,j,0,a.activity,a.t))
     if(door){
      box(X-W*.52,-h*.22,W*1.04,h*.22,frame)
      box(X-W*.39,-h*.19,W*.32,h*.174,tone('#8c5141'))
      box(X+W*.07,-h*.19,W*.32,h*.174,tone('#8c5141'))
      box(X-W*.72,-.16*s,W*1.44,.16*s,stone)
     }
    }
    for(const Y of [-h*.49,-h*.46,-h+.18*s]){
     box(0,Y,L,.19*s,cream)
     box(0,Y+.19*s,L,.08*s,stone)
   }
  }else if(len>5&&f.j>=0&&kind!=='arts-annex'){
    const annex=kind==='arts-annex'
    const n=Math.max(1,Math.round(len/(annex?2.45:4.1))),pitch=L/n
    for(let j=0;j<n;j++){
     const X=pitch*(j+.5),W=Math.min(pitch*.42,1.26*s)
     pane(X,-h*(annex?.66:.31),W,h*(annex?.25:.20),false,litWindow(b.id,kind,f.j,j,0,a.activity,a.t))
     if(!annex)pane(X,-h*.83,W,h*.23,false,litWindow(b.id,kind,f.j,j,1,a.activity,a.t))
    }
    if(!annex)box(0,-h*.46,L,.16*s,cream)
  }
  if(kind==='arts'&&front)squareElpReflection(a,L,s,fac)
  c.restore();return
 }
 if(kind==='post-office'){
  const tone=col=>mix(col,P.shadow,clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65))
  const frame=tone('#f2e8df'),wood=tone('#75463a'),glass=tone('#536674'),hw=h/3
  box(0,-.65*s,L,.65*s,wood)
  const n=Math.max(1,Math.round(len/3.3)),pitch=L/n
  const corner=f.j===14,street=f.j===13,policeBay=Math.min(n-1,Math.floor(n*.78))
  const pane=(X,Y,W,D,lit)=>{box(X-W/2-.10*s,Y-.10*s,W+.20*s,D+.20*s,frame);box(X-W/2,Y,W,D,lit?P.gold:glass);box(X-.045*s,Y,.09*s,D,frame);box(X-W/2,Y+D*.32,W,.09*s,frame)}
  for(let k=0;k<3;k++)for(let j=0;j<n;j++){
   if(k===0&&(corner||(street&&(j===policeBay||j===Math.floor(n/2)))))continue
   pane(pitch*(j+.5),-hw*(k+.82),Math.min(pitch*.64,1.65*s),hw*.58,litWindow(b.id,kind,f.j,j,k,a.activity,a.t))
  }
  const sign=(X,Y,W,label,bg,fg)=>{box(X-W/2,Y,W,.46*s,tone(bg));if(s>=1.5){c.fillStyle=fg;c.font='bold '+Math.max(2,.30*s)+'px sans-serif';c.textAlign='center';c.fillText(label,X,Y+.34*s,W-.12*s)}}
  const door=(X,W)=>{box(X-W/2,-hw*.82,W,hw*.82,wood);pane(X,-hw*.77,W*.78,hw*.22,false);box(X-.05*s,-hw*.48,.10*s,hw*.48,frame);box(X-W*.65,-.18*s,W*1.3,.18*s,frame)}
  if(corner){const X=L/2,W=Math.min(L*.72,2.1*s);door(X,W);poly([[X-W*.62,-hw*.88],[X-W*.45,-hw*1.02],[X,-hw*1.08],[X+W*.45,-hw*1.02],[X+W*.62,-hw*.88]],tone('#73594b'));sign(X,-hw*1.20,L*.94,'ČESKÁ POŠTA','#164c91','#ffe34a')}
  if(street){const X=pitch*(policeBay+.5);door(X,Math.min(pitch*.64,1.65*s));sign(X+pitch*.46,-hw*.72,Math.min(pitch*.44,1.4*s),'MP LETOVICE','#24548c','#ffffff');const M=pitch*(Math.floor(n/2)+.5);door(M,Math.min(pitch*.60,1.5*s));box(M+pitch*.35,-hw*.55,.60*s,hw*.40,tone('#294e75'))}
  c.restore();return
 }
 if(kind==='primary'){
  const tint=clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65),tone=col=>mix(col,P.shadow,tint)
  const frame=tone('#f2eee5'),glass=tone('#526b78'),base=tone('#a6a09e'),orange=tone('#bc4c43')
  box(0,-h*.43,L,h*.43,base)
  if(f.schoolEntry!==null){
   box(0,-h*.86,L,h*.38,tone('#d7c9c4'))
   for(const [u,w] of [[.025,.11],[.31,.10],[.68,.125],[.88,.085]])box(L*u,-h*.44,L*w,h*.44,tone('#b87f79'))
  }
  box(0,-h,L,.24*s,tone('#93483b'))
  const pane=(X,Y,W,H,cols=2,lit=false)=>{
   box(X-W/2-.16*s,Y-.13*s,W+.32*s,H+.26*s,frame)
   box(X-W/2,Y,W,H,lit?P.gold:glass)
   for(let j=1;j<cols;j++)box(X-W/2+j*W/cols-.065*s,Y,.13*s,H,frame)
   box(X-W/2,Y+H*.61,W,.12*s,frame)
   box(X-W/2-.18*s,Y+H,W+.36*s,.12*s,frame)
  }
  const n=Math.max(1,Math.floor(len/3.35)),pitch=L/n
  for(let j=0;j<n;j++){
   const X=pitch*(j+.5),W=Math.min(pitch*.79,2.8*s)
   pane(X,-h*.84,W,h*.30,W>2*s?3:2,litWindow(b.id,kind,f.j,j,1,a.activity,a.t))
   if(f.schoolEntry!==null&&Math.abs(X-L*f.schoolEntry)<4.8*s)continue
   if(f.passage&&Math.abs(X-L*f.passage.t)<(f.passage.width*.5+.7)*s)continue
   if(f.schoolEntry!==null){
    if(j%5===0)pane(X,-h*.37,Math.min(W,1.6*s),h*.28,2,false)
    else if(j%3===0)pane(X,-h*.20,Math.min(W,1.5*s),h*.077,1,false)
    else if(j%3===1)pane(X,-h*.35,Math.min(W,.50*s),h*.24,1,false)
    else pane(X,-h*(j%2?.34:.24),Math.min(W,.53*s),h*.073,1,false)
   }else pane(X,-h*.29,Math.min(W,1.25*s),h*.13,2,false)
  }
  if(f.schoolEntry!==null){
   const X=L*f.schoolEntry,W=8.6*s
   box(X-W/2,-h*.45,W,h*.45,orange)
   box(X-W/2+.24*s,-h*.42,W-.48*s,h*.42,base)
   box(X-1.95*s,-h*.41,4.6*s,h*.41,frame)
   for(let j=0;j<3;j++){
    const u=X-1.82*s+j*1.48*s
    box(u,-h*.37,1.36*s,h*.35,glass)
    box(u,-h*.18,1.36*s,.09*s,frame)
   }
   box(X-3.85*s,-h*.42,1.55*s,h*.42,orange)
   box(X-3.72*s,-h*.34,1.30*s,.76*s,frame)
   if(s>2){c.fillStyle=tone('#9a4635');c.font='bold '+Math.max(3,.32*s)+'px sans-serif';c.textAlign='center';c.fillText('ZŠ',X-3.07*s,-h*.34+.32*s,1.18*s);c.fillText('Letovice',X-3.07*s,-h*.34+.63*s,1.18*s)}
  }
  c.restore();return
 }
 if(kind==='mas7'){
  drawSquare216Facade(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='mas11'){
  drawSquare1065Wall(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});drawSquareFrontGarland(a,b.id,f.j,L,h);c.restore();return
 }
 if(kind==='mas9'&&f.j===0){
  const trim='#f6e5ca',glass='#33485d',oak='#714035'
  const pane=(x,y,w,d,col=oak)=>{
   box(x-w/2-.09*s,y-.09*s,w+.18*s,d+.18*s,col)
   box(x-w/2,y,w,d,glass)
   box(x-.045*s,y,.09*s,d,col);box(x-w/2,y+d*.29,w,.085*s,col)
  }
  const arch=(x,w,d)=>{
   box(x-w/2,-d,w,d,oak)
   c.beginPath();c.arc(x,-d,w*.5,Math.PI,2*Math.PI);c.fillStyle=oak;c.fill()
   pane(x,-d,w*.77,d-.15*s)
  }
  box(0,-h,L,.21*s,trim)
   box(0,-.4*s,L,.4*s,'#b76043')
   for(const u of [.08,.32,.53,.9])pane(L*u,-2.14*s,2.28*s,1.72*s,u===.9?'#25588a':oak)
   for(const u of [.2,.67,.8])arch(u*L,1.45*s,2.07*s)
   box(.693*L,-3.37*s,L*.24,.59*s,'#245385')
   c.fillStyle='#ffda65';c.font='bold '+s*.46+'px sans-serif';c.textAlign='center'
   c.fillText('TRAFIKA',L*.813,-2.92*s,L*.21)
  c.restore();return
 }
 if(kind==='albert'){
  drawAlbertWall(a,{j:f.j,L,h,shade:clamp(.05+.35*(1-dx/L)+.2*a.t,.04,.65)});c.restore();return
 }
 if(kind==='coop-annex'){
  // Photograph August 2026: low flat-roof shop with a deep dark timber
  // fascia and orange-red shopfront, not a residential house.
  // Wall profile remains recessed beneath the continuous timber fascia.
  box(0,-.17*s,L,.17*s,'#6a6157')
  if([2,4].includes(f.j)&&len>2.4){
   const X=.12*L,W=.78*L,Y=-h+.86*s*UP,D=h-.98*s*UP
   box(X,Y,W,D,'#b74529')
   const n=f.j===4?4:3
   for(let i=0;i<n;i++){
    const x=X+W*i/n,w=W/n
    box(x+.065*s,Y+.16*s,w-.13*s,D*.70,'#e68c3b')
    box(x+.18*s,Y+.28*s,w-.36*s,D*.30,'#67716c')
    box(x+.12*s,Y+D*.66,w-.24*s,D*.29,'#c85731')
   }
   if(f.j===2){const x=X+W*.15;box(x,Y+.09*s,W*.46,D-.09*s,'#493528');box(x+.09*s,Y+.16*s,W*.46-.18*s,D*.61,'#54646a');box(x+W*.21,Y+D*.71,.055*s,.18*s,'#d7cdb5')}
  }
  c.restore();return
 }
 if(['penny','coop','retail-east'].includes(kind)){
  retailWall(a,b,f.j,L,h,len)
  c.restore();return
 }
 if(kind==='firestation'){
  const office=b.wing==='office',front=office&&f.j===3
  if(front)box(0,-h,.49*L,h,mix('#626c78',P.shadow,.26*a.t))
  box(0,-h,L,.24*s,'#343f49');box(0,-.24*s,L,.24*s,'#747679')
  if(!office&&f.j===0){
   const pitch=L/4,D=h-.91*s
   box(0,-h,L,.91*s,'#465668')
   if(s>1.45)for(let x=.17*s;x<L-.05*s;x+=.29*s)line([[x,-h+.065*s],[x,-h+.84*s]],'#6d8294a0',.035*s)
   if(s>1.3){
    c.fillStyle='#f6fafc';c.font='bold '+(.78*s)+'px sans-serif';c.textAlign='center'
    c.fillText('HASIČI LETOVICE',L/2,-h+.73*s,L*.8)
   }
   for(let j=0;j<4;j++){
    const X=pitch*(j+.5),W=pitch*.84,left=X-W/2
    box(left,-D,W,D,'#3b4149')
    box(left+.12*s,-D+.12*s,W-.24*s,D-.12*s,'#aa3028')
    box(left+.09*s,-D+.30*s,W-.18*s,.63*s,'#969fa1')
    for(let k=0;k<4;k++)box(left+W*(.034+k*.235),-D+.34*s,W*.226,.55*s,'#344554')
    for(let k=1;k<5;k++)box(left,-D+k*D/5,W,.045*s,'#792e2c')
    if(j===3){box(X-.56*s,-2*s,1.12*s,2*s,'#969fa1');box(X-.49*s,-1.93*s,.98*s,1.93*s,'#9b3029')}
    if(j<3){const q=(j+1)*pitch;box(q-.16*s,-D+.24*s,.32*s,.30*s,a.t>.22?'#f8ce81':'#e6d6c6')}
   }
  }else if(len>4){
   const n=front?4:Math.floor(len/3.5)
   for(let k=0;k<levels;k++)for(let j=0;j<n;j++){
    if(front&&!k&&j>1)continue
    const X=L*(j+.5)/n,Y=-s*(2.6+k*3.25)
    box(X-.87*s,Y,1.74*s,1.48*s,'#e1e3df')
    for(let m of [-.74,.06])box(X+m*s,Y+.1*s,.68*s,1.22*s,'#425c71')
   }
  }else if(office&&f.j===4){
   const W=Math.min(2.6*s,.76*L),X=(L-W)/2
   box(X,-3.05*s,W,3.05*s,'#a4a8a4');box(X+.09*s,-2.93*s,W-.18*s,2.93*s,a.t>.28?'#657d92':'#426575')
   box(X+W*.48,-2.92*s,.10*s,2.91*s,'#bec2bf');box(X,-.96*s,W,.09*s,'#a9b5b4')
  }
  c.restore();return
 }
 if(b.id===394959474){
  const tone=mix('#ba927d',P.shadow,.16+a.t*.22)
  box(0,-h*.83,L,h*.16,tone)
  box(0,-h*.45,L,h*.15,tone)
 }
 if(kind==='garage'||kind==='utility'){
  box(0,-.26*s,L,.26*s,mix(shaded,P.stone,.52))
  box(0,-h,L,.18*s,mix(shaded,P.ink,.4))
  if(kind==='garage'&&b.doorEdges?.has(f.j)){
   const n=Math.max(1,Math.round(len/3.15)),pitch=L/n
   for(let j=0;j<n;j++){
    const W=Math.min(pitch*.86,2.65*s),X=pitch*(j+.5),Hh=Math.min(h*.83,2.08*s*UP),left=X-W/2
    const colors=['#65716e','#7c827c','#8b7765','#777c84','#a19b8b']
    const door=mix(colors[Math.abs(b.id+j)%colors.length],P.shadow,.2+.22*a.t)
    box(left-.11*s,-Hh-.12*s,W+.22*s,Hh+.12*s,mix(shaded,P.ink,.52))
    box(left,-Hh,W,Hh,door)
    if(s>1.3){
     for(let k=1;k<5;k++)box(left,-Hh+Hh*k/5,W,.065*s,mix(door,P.ink,.4))
     box(X-.045*s,-Hh,.09*s,Hh,mix(door,P.ink,.48))
     box(X+.13*s,-Hh*.37,.24*s,.08*s,P.dark)
    }
   }
  }else if(kind==='utility'&&f.len>=3&&f.j===0){
   const W=Math.min(L*.5,1.7*s)
   box((L-W)/2,-Math.min(h*.75,1.9*s),W,Math.min(h*.75,1.9*s),P.bark)
  }
  c.restore();return
 }
 if(kind==='apartments'&&b.id!==113988631){
  const hw=h/levels,tower=b.profile?.subtype==='tower',layout=apartmentFacadeLayout(b,f.j)
  const blankEnd=layout.blank,n=layout.windows.length,pitch=Math.min(2.65*s,L/Math.max(1,n)),entrances=layout.doors.map(t=>t*L)
  const stairSlots=layout.stairs.map(t=>t*L)
  const concrete=mix(shaded,P.stone,.36),accent=mix(shaded,'#818f91',.44),baseColor=mix(shaded,P.shadow,.46)
  const sections=tower?1:Math.max(1,Math.round(len/17)),sectionWidth=L/sections
  box(0,-h,L,.32*s,mix(concrete,P.ink,.38))
  box(0,-Math.min(hw*.24,.65*s),L,Math.min(hw*.24,.65*s),baseColor)
  if(b.profile?.mansard){box(0,-.8*s,L,.8*s,mix(shaded,'#9b8b7b',.5));for(let j=0;j<n;j++){const X=layout.windows[j]*L;if(!entrances.some(e=>Math.abs(X-e)<pitch*.6))box(X-.31*s,-.6*s,.62*s,.32*s,'#41576a')}}
  // Windowless end walls retain only concrete seams and any mapped entrance.
  for(let j=0;j<n;j++){
   const X=layout.windows[j]*L
   const stair=stairSlots.some(e=>Math.abs(X-e)<=pitch*.5)
   const balcony=!b.profile?.mansard&&!layout.rear&&!stair&&len>=10&&n>=3&&(b.profile?.modern?j%3===1:layout.front?j%3!==0:tower?j%3===1:j%3===2)
   if(stair)box(X-pitch*.37,-h+.32*s,pitch*.74,h-.75*s,mix(shaded,accent,.55))
   if(balcony&&!b.profile?.modern)box(X-pitch*.46,-h+.32*s,pitch*.92,h-.75*s,accent)
   for(let k=0;k<levels;k++){
    const top=-hw*(k+.79),hi=hw*(b.profile?.modern&&k===0?.34:stair?.40:.51),W=Math.min(pitch*(b.profile?.modern?.81:stair?.52:.69),(b.profile?.modern?2.45:stair?1.15:1.86)*s),left=X-W/2
    const lit=litWindow(b.id,kind,f.j,j,k,a.activity,a.t,b.nightWindows)
    if(k===0&&entrances.some(e=>Math.abs(X-e)<pitch*.6))continue
    box(left-.08*s,top-.08*s,W+.16*s,hi+.16*s,concrete)
    box(left,top,W,hi,lit?P.gold:estate?'#344b60':mix(P.water,P.ink,.62))
    if(s>1.2)box(X-.055*s,top,.11*s,hi,concrete)
    if(balcony&&k>0){
     const bw=Math.min(pitch*.91,2.75*s),base=top+hi+.07*s
     box(X-bw/2,base-hw*.32,bw,hw*.32,b.profile?.modern?mix('#41484c',P.shadow,.2):layout.front?mix(b.id===282549743?'#946c61':b.id===55935883?'#78856b':'#9e4545',P.shadow,.16*a.t):mix(accent,P.ink,.31))
     if(s>1.15)for(let q=1;q<4;q++)box(X-bw/2+bw*q/4,base-hw*.30,.055*s,hw*.29,concrete)
     box(X-bw/2-.08*s,base,bw+.16*s,.19*s,concrete)
     box(X-bw/2-.08*s,base-.035*s,bw+.16*s,.075*s,P.snow)
    }
   }
  }
  for(const X of entrances){
    const W=Math.min(1.75*s,2*X*.85,2*(L-X)*.85),D=Math.min(hw*.89,2.25*s*UP),rise=layout.front?.73*s*UP:0
    box(X-W*.56,-D-.12*s-rise,W*1.12,D+.12*s,mix(concrete,P.ink,.3))
    box(X-W/2,-D-rise,W,D,layout.rear?'#705245':'#344b60')
    box(X-W*.4,-D*.88-rise,W*.8,D*.48,mix(P.water,P.ink,.3))
    if(s>.85){box(X-.065*s,-D-rise,.13*s,D,concrete);box(X-W*.7,-D-.2*s-rise,W*1.4,.15*s,P.snow)}
   }
   if(!blankEnd&&s>1.1)for(let j=1;j<sections;j++)box(j*sectionWidth-.075*s,-h+.3*s,.15*s,h-.8*s,mix(shaded,P.ink,.23))
  if(s>1.3)for(let k=1;k<levels;k++)box(0,-k*hw,L,.065*s,mix(shaded,P.ink,.15))
  c.restore();return
 }
 if(kind==='small-sacred'&&[trebetinChapel.id,slatChapel.id,mezChapel.id,lhoChapel.id,kneChapel.id,zabChapel.id,jasChapel.id,novChapel.id,kladChapel.id].includes(b.id)){
  const chapel=[...lhoKneChapels,zabChapel,jasChapel,novChapel,kladChapel].find(q=>q.id===b.id)??(b.id===mezChapel.id?mezChapel:b.id===slatChapel.id?slatChapel:trebetinChapel)
  box(0,-.32*s,L,.32*s,mix(shaded,P.stone,.30))
  if(b.id===jasChapel.id||b.id===novChapel.id){
   if(len>2.9){for(const x of [.30,.70]){
    box(L*x-.37*s,-h*.63,.74*s,.9*s,'#7b695a')
    box(L*x-.28*s,-h*.59,.56*s,.72*s,'#667d83')
   }}else if(f.j===3||f.j===4)box(L*.18,-h*.63,L*.64,h*.63,'#955950')
   c.restore();return
  }
  const arc=(x,y,w,round,bottom,col)=>{
   const q=[[x-w/2,bottom],[x-w/2,y+round],[x-w*.36,y+round*.3],[x,y],[x+w*.36,y+round*.3],[x+w/2,y+round],[x+w/2,bottom]]
   poly(q,col)
  }
  arc(L*.5,-h*.99,L*.81,h*.12,-h*.82,mix('#f4efe4',shaded,.3))
  if(b.id===kneChapel.id&&f.j===chapel.door){
   box(L*.31,-h*.59,L*.38,h*.59,'#365340')
   box(L*.62,-h*.93,L*.31,h*.27,'#f3eee1')
   const X=L*.775,Y=-h*.80,R=L*.106
   line(Array.from({length:11},(_,i)=>[X+R*Math.cos(Math.PI*i/10),Y+R*.8*Math.sin(Math.PI*i/10)]),'#6699c4',.085*s)
   line([[X,Y-.12*s],[X+.07*s,Y+.13*s]],'#676d70',.045*s)
   c.restore();return
  }
  if(f.j===chapel.door){
   arc(L*.5,-h*.58,L*.38,h*.12,0,mix('#6c5845',P.shadow,.2))
   box(L*.45,-h*.43,L*.16,h*.43,mix('#684737',P.shadow,.24))
  }
  if(f.j===chapel.door||f.j===0)
   ellipse(L*.5,-h*.73,L*.085,L*.085,f.j===0?mix(shaded,'#988d7e',.28):mix('#61584c',P.shadow,.42))
  c.restore();return
 }
 if(kind==='small-sacred'){
  box(0,-.35*s,L,.35*s,mix(shaded,P.stone,.45))
  const n=Math.max(1,Math.floor(len/3.4)),pitch=L/n
  for(let j=0;j<n;j++){
   const X=pitch*(j+.5),door=f.j===0&&j===Math.floor(n/2),W=Math.min(pitch*.58,(door?1.05:.7)*s),bottom=door?0:-h*.35,top=bottom-Math.min(h*.55,(door?1.9:1.1)*s*UP)
   poly([[X-W/2,bottom],[X-W/2,top+W*.45],[X,top],[X+W/2,top+W*.45],[X+W/2,bottom]],door?P.bark:P.dark)
  }
  c.restore();return
 }
 box(0,-s*.7,L,s*.7,kind==='bartova'?'#754c38':mix(shaded,P.stone,.58))
 if(kind==='chapel'){
  // Photo reference: the west-facing front has a single axial portal and
  // a narrow upper window; nave windows occupy only the upper wall.
  const stone=mix('#b1a895',shaded,.3),cornice=mix('#e2dcc8',shaded,.3)
  box(0,-1.05*s,L,1.05*s,stone)
  box(0,-h,L,.32*s,cornice)
  box(0,-h+.44*s,L,.17*s,trim)
  const arch=(x,w,z,height,round,col)=>{
   const y=-z*s*UP,top=y-height*s*UP,R=w*s/2,spring=top+round*s*UP
   poly([[x-R,y],[x-R,spring],[x-R*.83,top+round*s*UP*.36],[x-R*.46,top+round*s*UP*.1],[x,top],[x+R*.46,top+round*s*UP*.1],[x+R*.83,top+round*s*UP*.36],[x+R,spring],[x+R,y]],col)
  }
  const window=(x,z,w,hi)=>{
   arch(x,w+.32,z,hi+.15,.65,trim)
   arch(x,w,z+.08,hi-.08,.55,P.dark)
   if(s>1.5){
    line([[x,-(z+.17)*s*UP],[x,-(z+hi-.46)*s*UP]],P.bark,.09*s)
    for(const f of [.33,.66])box(x-w*s*.47,-(z+hi*f)*s*UP,w*s*.94,.08*s,P.bark)
    box(x-(w+.3)*s/2,-z*s*UP,(w+.3)*s,.15*s,cornice)
   }
  }
  if(f.entry){
   const X=L/2
   // The photographed facade has a central shallow risalit, pilasters,
   // a strong continuous cornice and a smaller triangular pediment.
   const plinth=mix('#ada38d',shaded,.24),light=mix('#f4efdc',shaded,.25)
   const W=L*.55,left=X-W/2,right=X+W/2
   box(left,-h,W,h-.95*s,light)
   for(const x of [.035*L,.965*L,left,right]){
    const w=.43*s
    box(x-w/2,-h+.8*s,w,h-1.85*s,cornice)
    box(x-w*.77,-h+.42*s,w*1.54,.48*s,trim)
    box(x-w*.72,-1.45*s,w*1.44,.45*s,plinth)
    box(x+w/2-.08*s,-h+.9*s,.08*s,h-2.0*s,stone)
   }
   box(0,-h+.05*s,L,.25*s,stone)
   box(0,-h-.06*s,L,.18*s,trim)
   box(0,-h+.36*s,L,.18*s,cornice)
   box(left-.25*s,-h+.58*s,W+.5*s,.22*s,trim)
   arch(X,2.2,0,4.35,1.0,stone)
   arch(X,1.84,.12,4.0,.9,'#694033')
   if(s>1.4){
    line([[X,-.12*s],[X,-3.22*s*UP]],'#352b29',.09*s)
    for(const dir of [-1,1])for(let n=0;n<3;n++)line([[X+dir*.1*s,-(.65+n*.87)*s*UP],[X+dir*.77*s,-(.9+n*.87)*s*UP]],'#89604a',.085*s)
    for(const dir of [-1,1])box(X+dir*.16*s-.045*s,-1.64*s,.09*s,.15*s,'#b7945c')
   }
   box(X-1.22*s,-.12*s,2.44*s,.16*s,cornice)
   window(X,6.65,1.16,2.72)
   box(X-.79*s,-6.61*s*UP,1.58*s,.14*s,stone)
  }else if(len>18){
   // Four high, small round-headed windows on the exposed nave side.
   for(let j=0;j<4;j++)window(L*(j+.65)/4.3,8.05,1.18,2.85)
   for(let j=0;j<=4;j++){const x=Math.min(L-.25*s,Math.max(0,L*j/4-.18*s));box(x,-h+.63*s,.33*s,h-1.68*s,cornice)}
  }
  c.restore();return
 }
 if(s>.98&&kind!=='bartova'){
  box(0,-h,L,s*.38,mix(shaded,P.dark,.47))
  box(0,-h+s*.43,L,s*.22,trim)
  for(let j=1;j<levels;j++){
   box(0,-j*h/levels,L,s*.27,mix(shaded,P.ink,.34))
   box(0,-j*h/levels-s*.12,L,s*.2,trim)
  }
  for(let j=0;j<2;j++){
   let X=j?L-s*.38:0
   box(X,-h+.55*s,s*.36,h-.7*s,trim)
   if(b.spec&&s>2.2)for(let y=-h+s;y<-s*.69;y+=s*.87)box(X,y,s*.45,s*.15,P.wall)
  }
  if(heavy)box(0,-h/levels,L,h/levels,kind==='primary'?'#9b9097':'#828190')
  if(kind==='station')box(0,-.37*s,L,.37*s,mix('#333537',P.shadow,.2))
  if(kind==='bartova')box(0,-.55*s,L,.55*s,'#754c38')
 }
 if(kind==='bartova'){
  const west=f.j===3,n=west?2:f.j===0?5:3
  const row=(n,k,ww)=>{for(let i=0;i<n;i++){const X=L*(i+.5)/n,w=Math.min(L/n*.73,ww*s),y=-h*(k===0?.37:.86),hh=h*.20
   box(X-w/2-.10*s,y-.08*s,w+.20*s,hh+.16*s,'#854b37');box(X-w/2,y,w,hh,mix(P.dark,'#8ba4b5',.25));if(s>1.4)for(let j=1;j<(west&&k===1?3:2);j++)line([[X-w/2+w*j/(west&&k===1?3:2),y],[X-w/2+w*j/(west&&k===1?3:2),y+hh]],'#854b37',.10*s)
  }}
  row(n,1,west?3.2:1.8);row(west?3:n,0,west?2.45:1.8)
  if(west){box(L*.10,-h*.39,1.25*s,h*.39,'#9b5038');box(L*.10+.17*s,-h*.36,.91*s,h*.24,'#526976')}
  c.restore();return
 }
 if(kind==='tower'){c.restore();return}
 const columns=Math.max(1,Math.floor((len-.6)/(church?4.1:heavy?3.2:kind==='castle'?3.45:kind==='monastery'?4.15:2.86)))
 const pitch=(L-s*.68)/columns,hw=h/levels,door=noNadrazniStreetDoor(b.id,f.j)||f.gate!=null||f.passage||b.osm?.entrances?-1:church?(f.entry?Math.floor(columns/2):-1):len>5&&len<60?Math.floor(columns/2):-1
 const gateX=f.gate==null?null:L*f.gate,gateW=Math.min(4.5*s,L*.55)
 for(let j=0;j<columns;j++){
  const X=s*.34+pitch*(j+.5)
  for(let k=0;k<levels;k++){
   if(k===0&&b.id===113988631&&f.j===pharmacyFrontEdge(b.id))continue
   if(k===0&&(gateX!=null&&Math.abs(X-gateX)<gateW*.5+s*.9||f.passage&&Math.abs(X-L*f.passage.t)<(f.passage.width*.5+.9)*s||f.mappedDoors?.some(d=>Math.abs(X-L*d.t)<1.2*s)))continue
   let isDoor=j===door&&k===0,isArch=church||(!k&&['arcade','arts'].includes(kind))
   let wid=Math.min(pitch*.71,(heavy?2.36:isDoor?1.74:kind==='church'?1.25:church?1.95:kind==='bartova'&&k===0?2.1:1.38)*s)
   let hi=hw*(isDoor?.75:kind==='church'?.72:isArch?.64:heavy?.57:.494),top=-hw*(k+.75)
   let left=X-wid/2,lit=litWindow(b.id,kind,f.j,j,k,a.activity,a.t)
   if(s<1.32){box(left,top,wid,hi,lit?P.gold:P.dark);continue}
   let F=s*.22
   if(isArch&&church){
    // The real churches have continuous arched window openings, not rectangular window caps.
    const shoulder=top+wid*.7,bottom=top+hi,arch=(w,t)=>[[X-w/2,bottom],[X-w/2,shoulder],[X-w*.38,top+wid*.25],[X,top-t],[X+w*.38,top+wid*.25],[X+w/2,shoulder],[X+w/2,bottom]]
    poly(arch(wid+2*F,F),trim);poly(arch(wid,0),P.dark)
    if(s>2.25)line([[X,shoulder],[X,bottom]],P.bark,.12*s)
    continue
   }else if(isArch){
    ellipse(X,top+wid*.14,wid*.72,wid*.85,trim);ellipse(X,top+wid*.14,wid*.58,wid*.72,P.dark)
    if(lit)ellipse(X,top+wid*.17,wid*.4,wid*.48,P.light)
   }else if(!isDoor&&b.spec&&k>0&&s>2.5){
    poly([[left-F,top-F],[X,top-F*2.9],[left+wid+F,top-F]],trim)
   }
   box(left-F,top-F,wid+2*F,hi+F*2,trim)
   box(left,top,wid,hi,P.dark)
   let pane=lit?(stableRoll(b.id,f.j,j,k,'warm')>.52?'#ffe285':'#ffb335'):mix(P.ink,P.water,.44)
   if(lit)glow(X,top+hi*.53,wid*1.65,'#ff9220',.15+a.t*.31)
   box(left+.14*s,top+.16*s,wid-.29*s,hi-.32*s,pane)
   if(lit&&s>=2)box(left+.2*s,top+.18*s,wid-.47*s,hi*.38,P.light)
   if(isDoor){
    box(left+.1*s,top+hi*.47,wid-.16*s,hi*.53,P.bark)
    box(X+s*.24,top+hi*.76,.24*s,.27*s,P.gold)
    box(left-s*.25,-.28*s,wid+.52*s,.32*s,P.snow)
   }
   if(s>2.25&&dx/L>.24){
    box(X-.06*s,top,.12*s,hi,P.bark)
    box(left,top+hi*.47,wid,.13*s,P.bark)
    box(left-F,top+hi,wid+2*F,s*.16,P.snow)
    if(heavy)for(let m of [-1,1])box(X+m*wid*.24,top,.14*s,hi,trim)
   }
  }
 }
 for(const d of (noNadrazniStreetDoor(b.id,f.j)||b.id===113988631&&f.j===pharmacyFrontEdge(b.id)?[]:f.mappedDoors||[])){
  const X=L*d.t,W=Math.min(1.35*s,X*1.6,(L-X)*1.6),D=Math.min(2.15*s*UP,h*.8)
  box(X-W*.58,d.y-D-.1*s,W*1.16,D+.1*s,trim)
  box(X-W/2,d.y-D,W,D,P.bark)
  if(s>1.3)box(X+W*.28,d.y-D*.42,.10*s,.10*s,P.gold)
 }
 if(gateX!=null){
  const w=gateW/2,hg=Math.min(hw*1.04,3.55*s),spring=hg*.69
  const arch=(r,H)=>[[gateX-r,0],[gateX-r,-spring],[gateX-r*.87,-H*.89],[gateX-r*.5,-H*.98],[gateX,-H],[gateX+r*.5,-H*.98],[gateX+r*.87,-H*.89],[gateX+r,-spring],[gateX+r,0]]
  poly(arch(w+.24*s,hg+.19*s),mix(trim,P.stone,.35),P.ink,.12*s)
  poly(arch(w,hg),'#343538')
  poly([[gateX-w,0],[gateX+w,0],[gateX+w*.62,-.52*s],[gateX-w*.62,-.52*s]],mix(P.stone,P.shadow,.46))
  line([[gateX-w,-spring],[gateX-w,0]],P.stone,.13*s)
 }
  // Address-matched ground-floor frontage. Reference: Magistra page photo
  // (2019): pale yellow plaster, dark wood and green awning/cross. The
  // existing height and footprint are retained; dimensions are stylized.
  if(b.id===113988631&&f.j===pharmacyFrontEdge(b.id)&&s>=.85&&len>8){
   const X=L*.23,W=Math.min(8.4*s,L*.40),H=Math.min(hw*.96,3*s)
   box(X-W/2,-H,W,H,mix('#eddfb6',P.shadow,.16+.16*a.t))
   box(X-W*.39,-H*.76,W*.78,H*.75,'#563e32')
   box(X-W*.36,-H*.68,W*.26,H*.57,'#40535c')
   box(X-W*.065,-H*.68,W*.26,H*.57,'#40535c')
   box(X+W*.23,-H*.68,W*.13,H*.67,'#3b4548')
   box(X-W*.04,-H*.52,W*.03,H*.3,'#e1d3b2')
   poly([[X-W*.43,-H*.98],[X+W*.43,-H*.98],[X+W*.48,-H*.79],[X-W*.48,-H*.79]],'#238047')
   const cross=X+W*.43,y=-H*.90,r=Math.min(.48*s,H*.17)
   box(cross-r*.25,y-r,r*.5,r*2,'#44d075');box(cross-r,y-r*.25,r*2,r*.5,'#44d075')
   // User photo 2023-05-29: closed dark double doors with arched head,
   // to the right of the pharmacy. Relative dimensions are stylized.
   const G=L*.55,R=Math.min(2.15*s,L*.12),D=Math.min(hw*.99,3.5*s),spring=D*.72
   const arch=(r,d)=>[[G-r,0],[G-r,-spring],[G-r*.7,-d*.92],[G,-d],[G+r*.7,-d*.92],[G+r,-spring],[G+r,0]]
   poly(arch(R+.16*s,D+.13*s),'#d0c4ae')
   poly(arch(R,D),'#302d2b')
   box(G-.045*s,-D*.96,.09*s,D*.96,'#77685b')
   for(const side of [-1,1])box(G+side*R*.5-.07*s,-D*.37,.14*s,.10*s,'#9b8b73')
   // Asia Bistro: photo 2023-05-29; stylized within the same OSM frontage.
   const B=L*.69,BW=L*.28,BH=H*.94
   box(B,-BH,BW,BH,'#783e30')
   box(B+BW*.04,-BH*.73,BW*.25,BH*.73,'#403a35')
   box(B+BW*.09,-BH*.67,BW*.15,BH*.49,'#52636d')
   box(B+BW*.35,-BH*.73,BW*.61,BH*.68,'#52636d')
   box(B+BW*.35,-BH*.73,BW*.61,BH*.20,'#c84c24')
   for(let j=0;j<4;j++){
    const q=B+BW*(.38+j*.145)
    box(q,-BH*.69,BW*.11,BH*.12,'#e7aa55')
    ellipse(q+BW*.055,-BH*.63,BW*.035,BH*.035,'#91452c')
   }
   box(B,-BH,BW,BH*.23,'#f3d54b')
   if(s>=2){c.fillStyle='#a52b20';c.font='bold '+Math.max(3,.52*s)+'px sans-serif';c.textAlign='center';c.fillText('ASIA BISTRO',B+BW*.5,-BH*.83,BW*.94)}
   if(s>=2){c.fillStyle='#fefbf2';c.font='bold '+Math.max(3,.55*s)+'px sans-serif';c.textAlign='center';c.fillText('LÉKÁRNA',X,-H*.83,W*.65)}
  }
 // Address 208/23: address point lies inside OSM 113988508.
 // Photo 2024-08-22; square-facing edge 5 confirmed by user and plan.
 if(b.id===113988508&&f.j===pharmacyFrontEdge(b.id)&&s>=.85){
  const cream=mix('#e5dfc2',P.shadow,.12+.18*a.t),wood='#50392e',glass='#52636d'
  box(0,-h,L,h,cream)
  const pane=(x,y,w,d,n)=>{box(x-w/2,y,w,d,wood);box(x-w/2+.09*s,y+.09*s,w-.18*s,d-.18*s,glass);for(let i=1;i<n;i++)box(x-w/2+w*i/n-.045*s,y,.09*s,d,wood);box(x-w/2,y+d*.48,w,.09*s,wood)}
  for(const [x,w,n] of [[.14,.095,2],[.28,.095,2],[.49,.15,3],[.79,.075,2],[.90,.075,2]])pane(L*x,-h*.83,L*w,h*.25,n)
  for(const x of [.14,.28])pane(L*x,-h*.40,L*.095,h*.39,1)
  pane(L*.49,-h*.40,L*.25,h*.39,3)
  box(L*.76,-h*.40,L*.18,h*.39,wood)
  box(L*.85-.045*s,-h*.40,.09*s,h*.39,'#9b8067')
  for(const x of [.805,.895])box(L*x-L*.035,-h*.36,L*.07,h*.08,glass)
  poly([[L*.66,-h*.76],[L*.70,-h*.76],[L*.70,-h*.67],[L*.68,-h*.63],[L*.66,-h*.67]],'#7295a8','#a98c53',.12*s)
  if(s>=2){c.fillStyle='#41372e';c.textAlign='center';c.font='bold '+Math.max(3,.64*s)+'px serif';c.fillText('LÉKÁRNA',L*.23,-h*.48,L*.40);c.font=Math.max(3,.43*s)+'px serif';c.fillText('MILOSRDNÝCH BRATŘÍ',L*.64,-h*.48,L*.45)}
 }
 // River-facing side: user photo 2023-05-29, edge 4 inferred from footprint.
 if(b.id===113988508&&f.j===4){
  const cream=mix('#e5dfc2',P.shadow,.12+.18*a.t),wood='#50392e'
  box(0,-h,L,h,cream)
  box(0,-.55*s,L,.55*s,mix(shaded,P.stone,.58))
  for(const x of [.28,.76]){
   const X=L*x,W=L*.14,D=h*.27,Y=-h*.84
   box(X-W/2-.10*s,Y-.10*s,W+.20*s,D+.20*s,trim)
   box(X-W/2,Y,W,D,wood)
   box(X-W/2+.09*s,Y+.09*s,W-.18*s,D-.18*s,'#52636d')
   box(X-.045*s,Y,.09*s,D,wood);box(X-W/2,Y+D*.48,W,.09*s,wood)
   box(X-W/2-.10*s,-h*.35,W+.20*s,h*.29,trim)
   box(X-W/2,-h*.35+.10*s,W,h*.29-.20*s,mix(cream,P.shadow,.10))
  }
  if(s>=2){c.fillStyle='#41372e';c.textAlign='center';c.font='bold '+Math.max(3,.72*s)+'px serif';c.fillText('LÉKÁRNA',L*.43,-h*.46,L*.70);c.font=Math.max(3,.40*s)+'px serif';c.fillText('MILOSRDNÝCH BRATŘÍ',L*.43,-h*.37,L*.76)}
 }
 if(kind==='church'&&s>1.15&&len>5){
  for(let j=0;j<=columns;j++){const X=s*.34+j*pitch;poly([[X-.42*s,0],[X+.42*s,0],[X+.32*s,-h*.67],[X,-h*.75],[X-.32*s,-h*.67]],mix('#b99a69',shaded,.3),P.ink,.14*s);line([[X-.42*s,-h*.66],[X,-h*.75],[X+.42*s,-h*.66]],P.snow,.23*s)}
 }
 if(kind==='ice'&&f.j===9&&s>=1.55){
  c.save();c.translate(L/2,0);c.scale(s,s)
  const R=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
  const wood='#58332b',cream='#fff9ed',gold='#c9a13a'
  function stripes(x,y,w,h){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();R(x,y,w,h,cream)
   for(let i=x-h;i<x+w;i+=.66)poly([[i,y+h],[i+.33,y+h],[i+.33+h*.7,y],[i+h*.7,y]],gold)
   c.restore()
  }
  function cone(x,y,col){
   poly([[x-.16,y],[x+.16,y],[x,y+.32]],'#ad693c')
   ellipse(x,y-.07,.18,.15,col);ellipse(x+.02,y-.2,.105,.1,col)
  }
  R(-4.2,-3.69,8.4,3.69,'#e5c7b1')
  R(-4.2,-3.74,8.4,.15,cream)
  for(const x of [-4.16,3.08]){
   R(x,-3.12,1.04,3.12,wood)
   for(let j=0;j<2;j++)R(x+.07+j*.48,-2.99,.41,2.9,x<0?'#423032':'#29242a')
   R(x+.1,-2.98,.84,.56,'#62666b')
  }
  R(-1.38,-2.93,2.76,2.74,wood)
  R(-1.29,-2.72,1.24,2.4,'#667579');R(.05,-2.72,1.23,1.63,'#302627')
  stripes(-1.29,-.99,2.57,.72);stripes(-1.29,-2.83,2.57,.42)
  R(-.045,-2.89,.09,2.63,wood);R(.02,-1.13,1.38,.13,'#935739')
  cone(.53,-1.45,'#fff6eb')
  for(const x of [-2.27,1.55,2.27]){
   R(x,-2.65,.66,2.23,'#be966a');R(x+.045,-2.6,.57,2.12,'#232831')
   for(let i=0;i<10;i++)R(x+.1,-2.47+i*.19,i%3?.33:.45,i%4?.025:.065,'#e7e5d9')
  }
  stripes(-1.68,-3.62,3.36,.81)
  cone(-1.4,-3.2,'#ede1bf');cone(1.4,-3.2,'#795887')
  c.textAlign='center';c.font='900 .39px serif';c.strokeStyle=cream;c.lineWidth=.085
  for(const [label,y,col] of [['ZMRZLINA',-3.25,'#253e76'],['LETOVICE',-2.9,'#b73939']]){
   c.strokeText(label,0,y,2.15);c.fillStyle=col;c.fillText(label,0,y,2.15)
  }
  c.restore()
 }
 if(len>6&&s>=1.55){
  let x=L*.5
  if(hasSquareFrontGarland(b.id))drawSquareFrontGarland(a,b.id,f.j,L,h)
  else if(!townRow.has(b.id)&&!northSquareRow.has(b.id)&&!westSquareHouses.has(b.id)&&!church&&kind!=='bartova'&&kind!=='tyrsova-front'&&kind!=='ctvrtky-block'&&!ctvrtkyRowSpecs.has(b.id)&&f.gate==null&&(b.centre||b.spec||b.id%6===0)){
   let n=Math.max(1,Math.round(len/6.7))
   const {y,bend}=facadeGarlandPlacement(b.id,h,hw,s)
    for(let j=0;j<n;j++)garland(a,j*L/n,y,(j+1)*L/n,y,bend,Math.max(4,Math.floor(len/n*1.38)))
  }
  const shop=shops[b.id]
  if(shop&&shop[0]===f.j){
   const [,title,col,accent]=shop
   c.save();c.translate(x,0);c.scale(s,s)
   const R=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
   R(-3.4,-3.65,6.8,3.55,trim);R(-3.22,-2.62,6.44,2.4,col)
   R(-3,-2.48,4.62,1.66,'#2b3846');R(1.95,-2.42,1.03,1.98,'#754843')
   R(-3.35,-3.67,6.7,.98,col)
   c.fillStyle='#ffedb5';c.font='bold .77px sans-serif';c.textAlign='center';c.fillText(title,0,-2.93,6.1)
   for(let j=0;j<12;j++)R(-3.4+j*.56,-2.69,.57,.35,j%2?'#fffbef':accent)
   R(-3.2,-1,5.1,.2,'#ffecb3')
   for(let j=0;j<6;j++){
    const u=-2.72+j*.7
    if(kind==='wine'){R(u,-1.59,.37,.59,j%2?accent:'#aa612e');R(u+.11,-1.82,.15,.3,accent);R(u,-1.45,.37,.19,'#fde1a1')}
    else {ellipse(u+.2,-1.21,.31,.2,accent);R(u,-1.4,.42,.12,kind==='cake'?'white':'#d78336')}
   }
   c.restore()
  }
  if(kind==='station'||kind==='bus'||kind==='school'||kind==='primary'){
   if(len>9&&(kind!=='station'||f.j===1)){
    let label=kind==='station'?'LETOVICE':kind==='bus'?'BUS':kind==='primary'?'ZŠ':'MASARYKOVA  SŠ'
    box(x-3.8*s,-hw-.76*s,s*7.6,1.24*s,kind==='primary'?'#c83b2a':'#164389')
    c.fillStyle='#fff';c.font='bold '+Math.max(3,.87*s)+'px sans-serif';c.textAlign='center';c.fillText(label,x,-hw+.13*s,7.2*s)
   }
  }
  if(((kind==='town'&&f.j===civicFrontEdge(b.id))||kind==='monastery'||kind==='castle')&&len>16&&f.gate==null)wreath(a,x,-hw*1.07,1.05*s)
 }
 c.restore()
}

export function bartovaRoof(ring){
 if(ring.length!==4)return [ring.flatMap(([x,y])=>[x*10,y*10,0]),[ring.map((_,i)=>i)]]
 const [A,B,C,D]=ring,mid=(p,q)=>p.map((v,i)=>(v+q[i])/2)
 const E=mid(A,D),F=mid(B,C),g=(t)=>E.map((v,i)=>v+(F[i]-v)*t)
 return [[...ring.flatMap(([x,y])=>[x*10,y*10,0]),...g(.40).map(x=>x*10),28,...g(.60).map(x=>x*10),28],[[0,1,5,4],[1,2,5],[2,3,4,5],[3,0,4]]]
}
function towerMesh(a,b){
 const {kind,base,H,id}=b,{s,point,P,zbuf,poly,line}=a
 const church=kind==='church'
 const R=church?3.6:2.65,top=church?24:25.0,faces=[]
 let cx=262.5,cy=-127.8,ux=.955,uy=-.296
 if(!church){
  // Use the same entrance edge as the portal and Baroque gable.
  // Position the front tower wall just behind the gable, not over the nave.
  const outline=b.rings[0],p=outline[3],q=outline[0]
  const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2
  const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)
  const gx=outline.reduce((sum,v)=>sum+v[0],0)/outline.length
  const gy=outline.reduce((sum,v)=>sum+v[1],0)/outline.length
  ux=-dy/L;uy=dx/L
  if((gx-mx)*ux+(gy-my)*uy<0){ux=-ux;uy=-uy}
  const setback=R+.45
  cx=mx+ux*setback;cy=my+uy*setback
 }
 const world=(u,v,z)=>[cx+u*ux-v*uy,cy+u*uy+v*ux,z]
 const vertex=([x,y,z])=>[...point(x,y,z,base),(base-329)*.68*s+z*s*UP]
 const ring=(r,z,n=4)=>Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n+Math.PI/4;return world(Math.cos(t)*r,Math.sin(t)*r,z)})
 function face(ps,col,detail){
  const vs=ps.map(vertex),key=zbuf?.face(id,vs)
  faces.push({vs,key,col,detail,depth:vs.reduce((sum,p)=>sum+p[1]+p[2],0)/vs.length})
 }
 const bottom=ring(R*Math.SQRT2,church?0:H-.15),crown=ring(R*Math.SQRT2,top)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  const shade=mix(church?'#f5f0e2':'#f3e7bf',P.shadow,.16+.15*(i%2)+.08*a.t)
  face([bottom[i],bottom[j],crown[j],crown[i]],shade,()=>{
   const p=(f,z)=>vertex([bottom[i][0]+(bottom[j][0]-bottom[i][0])*f,bottom[i][1]+(bottom[j][1]-bottom[i][1])*f,z])
   for(const z of (church?[H,top-5.3,top-.25]:[top-6.8,top-.25]))line([p(0,z),p(1,z)],P.wall,.32*s)
   const opening=church?[[.31,top-5.2],[.69,top-5.2],[.69,top-2.2],[.5,top-1.35],[.31,top-2.2]]:[[.32,top-6],[.68,top-6],[.68,top-3.65],[.59,top-3.35],[.41,top-3.35],[.32,top-3.65]]
   poly(opening.map(([f,z])=>p(f,z)),P.dark,P.bark,.15*s)
   if(church){
    for(let n=0;n<6;n++){const f=n/6+.015;line([p(f,top-.7),p(f+.075,top-1.05),p(f+.15,top-.7)],'#c4b8a0',.13*s)}
    const q=p(.5,top-9.2);a.ellipse(q[0],q[1],.9*s,.9*s,'#b78d70');a.ellipse(q[0],q[1],.67*s,.67*s,'#775347')
    for(let n=0;n<5;n++){const t=n*Math.PI*2/5;a.ellipse(q[0]+Math.cos(t)*.36*s,q[1]+Math.sin(t)*.36*s,.15*s,.15*s,P.dark)}
   }
   else {
    for(const f of [.045,.89])poly([p(f,top-6.8),p(f+.065,top-6.8),p(f+.065,top-.3),p(f,top-.3)],mix('#ded7c3',shade,.2))
    if(s>1.3)for(let z=top-5.8;z<top-3.6;z+=.36)line([p(.34,z),p(.66,z)],'#594b40',.08*s)
    // Place the dial below the projecting roof and project it onto the wall.
    const dialZ=top-2.12,dialR=.94
    // The winding of the tower ring runs right to left on visible walls.
    const right=p(1,dialZ)[0]>=p(0,dialZ)[0]?1:-1
    const dial=(u,v)=>p(.5+right*u*dialR/(2*R),dialZ+v*dialR)
    const circle=(r)=>Array.from({length:32},(_,n)=>{const t=n*Math.PI/16;return dial(r*Math.cos(t),r*Math.sin(t))})
    poly(circle(1),'#64594c');poly(circle(.86),'#f4edda')
    for(let n=0;n<12;n++){
     const t=n*Math.PI/6
     line([dial(.64*Math.sin(t),.64*Math.cos(t)),dial(.77*Math.sin(t),.77*Math.cos(t))],P.ink,.065*s)
    }
    const {short,long}=clockHands(a.clockMinute)
    line([dial(...short),dial(0,0)],'#372218',.13*s)
    line([dial(0,0),dial(...long)],'#192a41',.075*s)
   }
  })
 }
 if(church){
  const eaves=ring((R+.18)*Math.SQRT2,top+.15),foot=ring(R*.72*Math.SQRT2,top+.45),tip=world(0,0,top+12.6)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   face([crown[i],crown[j],eaves[j],eaves[i]],'#c0bba9')
   face([eaves[i],eaves[j],foot[j],foot[i]],'#53635b')
   face([foot[i],foot[j],tip],i%2?'#365d54':'#50796b')
  }
 }else{
  const layers=[[R*Math.SQRT2,top],[3.1,top+.38],[1.8,top+1.45],[1.65,top+2.05],[2.8,top+2.65],[3.05,top+3.3],[2.65,top+4.0],[1.45,top+4.8],[.96,top+5.6],[.96,top+8.2],[1.55,top+8.48],[1.22,top+9.05],[.65,top+10.05],[.1,top+10.6]]
  const start=ring(layers[0][0],layers[0][1],8)
  for(let i=0;i<4;i++)face([crown[i],crown[(i+1)%4],start[(i*2+2)%8],start[(i*2+1)%8],start[i*2]],P.needle)
  for(let k=1;k<layers.length;k++){
   const prev=ring(...layers[k-1],8),next=ring(...layers[k],8)
   for(let i=0;i<8;i++){const j=(i+1)%8;face([prev[i],prev[j],next[j],next[i]],mix('#518579','#9fbc9f',.10+.35*(i%3)/2))}
  }
 }
 faces.sort((u,v)=>u.depth-v.depth)
 return ()=>{
  for(const f of faces)a.paint(f.key,()=>{poly(f.vs,f.col,P.ink,.12*s);f.detail?.()})
  const [x,y]=point(cx,cy,top+(church?12.6:10.6),base)
  line([[x,y],[x,y-2.4*s]],P.gold,.25*s);line([[x-.65*s,y-1.6*s],[x+.65*s,y-1.6*s]],P.gold,.25*s)
 }
}

// The shaped Baroque gable is a world-space surface on the actual
// western end of the church, so it remains aligned at every camera angle.
function chapelGable(a,b){
 const {s,point,P,zbuf,poly,line}=a,{rings,base,H,id}=b
 const p=rings[0][3],q=rings[0][0],L=Math.hypot(p[0]-q[0],p[1]-q[1])
 const A=point(...q,0,base),B=point(...p,0,base)
 if(B[0]-A[0]<.16)return null
 // Both pediments lie on the entrance facade, independent of camera angle.
 const nx=(p[1]-q[1])/L,ny=-(p[0]-q[0])/L
 const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2
 const gx=rings[0].reduce((sum,v)=>sum+v[0],0)/rings[0].length
 const gy=rings[0].reduce((sum,v)=>sum+v[1],0)/rings[0].length
 const sign=(gx-mx)*nx+(gy-my)*ny>0?-1:1
 const v=(f,z,d=.12)=>{const [x,y]=xy(q,p,f);return [...point(x+nx*d*sign,y+ny*d*sign,z,base),(base-329)*.68*s+z*s*UP]}
 // Low outer shoulders, curved Baroque sides and a rounded high centre.
 const profile=[[0,0],[0,.58],[.12,.58],[.18,.81],[.22,1.36],[.25,2.13],[.28,3.04],[.32,4.0],[.36,4.86],[.41,5.55],[.46,5.92],[.5,6.02],[.54,5.92],[.59,5.55],[.64,4.86],[.68,4.0],[.72,3.04],[.75,2.13],[.78,1.36],[.82,.81],[.88,.58],[1,.58],[1,0]]
 const vs=profile.map(([f,z])=>v(f,H+z)),key=zbuf?.face(id,vs)
 const lower=[[.18,.02],[.18,.30],[.23,.30],[.5,1.65],[.77,.30],[.82,.30],[.82,.02]]
 const ped=lower.map(([f,z])=>v(f,H+z,.34)),pedKey=zbuf?.face(id,ped)
 const trim=mix('#e5dfcb',P.shadow,.16+.15*a.t),metal=mix('#57796c',P.shadow,.12)
 return ()=>{
  a.paint(key,()=>{
   poly(vs,b.color,P.ink,.09*s)
   line(vs.slice(1,-1),metal,.33*s)
   line(profile.slice(1,-1).map(([f,z])=>v(f,H+z-.15)),trim,.19*s)
   const f=.5,arch=[[f-.033,2.7],[f-.033,4.03],[f-.026,4.34],[f,4.52],[f+.026,4.34],[f+.033,4.03],[f+.033,2.7]]
   poly(arch.map(([u,z])=>v(u,H+z)),'#9b7956',trim,.12*s)
   line([v(0,H+.05),v(1,H+.05)],trim,.31*s)
  })
  a.paint(pedKey,()=>{
   poly(ped,trim,P.ink,.07*s)
   poly([[.25,.25],[.5,1.38],[.75,.25]].map(([f,z])=>v(f,H+z,.34)),b.color)
   line(ped.slice(1,-1),metal,.30*s)
   line([v(.18,H+.02,.34),v(.82,H+.02,.34)],trim,.24*s)
  })
 }
}
// Fixed OSM footprint edges: north frontage of the town hall and the
// north frontage of the arts school facing Masarykovo namesti.
export function civicFrontEdge(id){
 return id===113989407?1:id===artsSchoolId?8:-1
}
export function civicGableFrame(b,s,offset=.5){
 const j=civicFrontEdge(b.id)
 const f=j<0?null:b.faces.find(f=>f.j===j)
 if(!f||f.len<=0)return null
 const dx=(f.B[0]-f.A[0])/(f.len*s),dy=(f.B[1]-f.A[1])/(f.len*s)
 if(dx<=.012)return null
 const [x,y]=xy(f.A,f.B,offset)
 return {x,y:y-b.H*s*UP,dx,dy}
}
// Dark scalloped surround, pale pinched cartouche and dark winged device,
// as seen on the restored facade from Masarykovo náměstí (August 2026).
function drawArtsSchoolRelief({s,P,poly},x,y){
 const at=(u,v)=>[x+u*s,y+v*s]
 const ring=Array.from({length:32},(_,i)=>{
  const t=i*Math.PI/16,r=.46+(i%4===0?.045:i%2===0?-.029:.008)
  return at(r*Math.cos(t),r*Math.sin(t))
 })
 const dark=mix('#232a26',P.shade,.15)
 poly(ring,dark)
 poly([[-.21,-.19],[-.13,-.25],[0,-.224],[.13,-.25],[.21,-.19],[.16,-.02],[.20,.17],[.12,.24],[0,.217],[-.12,.24],[-.20,.17],[-.16,-.02]].map(p=>at(...p)),mix('#e3d9bf',P.bright,.34))
 poly([[-.136,-.144],[-.075,-.12],[-.034,-.061],[-.022,-.097],[.018,-.146],[.063,-.133],[.02,-.067],[.051,-.047],[.114,-.143],[.146,-.147],[.113,-.035],[.041,.033],[.04,.082],[.103,.14],[.071,.167],[0,.127],[-.069,.168],[-.102,.14],[-.039,.078],[-.04,.033],[-.109,-.035]].map(p=>at(...p)),dark)
}
function civicGable(a,b){
 const {s,c,poly,line,box,P,zbuf}=a
 if(s<=.78)return null
 const arts=b.kind==='arts'
 const pediments=arts?[
  [.125,[[-2.7,0],[-2.7,-.38],[0,-2.1],[2.7,-.38],[2.7,0]]],
  [.5,[[-2.2,0],[-2.2,-1.1],[-1.8,-2.1],[-1,-2.7],[0,-2.9],[1,-2.7],[1.8,-2.1],[2.2,-1.1],[2.2,0]]],
  [.875,[[-2.7,0],[-2.7,-.38],[0,-2.1],[2.7,-.38],[2.7,0]]]
 ]:[[townHallGableOffset,[[-4.8,0],[-4.8,-1.2],[0,-3.15],[4.8,-1.2],[4.8,0]]]]
 const zh=(b.base-329)*RELIEF*s+b.H*s*UP
 const details=[]
 for(const [offset,shape] of pediments){
  const f=civicGableFrame(b,s,offset)
  if(!f)return null
  const vs=shape.map(([u,v])=>[f.x+u*s*f.dx,f.y+u*s*f.dy+v*s,zh-v*s])
  details.push({offset,shape,f,key:zbuf?.face(b.id,vs)})
 }
 return ()=>{for(const {offset,shape,f,key} of details)a.paint(key,()=>{
  c.save();c.transform(f.dx,f.dy,0,1,f.x,f.y)
  poly(shape.map(([u,v])=>[u*s,v*s]),b.color,P.ink,.23*s)
  line(shape.slice(1,-1).map(([u,v])=>[u*s,v*s]),arts?b.trim:P.bright,(arts?.34:.43)*s)
  if(!arts){
   paintTownHallGable(a,b.color)
  }else if(offset===.5){
   drawArtsSchoolRelief(a,0,-1.46*s)
  }
  c.restore()
 })}
}

// The flat, one-storey courtyard infill is a separate volume. Its depth
// is approximate; the two side joins follow the OSM courtyard edges.
export const artsAnnexRing=artsCourtyardInfill
export const coopAnnexRoof=[[538.9,231.7],[552.6,228.8],[555.4,243.2],[541.7,246.0]]
function surfaces(a,b){
 const {s,point,zbuf}=a,{rings,base,H,kind}=b
 const zh=(base-329)*RELIEF*s,wall=H*s*UP
 if(zbuf)for(const f of b.faces)f.key3d=zbuf.face(b.id,wallVertices(f,zh))
 if(kind==='coop-annex'){
  const r=coopAnnexRoof
  b.flat=[r.map(([x,y])=>point(x,y,H,base))]
  b.roofKey=zbuf?.face(b.id,b.flat[0].map(p=>[...p,zh+wall]))
  b.annexFascia=r.map((p,i)=>{
   const q=r[(i+1)%r.length],A=point(...p,H-.60,base),B=point(...q,H-.60,base),C=point(...q,H,base),D=point(...p,H,base)
   return {ps:[A,B,C,D],key:zbuf?.face(b.id,[[...A,zh+(H-.60)*s*UP],[...B,zh+(H-.60)*s*UP],[...C,zh+wall],[...D,zh+wall]])}
  })
  return
 }
 if((kind!=='pool-restaurant'&&kind!=='square-cross'&&kind!=='valea'&&![trebetinChapel.id,slatChapel.id,mezChapel.id,lhoChapel.id,kneChapel.id,zabChapel.id,jasChapel.id,novChapel.id,kladChapel.id].includes(b.id)&&b.id!==lhoGuesthouseId&&b.id!==69728067&&!brnHipIds.has(b.id)&&(b.osm?.flat??b.profile?.flat))||!b.roofData.length||s<.64){
  b.flat=rings.map(r=>r.map(([x,y])=>point(x,y,H,base)))
  b.roofKey=zbuf?.face(b.id,b.flat[0].map(p=>[...p,zh+wall]))
  return
 }
 const [xyz,faces]=b.roofData,pts=[],r=b.id===reservoirFacility.id?1:b.id===poolRestaurant.id?poolRestaurant.roofScale:b.id===ceskaServiceHall.id?ceskaServiceHall.roofScale:[trebetinChapel.id,slatChapel.id,mezChapel.id,lhoChapel.id,kneChapel.id,zabChapel.id,jasChapel.id,novChapel.id,kladChapel.id].includes(b.id)?1:westSquareHouses.get(b.id)?.scale??northSquareRow.get(b.id)?.scale??(['bartova','bus-terminal','square-cross'].includes(kind)?1:kind==='square-150'?.48:kind==='square-679'?square679.roofScale:kind==='square-148'?square148.roofScale:kind==='church'?.68:kind==='chapel'?.85:kind==='town'?.52:kind==='castle'?.82:kind==='farm-court'?.65:kind==='valea'?.65:kind==='school-workshops'?.16:.735)
 for(let i=0;i<xyz.length;i+=3){
  // The three ŠKB stock buildings have shallow metal roofs, confirmed in the August 2026 street panorama. Preserve the plan and reduce only the roof rise.
  const skbShallowRoof=[260571700,260571837,260571740].includes(b.id)
  let z=H+(skbShallowRoof?xyz[i+2]*.018:kind!=='pool-restaurant'&&kind!=='square-cross'&&kind!=='valea'&&kind!=='farm-court'&&![trebetinChapel.id,slatChapel.id,mezChapel.id,lhoChapel.id,kneChapel.id,zabChapel.id,jasChapel.id,novChapel.id,kladChapel.id].includes(b.id)&&b.osm?.scale!=null?xyz[i+2]*b.osm.scale*.1:Math.min(8.7,xyz[i+2]*r*.1))
  pts.push([...point(xyz[i]/10,xyz[i+1]/10,z,base),zh+z*s*UP])
 }
 b.pts=pts
 b.order=faces.map(f=>{
  const ps=f.map(i=>pts[i])
   return {ps,indices:f,key3d:zbuf?.face(b.id,ps),depth:ps.reduce((a,p)=>a+p[1]+p[2],0)/ps.length}
 }).sort((u,v)=>u.depth-v.depth)
}
function drawArtsSkylights(a,ps,indices,xyz){
 const [i,j]=indices,s=a.s
 const front=i===8&&j===9,courtyard=(i===1&&j===2)||(i===3&&j===4)
 if(!front&&!courtyard)return
 const [A,B]=ps,vx=xyz[j*3]-xyz[i*3],vy=xyz[j*3+1]-xyz[i*3+1]
 const length=Math.hypot(vx,vy),ridge=ps[3]
 const k=indices[3],u=((xyz[k*3]-xyz[i*3])*vx+(xyz[k*3+1]-xyz[i*3+1])*vy)/(length*length)
 const eave=xy(A,B,u),dx=ridge[0]-eave[0],dy=ridge[1]-eave[1]
 const at=(t,h)=>{const [x,y]=xy(A,B,t);return [x+h*dx,y+h*dy]}
 const width=5.8/length
 for(const t of front?[.23,.36,.64,.77]:[.25,.5,.75]){
  const frame=[at(t-width,.45),at(t+width,.45),at(t+width,.64),at(t-width,.64)]
  a.poly(frame,mix('#522f30',a.P.ink,.36),a.P.ink,.105*s)
  a.poly([at(t-width*.71,.48),at(t+width*.71,.48),at(t+width*.71,.60),at(t-width*.71,.60)],mix('#80929a',a.P.shadow,.62*a.t))
 }
}
function drawRoof(a,b){
 const {s,c,poly,P,line,box,point}=a,{rings,base,H,rng,roof,kind}=b
 if(kind==='coop-annex'&&b.annexFascia){
  for(const {ps,key} of b.annexFascia)a.paint(key,()=>{
   poly(ps,'#46362c','#54473d',.045*s)
   const [A,B,C,D]=ps,n=Math.max(2,Math.round(Math.hypot(B[0]-A[0],B[1]-A[1])/(.22*s)))
   if(s>1.3)for(let j=1;j<n;j++){const v=j/n,q=A.map((x,i)=>x+(B[i]-x)*v),Q=D.map((x,i)=>x+(C[i]-x)*v);line([q,Q],'#655245',.035*s)}
  })
  a.paint(b.roofKey,()=>poly(b.flat[0],mix('#938e87',P.snow,.8),roof,.15*s))
  return
 }
 if([trebetinChapel.id,slatChapel.id,mezChapel.id,lhoChapel.id,kneChapel.id,zabChapel.id,jasChapel.id,novChapel.id,kladChapel.id].includes(b.id)&&b.order){
  const klad=b.id===kladChapel.id,nov=b.id===novChapel.id, jas=b.id===jasChapel.id, zab=b.id===zabChapel.id, slat=b.id===slatChapel.id, mez=b.id===mezChapel.id,lho=b.id===lhoChapel.id,kne=b.id===kneChapel.id, chapel=klad?kladChapel:nov?novChapel:jas?jasChapel:zab?zabChapel:lho?lhoChapel:kne?kneChapel:mez?mezChapel:slat?slatChapel:trebetinChapel
  for(const {ps,indices,key3d} of b.order){
   const col=klad?mix(roof,P.snow,.13):nov?(indices[0]>=14&&indices[0]<30?mix('#685445',P.shadow,.16):indices[0]>=30?mix('#57736e',P.snow,.16):mix(roof,P.snow,.22)):jas?(indices[0]>=14&&indices[0]<30?mix('#c7ae70',P.shadow,.16):indices[0]>=30?mix('#a14d46',P.snow,.16):mix(roof,P.snow,.32)):zab?(indices[0]>=16&&indices[0]<32?mix('#a37557',P.shadow,.16):mix(roof,P.snow,.22)):mez?(indices[0]<8?mix(roof,P.snow,.26):indices[0]<14?mix('#ead4a3',P.shadow,.16):ps.length===3?mix(roof,P.snow,.15):mix('#86664c',P.shadow,.24)):indices[0]<16?mix(roof,P.snow,.20):ps.length===3?mix(roof,P.snow,.12):mix(kne?'#a34f45':lho?'#94705b':slat?'#785849':'#3b383d',P.ink,.25*a.t)
   a.paint(key3d,()=>{
    poly(ps,col,mix(col,P.ink,.24),.08*s)
    if((jas||nov)&&indices[0]>=14&&indices[0]<30&&ps.length===4&&s>.9){
      const [A,B,C,D]=ps,at=(u,v)=>A.map((x,i)=>x+(B[i]-x)*u+(D[i]-x)*v)
      poly([at(.22,.46),at(.78,.46),at(.78,.87),at(.22,.87)],'#80554a')
      for(let j=0;j<5;j++)line([at(.26,.50+j*.075),at(.74,.50+j*.075)],'#3c3838',.08*s)
    }
   })
  }
  const [x,y]=chapel.p,Htop=klad?3.70:nov?5.65:jas?5.20:zab?3.16:lho||kne?3.34:mez?5.1:slat?3.32:3.98,U=point(x,y,H+Htop,base),V=point(x,y,H+Htop+.64,base)
  line([U,V],P.ink,.085*s)
  if(s>1.3)line([[V[0]-.21*s,V[1]+.17*s],[V[0]+.21*s,V[1]+.17*s]],P.ink,.085*s)
  return
 }
 if(kind==='bartova'&&b.order){
  for(const {ps,key3d} of b.order)a.paint(key3d,()=>poly(ps,mix(roof,P.snow,.39),roof,.25*s))
  return
 }
 if(b.flat){
  a.paint(b.roofKey,()=>{
  for(let j=0;j<rings.length;j++){
   let ps=b.flat[j]
   poly(ps,j===0?P.snow:P.shade,roof,Math.min(2,s*.32))
   if(j===0){paintBrnIndustrialRoof(a,b,ps);paintZbonekSolar(a,b);paintVysluniRoof(a,b,ps);paintNorthGap50Roof(a,b,ps);paintSouthIndustrialRoof(a,b)}
   if((b.wing==='hall'||b.wing==='office')&&j===0){
    const top=pts=>pts.map(([x,y])=>point(x,y,H,base))
    const hall=b.wing==='hall'
    poly(ps,mix(hall?'#444954':'#c4c6c6',P.snow,hall?.23:.53),roof,.18*s)
    const rear=hall?[[116.4,97.9],[130.2,102],[127.6,111],[113.35,107.6]]:[[132.4,110.2],[143.6,113.4],[142.25,118.1],[131,114.9]]
    poly(top(rear),mix('#b83f31',P.snow,.16),'#864037',.15*s)
    if(s>1.3){
     for(let i=1;i<14;i++){
      const blend=(a,b)=>a.map((v,k)=>v+(b[k]-v)*i/14)
      line(top([blend(rear[0],rear[1]),blend(rear[3],rear[2])]),'#712b263d',.065*s)
     }
     if(!hall)for(const [x,y] of [[132,118],[135,119],[138,120],[134,124]]){
      poly(top([[x,y],[x+.95,y+.27],[x+.7,y+1.1],[x-.25,y+.83]]),'#58616a',P.snow,.14*s)
     }
    }
   }
   if(j===0&&['arts-annex','arts-street-wing','viaduct-low'].includes(kind)){
    poly(ps,mix(roof,P.snow,kind==='viaduct-low'?.55:.73),roof,.22*s)
    line([...ps,ps[0]],mix('#b4a797',P.shade,.24),.32*s)
   }
   if(j===0&&kind==='parcel-locker'&&lockerSpec.get(b.id)?.solar&&ps.length===4){
    const u=(f,g)=>xy(xy(ps[0],ps[1],f),xy(ps[3],ps[2],f),g)
    const panel=[u(.10,.12),u(.9,.12),u(.9,.82),u(.10,.82)]
    poly(panel,mix('#344a60',P.ink,.24*a.t),'#7a8a99',.06*s)
    if(s>2)for(let k=1;k<7;k++)line([u(.10+.8*k/7,.12),u(.10+.8*k/7,.82)],'#a5b3ba66',.035*s)
   }
   if(j===0&&kind==='ceska-ferrokont'){
    poly(ps,mix(roof,P.snow,.66),roof,.22*s)
    if(b.id===ceskaFerrokontRooflights.id&&s>1.3)for(const ring of ceskaFerrokontRooflights.rings){
     poly(ring.map(([x,y])=>point(x,y,H,base)),mix('#c0d0d5',P.snow,.56),mix('#78929c',P.shade,.25),.19*s)
    }
   }
   if(j===0&&b.id===113988448)drawCapVillaTerrace(a,b)
   if(j===0&&kind==='capkova'){
    poly(ps,mix('#7a807d',P.snow,.77),roof,.22*s)
    line([point(-38.2,100.9,H,base),point(-29.2,100.9,H,base)],mix('#7c807a',P.snow,.35),.145*s)
    line([point(-28.5,116.8,H,base),point(-8.35,116.95,H,base)],mix('#788078',P.snow,.40),.15*s)
   }
   if(j===0&&kind==='primary'){
    poly(ps,mix('#a65c4b',P.snow,.72),roof,.22*s)
    line([...ps,ps[0]],mix('#974f40',P.ink,.17),Math.max(.5,.32*s))
   }
   if(j===0&&b.id===kralovceGreenGarage.id){
    const deck=mix(kralovceGreenGarage.roofTone,mix(P.snow,P.shade,a.t),.4)
    poly(ps,deck,kralovceGreenGarage.coping,Math.max(.7,s*.36))
   }else if(j===0&&(kind==='apartments'||kind==='garage')){
    // Flat roofs have a perimeter coping; no pitched roof or decorative chimneys.
    line([...ps,ps[0]],mix(roof,P.ink,.28),Math.max(.7,s*.36))
    if(s>1.1)line([...ps,ps[0]],mix(P.snow,roof,.36),Math.max(.45,s*.15))
   }
   if(s>1.8&&rings[j].length>5){
    line(ps,P.bright,.19*s)
   }
  }
  })
 }else{
  const [xyz]=b.roofData,{pts,order}=b
  for(let {ps,indices,key3d} of order){
   a.paint(key3d,()=>{
   const [A,B]=ps
   let dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)
   let col=dy>0?(dx>0?P.ground:P.snow):dx>0?P.shade:mix(P.shade,P.snow,.5)
   let edge=mix(roof,P.dark,.28)
   if(b.id===113988922&&indices.length===3&&indices.includes(7)&&indices.includes(8)&&indices.includes(16)){
    poly(ps,b.color,mix(b.color,P.ink,.27),.11*s)
    const [u,v,w]=ps,mid=xy(u,v,.5),top=xy(mid,w,.82),left=xy(u,v,.30),right=xy(u,v,.70)
    const rect=[xy(left,w,.15),xy(right,w,.15),xy(right,w,.52),xy(left,w,.52)]
    poly(rect,'#7c5540');poly(rect.map(p=>xy(p,xy(mid,w,.33),.16)),'#566c7c')
    line([u,top,v],roof,.15*s);return
   }
   if(paintHaskaDormer(a,b,ps,indices))return
   if(paintReservoirRoof(a,b,ps,indices))return
   if(paintPoolGable(a,b,ps,indices))return
   if(kind==='bus-terminal'&&ps.length===3){drawBusTerminalGable(a,b,ps,indices);return}
   if((kind==='retail-east'||kind==='penny')&&ps.length===3){
    poly(ps,b.color,edge,.13*s)
    line([ps[0],ps[2],ps[1]],roof,.22*s)
    return
   }
   if(kind==='ice-yard-annex'){
    poly(ps,roof,mix(roof,P.dark,.22),Math.min(1.2,s*.20))
    if(ps.length>=4){
     // Thin snow along the eaves; leave the main terracotta planes readable.
     const tails=ps.slice(2).reverse(),K=tails[0],N=tails.at(-1),q=[]
     for(let i=0;i<=14;i++){
      const u=i/14,t=.19+.10*Math.sin(i*1.07)+.055*rng()
      q.push(xy(xy(A,B,u),xy(K,N,u),t))
     }
     poly([A,B,...q.reverse()],mix(P.snow,roof,.13))
     if(s>2){
      line([A,B],mix(roof,P.stone,.35),.14*s)
      for(const row of [.38,.60,.82])line([xy(A,K,row),xy(B,N,row)],mix(roof,P.dark,.16),.055*s)
     }
    }
    return
   }
   let material=roof
   if(b.id===69728060){
    // The light lower roof part is on the west-facing slope of the separate outbuilding.
    let top=indices.find(i=>xyz[i*3+2]>0)
    if(top!=null&&indices.slice(0,2).every(i=>xyz[i*3]<xyz[top*3]-12))material=mix('#969894',P.ink,.21*a.t)
    if(ps.length===3&&indices.slice(0,2).every(i=>xyz[i*3+2]===0)){poly(ps,b.color,edge,.10*s);return}
   }
   poly(ps,material,edge,Math.min(1.28,s*.3))
   if(!a.zbuf&&(s>2||b.spec))a.hits.push([b.id,ps,Math.max(...ps.map(p=>p[1]))])
   if(l<1||ps.length<3)return
   c.save();c.clip()
   const tail=ps.slice(2).reverse(),K=tail[0],L=tail.at(-1),q=[]
   const cap=(kind==='church'||kind==='chapel')?.55:kind==='town'?.22:kind==='castle'?.41:kind==='valea'?.36:.175+rng()*.26
   const n=clamp(Math.round(l/(.69*s)),3,55)
   for(let j=0;j<=n;j++){
    const f=j/n,u=xy(A,B,f),v=xy(K,L,f)
    let m=(f<.1||f>.9)?.7:cap+((kind==='church'||kind==='chapel')?.06:.22)*(rng()-.5)+.045*Math.sin(f*13)
    q.push(xy(u,v,1-m))
   }
   poly([A,B,...q.reverse()],col)
   if(s>1.36){
    line([A,B],P.bright,.45*s)
    for(let i=0;i<n;i++){
     let U=xy(A,B,i/n),V=xy(K,L,i/n),[x,y]=xy(U,V,rng()*.86)
     box(x,y,.18*s+rng()*s*.41,.16*s,rng()>.58?P.snow+'aa':P.shadow+'32')
    }
    if(dx<0&&s>=2.6&&l>6*s){
     for(let j=0;j<l/s*.9;j++){
      let [x,y]=xy(A,B,rng());box(x,y-.22*s,.24*s,s*(.42+rng()*.51),P.bright)
     }
    }
   }
   if(kind==='viaduct-solar'&&indices.length===4&&(indices[0]===0||indices[0]===7)){
     // The panel rows straddle the ridge near the cross-wing, not the whole roof.
     paintViaductSolar(a,indices[0]===7?[ps[1],ps[0],ps[3],ps[2]]:ps)
   }
   if(kind==='bus-terminal'&&s>1.3)drawBusTerminalSkylights(a,ps)
   if(kind==='arts'&&s>1.3)drawArtsSkylights(a,ps,indices,xyz)
   c.restore()
   line([A,B],edge,Math.min(1.6,s*.23))
   if(s>1.25)line(ps.slice(2),P.bright+'bf',s*.175)
   if(s>2.7&&dx<0&&l>10*s&&tail.length>1&&Math.abs(dy/dx)<.81&&!['pool-restaurant','havirna-front','ctvrtky-block','arts','church','chapel','town','garage','utility','parcel-locker','apartments','small-sacred','penny','retail-east','square-150','bus-terminal','square-679','square-148','square-cross','letokruh','nursery-trebetinska','school','school-workshops','mrazek-works','viaduct-solar','ceska-workshop','ceska-ferrokont',ceskaServiceHall.kind,'ceska-front','valea','farm-court'].includes(kind)){
    for(let d=.25;d<.9;d+=.51){
     const [wx,wy]=xy(xy(A,B,d),xy(K,L,d),.42),W=.84*s
     box(wx-W,wy-W,W*2,W*1.25,P.ink);box(wx-W*.62,wy-W*.83,1.22*W,W*.83,b.id%4?P.gold:P.shade)
     poly([[wx-W*1.27,wy-.92*W],[wx,wy-W*1.86],[wx+1.24*W,wy-.88*W]],P.bark,P.snow,.24*s)
    }
   }
   })
  }
  if(kind==='square-148'&&s>1.05){
   // Two short masonry chimneys are visible at the ends of the high ridge.
   const ends=pts.map((p,i)=>({p,z:xyz[i*3+2],x:xyz[i*3]})).filter(e=>e.z>=54).sort((a,b)=>a.x-b.x)
   for(const {p:[x,y,z]} of ends.length>1?[ends[0],ends.at(-1)]:ends){
    const W=.57*s,H=.88*s
    ;(a.occluders??=[]).push({y:y+z,ps:[[x-W/2,y-H],[x+W/2,y-H],[x+W/2,y],[x-W/2,y]]})
    box(x-W/2,y-H,W,H,mix('#8f5d47',P.shadow,.4*a.t))
    box(x-W*.6,y-H,W*1.2,.14*s,mix('#58534a',P.snow,.6))
   }
  }
  if(kind==='ctvrtky-block'&&s>1.18){
   // Four small masonry stacks, distinct from dormer windows.
   const ridges=[]
   for(let i=0;i<xyz.length;i+=3)if(xyz[i+2]>0)ridges.push([xyz[i]/10,xyz[i+1]/10,xyz[i+2]/10])
   if(ridges.length===2){
    const [u,v]=ridges
    for(const t of [.03,.34,.61,.97]){
     const [x,y]=point(u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1]),H+u[2],base)
     const z=((base-329)*.68+(H+u[2])*UP)*s
     const W=.64*s,D=.52*s
     ;(a.occluders??=[]).push({y:y+z,ps:[[x-W/2,y-D],[x+W/2,y-D],[x+W/2,y],[x-W/2,y]]})
     box(x-W/2,y-D,W,D,mix('#966345',P.shadow,.26+.25*a.t))
     box(x-W*.59,y-D,W*1.18,.13*s,mix('#6e5a48',P.snow,.32))
    }
   }
  }
  if(s>1.05&&!['reservoir-facility','pool-restaurant','ctvrtky-block','church','chapel','garage','utility','parcel-locker','apartments','small-sacred','penny','retail-east','square-150','bus-terminal','square-679','square-148','square-cross','letokruh','nursery-trebetinska','school','school-workshops','mrazek-works','viaduct-solar','ceska-workshop','ceska-ferrokont',ceskaServiceHall.kind,'ice-yard-annex','valea','farm-court'].includes(kind)){
   const peaks=[]
   for(let i=0;i<pts.length;i++)if(xyz[i*3+2]>17)peaks.push([pts[i],xyz[i*3+2]])
   peaks.sort((a,b)=>b[1]-a[1])
   if(peaks.length&&b.id%5!==1){
    const [[x,y,z]]=peaks[0],S=Math.max(1,s)
    // Chimney extends above the roof mesh: register its painted rectangles separately.
    const chimneyBox=(X,Y,W,H)=>{
     X=Math.round(X);Y=Math.round(Y);W=Math.max(1,Math.round(W));H=Math.max(1,Math.round(H))
     ;(a.occluders??=[]).push({y:y+z,ps:[[X,Y],[X+W,Y],[X+W,Y+H],[X,Y+H]]})
    }
    chimneyBox(x-S*.52,y-S*1.82,S*1.03,S*2.3)
    chimneyBox(x-S*.43,y-S*1.7,S*.57,S*2)
    chimneyBox(x-S*.71,y-S*2,S*1.44,S*.51)
    chimneyBox(x-S*.75,y-S*2.27,S*1.53,S*.36)
    box(x-S*.52,y-S*1.82,S*1.03,S*2.3,P.ink)
    box(x-S*.43,y-S*1.7,S*.57,S*2,'#ac6046')
    box(x-S*.71,y-S*2,S*1.44,S*.51,P.bark)
    box(x-S*.75,y-S*2.27,S*1.53,S*.36,P.snow)
    if(b.id%3!==0)a.smoke.push([x,y-2.4*S])
   }
  }
 }

}
// Historic covered stairway. The axis follows OSM 283440818, with an
// inclined roof and floor sampled from the terrain, not house storeys.
export const FORTNA_ID=283440818
function fortna(a,b){
 const {s,P,cam,point,poly,line,add,zbuf}=a
 const lo=[196.4,-82.35],hi=[241.6,-117.7]
 const L=Math.hypot(hi[0]-lo[0],hi[1]-lo[1]),ux=(hi[0]-lo[0])/L,uy=(hi[1]-lo[1])/L
 const half=2.15,low=cam.height(...lo),high=cam.height(...hi),faces=[]
 const w=(t,v,z)=>{
  const x=lo[0]+ux*t-uy*v,y=lo[1]+uy*t+ux*v,base=low+(high-low)*t/L
  return [...point(x,y,z,base),(base-329)*.68*s+z*s*UP]
 }
 const face=(ps,color,edge=P.ink)=>{
  const vs=ps.map(p=>w(...p)),key=zbuf?.face(b.id,vs)
  faces.push({vs,key,color,edge,depth:vs.reduce((n,p)=>n+p[1]+p[2],0)/vs.length})
 }
 const side=(t0,t1,v,z0,z1,col)=>face([[t0,v,z0],[t1,v,z0],[t1,v,z1],[t0,v,z1]],col)
 const floor=.35,wall=2.85,ridge=3.65
 // Retaining plinth follows the actual hillside below the open arcade.
 for(let i=0;i<Math.ceil(L/3);i++){
  const t0=i*3,t1=Math.min(L,t0+3)
  for(const v of [-half,half]){
   const x=lo[0]+ux*(t0+t1)/2-uy*v,y=lo[1]+uy*(t0+t1)/2+ux*v
   const base=low+(high-low)*(t0+t1)/2/L
   side(t0,t1,v,Math.min(-.2,cam.height(x,y)-base),floor,'#85827b')
  }
 }
 // Stair treads across the full width; the open south-east side shows the steps.
 const n=Math.max(16,Math.round(L/.7)),rise=(high-low)/n
 for(let i=0;i<n;i++){
  const t=i*L/n,u=(i+1)*L/n
  face([[t,-half,floor],[u,-half,floor-rise],[u,half,floor-rise],[t,half,floor]],i%2?'#a29d91':'#b0a99b')
  face([[u,-half,floor-rise],[u,half,floor-rise],[u,half,floor],[u,-half,floor]],'#77736c')
 }
 side(0,L,-half,floor,wall,'#ddd8ca')
 side(0,L,half,floor,floor+.46,'#bbb5a5')
 for(let t=0;t<L;t+=3.15){
  const u=Math.min(L,t+.48)
  side(t,u,half,floor+.46,wall,'#eee9df')
  side(t,u,half-.23,floor+.46,wall,'#c7c3b9')
  face([[u,half-.23,floor+.46],[u,half,floor+.46],[u,half,wall],[u,half-.23,wall]],'#b8b3a6')
  if(s>1.8)side(t+.08,Math.min(u,t+.36),half+.015,1.35,1.94,'#795d49')
 }
 // Slate roof, two planes with restrained strips of snow.
 for(const v of [-1,1]){
  const edge=v*(half+.18),mid=v*(half+.18)*.58
  face([[0,edge,wall],[L,edge,wall],[L,0,ridge],[0,0,ridge]],v<0?'#505358':'#41454b')
  face([[0,edge,wall+.015],[L,edge,wall+.015],[L,mid,wall+(ridge-wall)*.42+.015],[0,mid,wall+(ridge-wall)*.42+.015]],mix(P.snow,P.shade,.25))
 }
 // Both end portals: masonry panels around a genuine open arch.
 for(const t of [0,L]){
  const z=4.15,opening=1.55,shoulder=2.22,top=2.73
  face([[t,-half,floor],[t,-opening,floor],[t,-opening,shoulder],[t,-half,z-.35]],'#eee9df')
  face([[t,opening,floor],[t,half,floor],[t,half,z-.35],[t,opening,shoulder]],'#eee9df')
  face([[t,-half,z-.35],[t,-opening,shoulder],[t,-.85,top-.12],[t,0,top],[t,.85,top-.12],[t,opening,shoulder],[t,half,z-.35],[t,1.5,z-.15],[t,0,z],[t,-1.5,z-.15]],'#e4dfd4')
  for(const v of [-1,1])face([[t,v*half,floor],[t,v*(half+.38),floor],[t,v*(half+.38),z-.1],[t,v*half,z-.1]],'#93979a')
  face([[t,-1.22,3.02],[t,1.22,3.02],[t,1.22,3.67],[t,0,3.82],[t,-1.22,3.67]],'#c7b9a2')
 }
 faces.sort((u,v)=>u.depth-v.depth)
 add(Math.max(w(0,0,0)[1],w(L,0,0)[1]),()=>{
  for(const f of faces)a.paint(f.key,()=>poly(f.vs,f.color,f.edge,.10*s))
  if(!zbuf)a.hits.push([b.id,[w(0,-half,wall),w(L,-half,wall),w(L,half,wall),w(0,half,wall)],Math.max(w(0,0,0)[1],w(L,0,0)[1])])
 })
}
export function terminalShelterTop(point,roof,base,s){
 const height=3.6,depth=((base-329)*RELIEF+height*UP)*s
 return roof.map(p=>[...point(...p,height,base),depth])
}
export function buildings(a,city){
 const {P,point,visible,s,cam,add,poly,box,line}=a
 if(s>=1.15&&typeof Path2D==='function')a.zbuf=makeDepth(a.w,a.h)
 const restoreRail=a.zbuf?a.prepareRailDepth?.():null
 a.paint=(key,fn)=>a.zbuf?a.zbuf.paint(a.c,key,fn):fn()
 drawTylexOverpass(a)
 drawZbonekNotice(a)
 drawKlevetovDetails(a)
 drawStolmatGuard(a)
 drawPennyTotem(a)
 drawCemeteryContainer(a)
 drawSkbStacks(a)
 drawBartKostelWall(a)
 drawFreitagCanopy(a)
 drawZastChalZahrDetails(a)
 drawKroupVysluniDetails(a)
 drawBorSlatDetails(a)
 drawMezDetails(a)
 drawLhoKneDetails(a)
 drawZabDetails(a)
 drawJasDetails(a)
 drawKochDetails(a)
 drawKladDetails(a)
 drawPodDetails(a)
 drawBabDetails(a)
 drawSmrSouthDetails(a)
 drawSmrNorthDetails(a)
 drawCeramicChimney(a)
 drawCeramicChimney(a,mrazekStack)
 drawCeramicChimney(a,tylexHeatingStack)
 drawHavelBust(a)
 drawMasarykStatue(a)
 drawFlorian(a)
 drawLockerSiteDetails(a)
 paintAlbertAreaFence(a)
 drawAlbertRearSign(a)
 paintCourtGate(a)
 drawHavelBenches(a)
 paintCeskaFences(a,city.buildings)
 drawSurveyedShelters(a)
 drawRefuseShelters(a)
 drawEstateEntranceDetails(a)
 drawShellStalls(a)
 drawElps(a)
 drawSchoolObjects(a)
 drawPublicPlayEquipment(a)
 function* parts(){
  for(const b of city.buildings){
   if(b.id===113988425){
    yield {...b,rings:[freitagMain]}
    yield {...b,wing:"freitag-low",rings:[freitagLow]}
    continue
   }
   if(b.id===artsSchoolId){
    const layout=artsSchoolVolumes(b.rings[0],b.roof)
    yield {...b,rings:[layout.main],roof:layout.roof,originalSchoolEdges:layout.edges}
    yield {...b,wing:'arts-street',rings:[layout.lower]}
    yield {...b,wing:'arts-annex',rings:[artsAnnexRing(b.rings[0])]}
    continue
   }
   if(b.id===113989492){
    const volumes=secondaryVolumes(b.rings[0])
    if(volumes){
     for(const part of volumes)yield {...b,rings:[part.ring],schoolWing:part.wing,originalSchoolEdges:part.edges}
     continue
    }
   }
   if(b.id!==113989789){yield b;continue}
   const r=b.rings[0]
   yield {...b,wing:'hall',rings:[[r[5],r[6],r[7],r[8],r[9],r[0]]]}
   yield {...b,wing:'office',rings:[[r[0],r[1],r[2],r[3],r[4],r[5]]]}
  }
 }
 for(let b of parts()){
  if(!intersects(b.b,a.bounds))continue
  let {id,k,rings,x,y,l}=b
  if(id===mezShelterId||isSurveyedShelterBuilding(id)||refuseShelterIds.has(id)||vysluniUnbuilt.has(id))continue
  let base=id===potuckyApartments.id?potuckyBase(b,cam.height):(id===113988580||id===nadrazniFront.low)?Math.max(...rings[0].map(([u,v])=>cam.height(u,v))):cam.height(x,y),[X,Y]=point(x,y,0,base),width=b.b[2]-b.b[0],height=b.b[3]-b.b[1],size=Math.max(width,height)
  if(!visible(X,Y,(size+Math.max(42,b.osm?.wall||0))*s))continue

  if(id===1193193125||id===640382215){
   const R=(id===640382215?2.54:4.15)*s,H=(id===640382215?18:12.4)*s
   add(Y+4*s,()=>{
    roundTower(a,X,Y,R,H,id===1193193125)
    a.hits.push([id,[[X-R,Y],[X-R,Y-H],[X+R,Y-H],[X+R,Y]],Y])
   })
   continue
  }
  if(id===FORTNA_ID){fortna(a,b);continue}
  if(id===druzstevni2.id){drawDruzstevni2(a,b,base);continue}
  if(id===druzstevniGarage.id){drawDruzstevniGarage(a,base);continue}
  const rng=random(Math.imul(166561,id)),spec=b.wing==='freitag-low'?freitagAnnexSpec:b.wing==='arts-annex'?artsSchoolAnnex:b.wing==='arts-street'?artsStreetWing:special.get(id)||b.future,centre=Math.abs(x)<160&&Math.abs(y)<82
  const profile=spec?null:(b.profile||buildingProfile(b))
  let levels=spec?.[2]||(rekreacniBlocks.has(id)?profile?.levels:null)||b.osm?.levels||profile?.levels||l||(centre||size>23?2:1)
  let H=spec?.[3]||(rekreacniBlocks.has(id)?profile?.H:null)||b.osm?.wall||(b.osm?.levels?levels*(profile?.kind==='apartments'?2.85:3.23)+.65:profile?.H)||(levels*3.23+.72)
  let color=spec?.[0]||estateFrontColors.get(id)||profile?.color||plaster[Math.floor(rng()*plaster.length)]
  if(b.wing==='office'){H=7.6;levels=2;color='#c25538'}
  if(b.schoolWing){H=9.95;levels=3}
  const roofColor=(b.schoolWing?'#945644':spec?.[1])||profile?.roofColor||tiles[Math.floor(rng()*tiles.length)]
  const roof=mix(tyrsovaSouthRoofs.get(id)??(!spec?(trebetinskaStreetRoofs.get(id)??westStreetAuditRoofs.get(id)??westOfRailRoofs.get(id)):undefined)??roofColor,P.ink,.21*a.t)
  const kind=spec?.[4]||profile?.kind||k,faces=[],ground=rings[0].map(([x,y])=>point(x,y,0,base))
  b={...b,profile,base,H,rng,levels,kind,spec,centre,roof,roofData:id===kladChapel.id?kladChapelRoof(rings[0]):id===novChapel.id?novChapelRoof(rings[0]):id===jasChapel.id?jasChapelRoof(rings[0]):id===zabChapel.id?zabChapelRoof(rings[0]):id===lhoGuesthouseId?lhoGuestRoof(rings[0]):brnHipIds.has(id)?brnBrahmHipRoof(b):id===113988922?capYellowRoof(b.roof):id===113988796?capTanRoof(b.roof):id===poolRestaurant.id?poolRestaurantRoof(b.roof):id===poolRestaurant.annex?[]:rekreacniBlocks.has(id)||ctvrtkyRowSpecs.has(id)||reviewFlatRoofs.has(id)?[]:id===ctvrtkyBlock.id?ctvrtkyBlockRoof(b.roof):[lhoChapel.id,kneChapel.id].includes(id)?lhoKneRoof(rings[0],id):id===mezChapel.id?mezChapelRoof(rings[0]):id===slatChapel.id?slatChapelRoof(rings[0]):id===trebetinChapel.id?trebetinChapelRoof(rings[0]):id===pruchodni.id?[]:id===69728067?(farmHip(rings[0])||b.roof):id===valea.id?b.roof:id===iceHouseId||id===iceYardAnnexId||kind==='arts'?b.roof:id===viaductSolarId?viaductSolarRoof(rings[0]):b.schoolWing?schoolWingRoof(rings[0]):kind==='square-cross'?crossRoof(rings[0],id):kind==='bus-terminal'?busTerminalRoof(rings[0]):['retail-east','penny'].includes(kind)?retailRoof(b):kind==='bartova'?bartovaRoof(rings[0]):kind==='bartova-annex'?[]:(townRow.get(id)?.flat||westSquareHouses.get(id)?.flat)?[]:(flatSchoolRoof(id)||tyrsovaFlat.has(id)||['albert','coop','coop-annex','firestation','mas11','primary','arts-annex','arts-street-wing','viaduct-low','station-shed','ceska-workshop','ceska-ferrokont','afk-club','elektro','ceskobr-commerce'].includes(kind))?[]:id===394959882?(trebetinskaRoof(rings[0])||roofGeometry(b,profile)):roofGeometry(b,profile),color,faces,trim:mix('#fff0d6',P.shade,.24+.26*a.t)}
  if(kind==='apartments'&&deepNight(a.activity.hour)){
   const keys=[]
   for(let edge=0;edge<rings[0].length;edge++){
    const layout=apartmentFacadeLayout(b,edge),p=rings[0][edge],q=rings[0][(edge+1)%rings[0].length],len=Math.hypot(p[0]-q[0],p[1]-q[1])
    const pitch=Math.min(2.65,len/Math.max(1,layout.windows.length))
    for(let j=0;j<layout.windows.length;j++)for(let k=0;k<levels;k++){
     if(k===0&&layout.doors.some(d=>Math.abs(layout.windows[j]-d)*len<pitch*.6))continue
     keys.push(edge+':'+j+':'+k)
    }
   }
   b.nightWindows=pickNightWindows(id,keys)
  }
  const depth=ground.map(p=>p[1]),front=Math.max(...depth),back=Math.min(...depth)
  const sort=kind==='church'?front:kind==='castle'?front-1.6*s:kind==='town'?front-1.6*s:front*.6+back*.4
  if(s<.53&&size*s<3)continue
  const sloped=(!spec&&id!==55935891||nadrazniTerrainWall(id))&&s>.52
  if(s>.52){
   const contact=sloped?terrainRing(rings[0]).map(([u,v])=>point(u,v)):ground
   poly(contact.map(([u,v])=>[u+s*H*.46,v+s*H*.25]),P.shadow+'4a',P.shadow+'16',s*.7)
   poly(contact,P.shadow+'a0',P.shadow+'40',s*.42)
  }
  for(const ring of rings){
   for(let j=0;j<ring.length;j++){
    const p=ring[j],q=ring[(j+1)%ring.length],A=point(...q,0,base),B=point(...p,0,base)
    if(B[0]-A[0]<.16)continue
    let len=Math.hypot(p[0]-q[0],p[1]-q[1])
    const entry=kind==='church'?(id===kochChurch.id?Math.min(p[0],q[0])<2706:Math.min(p[0],q[0])<239)&&len>3:kind==='chapel'&&j===3
    const passage=schoolPassage(id,p,q)
    const outline=(id===square1065.id?square1065Opening(j,len*s,H*s*UP,s,UP):null)??(sloped?slopeOutline(q,p,base,cam.height,H,s):passageOutline(len*s,H*s*UP,passage,s))
    const mappedDoors=ring===rings[0]&&b.osm?.entrances?(b.osm.entrances[j]||[]).map(t=>({t,y:sloped?-(cam.height(q[0]+(p[0]-q[0])*t,q[1]+(p[1]-q[1])*t)-base)*RELIEF*s:0})):[]
    // For this façade the physical orientation is independent of the camera.
    let westFacing=false
    if(id===nadrazniFront.eight||id===nadrazniFront.back){
     const nx=(p[1]-q[1])/len,ny=(q[0]-p[0])/len
     westFacing=Math.abs(nx)>.6&&nx*(pointIn([(p[0]+q[0])/2+nx*.15,(p[1]+q[1])/2+ny*.15],ring)?-1:1)<0
    }
    faces.push({A,B,len,westFacing,j:b.originalSchoolEdges?.[j]??j,entry,passage,sloped,outline,mappedDoors,schoolEntry:schoolEntrance(id,p,q),gate:kind==='monastery'?monasteryGate(p,q):null,key:(A[1]+B[1])*.5})
   }
  }
  faces.sort((u,v)=>u.key-v.key)
  surfaces(a,b)
  const landing=id===valea.id&&faces.some(f=>f.j===valea.entranceEdge&&f.B[0]-f.A[0]>s*.85)?valeaLanding(a,b):null
  const valeaRail=id===valea.id?paintValeaRail(a,b):null
  const pruchodniDetail=pruchodniParts(a,b)
  const potuckyDetail=potuckyParts(a,b)
  const barnGable=paintNorthBarnGable(a,b)
  const wineDetails=id===square1065.id?drawSquare1065Details(a,b):null
  const crossDetails=kind==='square-cross'?crossRoofDetails(a,b):null
  const balconies=kind==='mas7'?drawSquare216Balconies(a,b):null
  const canopy=b.schoolWing?null:id===stationFront.id?stationCanopy(a,b):kind==='primary'?schoolCanopy(a,b):id===square215.id?drawSquare215Awning(a,b):id===albert.id?drawAlbertFront(a,b):schoolPorch(a,b)
  const tower=id===kochChurch.id?kochTower(a,b,UP):id===havirnaFront.id?paintHavirnaTower(a,b):kind==='church'||kind==='chapel'?towerMesh(a,b):null
  const havDormers=id===havirnaFront.id?paintHavirnaDormers(a,b):null
  const poolDetails=poolRestaurantRoofDetails(a,b)
  const gable=kind==='chapel'?chapelGable(a,b):kind==='mas7'?squareGable(a,b):kind==='town'||kind==='arts'?civicGable(a,b):null
  const flags=kind==='town'?drawTownHallPoles(a,b):null
  const westGable=kind==='west-square-row'?westSquareGable(a,b):null
  const northRoof=kind==='north-square-row'?paintNorthSquareRoofObjects(a,b):spektrumRoofDetails(a,b)
  add(sort,()=>{
   // Restore the snowy walkway in the opening after the footprint shadow.
    if(id===55935891)line([[587.5,289.1],[588.7,294.9]].map(p=>point(...p,0,base)),mix(P.snow,P.shade,.48),1.75*s)
   for(const f of faces)a.paint(f.key3d,()=>{
    facade(a,b,f)
   })
   drawRoof(a,b)
   poolDetails?.()
   paintPruchodniSolar(a,b)
   paintHasJirSolar(a,b)
   paintBartKostelSolar(a,b)
   paintBorovaSolar(a,b)
   pruchodniDetail?.()
   potuckyDetail?.()
   barnGable?.()
   valeaRail?.()
   landing?.()
   northRoof?.()
   westGable?.()
   crossDetails?.()
   wineDetails?.()
   if(kind==='square-150')drawSquare150Chimney(a,b)
   canopy?.()
   if(b.wing==='office'){fireStationTower(a,b);fireStationEntry(a,b)}
   balconies?.()
   gable?.()
   flags?.()
   havDormers?.()
   tower?.()
   if(!a.zbuf&&(s>=.66||spec)){
    let top=ground.map(([u,v])=>[u,v-s*UP*H])
    a.hits.push([id,top,front])
    for(const f of faces)if(f.B[0]-f.A[0]>1)a.hits.push([id,wallVertices(f,0).map(([u,v])=>[u,v]),Math.max(f.A[1],f.B[1])])
   }
  })
 }
 restoreRail?.()
 if(s>=.5)for(const {posts,roof} of city.terminalShelters||[]){
  const [x,y]=point(...posts[1])
  if(!visible(x,y,s*14))continue
  const base=cam.height(...posts[1])
  const vertices=terminalShelterTop(point,roof,base,s),top=vertices.map(([x,y])=>[x,y])
  // The roof is opaque above the actual footway. Register it before
  // finish() just like a building face, so it only covers walkers behind it.
  const key=a.zbuf?.face(0,vertices)
  add(y,()=>{
   for(const p of posts)line([point(...p),point(...p,3.4,base)],P.ink,.19*s)
   a.paint(key,()=>poly(top,P.snow,P.stone,.1*s))
  })
 }
 a.zbuf?.finish()
}

// Approximate hose-drying tower from the dated SDH photo, at the junction of the two wings.
function fireStationEntry(a,b){
 const f=b.faces.find(f=>f.j===4)
 if(!f)return
 const {s,P,point,poly}=a,r=b.rings[0],A=r[4],B=r[5],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
 if(L<.1)return
 const p=(u,v,h)=>point(A[0]+u*dx+v*dy/L,A[1]+u*dy-v*dx/L,h,b.base)
 const h=3.48
 poly([p(.03,0,h),p(.97,0,h),p(.97,1.72,h),p(.03,1.72,h)],mix('#7c7472',P.snow,.66),P.ink,.10*s)
 poly([p(.03,1.72,h-.18),p(.97,1.72,h-.18),p(.97,1.72,h),p(.03,1.72,h)],'#9e5541',P.ink,.08*s)
}
function fireStationTower(a,b){
 const {point,poly,line,s,P}=a,base=b.base,cx=128.9,cy=115.6,H=12.8
 const ring=[[cx-1.42,cy-2.48],[cx+2.48,cy-1.42],[cx+1.42,cy+2.48],[cx-2.48,cy+1.42]]
 const p=(q,z)=>point(q[0],q[1],z,base)
 const sides=ring.map((q,i)=>({q,n:ring[(i+1)%4],i})).filter(({q,n})=>p(q,0)[0]>p(n,0)[0])
 sides.sort((a,b)=>p(a.q,0)[1]-p(b.q,0)[1])
 for(const {q,n,i} of sides){
  poly([p(q,4.4),p(n,4.4),p(n,H),p(q,H)],i%2?'#94382c':'#d24a32',P.ink,.12*s)
  const mid=(t,z)=>p([q[0]+(n[0]-q[0])*t,q[1]+(n[1]-q[1])*t],z)
  poly([mid(.22,4.4),mid(.78,4.4),mid(.78,H),mid(.22,H)],'#58616a')
  for(const f of [.35,.65]){const pt=(z,t)=>p([q[0]+(n[0]-q[0])*t,q[1]+(n[1]-q[1])*t],z);poly([pt(H-2,f-.12),pt(H-2,f+.12),pt(H-1,f+.12),pt(H-1,f-.12)],'#415361','#e1e2db',.08*s)}
 }
 poly(ring.map(q=>p(q,H)),P.snow,'#4e5657',.18*s)
 const service=p([cx-.65,cy+.62],H),Q=p([cx+1.23,cy-.32],H)
 line([service,[service[0],service[1]-.56*s]],'#39434a',.48*s)
 line([Q,[Q[0],Q[1]-2.12*s]],'#615f60',.13*s)
 line([[Q[0]-.36*s,Q[1]-1.71*s],[Q[0]+.37*s,Q[1]-1.81*s]],'#6f7070',.085*s)
}

function squareGable(a,b){
 const p=b.rings[0][square216.main],q=b.rings[0][square216.main+1]
 if(!b.faces.some(f=>f.j===square216.main))return null
 const v=(t,h)=>{
  const [x,y]=xy(q,p,t),z=b.H+h
  return [...a.point(x,y,z,b.base),(b.base-329)*.68*a.s+z*a.s*UP]
 }
 const pts=[[.385,0],[.406,.63],[.447,1.65],[.486,2.40],[.519,2.40],[.556,1.64],[.593,.61],[.616,0]].map(t=>v(...t))
 const key=a.zbuf?.face(b.id,pts)
 return ()=>a.paint(key,()=>{
  a.poly(pts,'#ce9e76','#744a39',.11*a.s)
  a.poly([v(.476,0),v(.476,1.06),v(.524,1.06),v(.524,0)],'#28394c','#f4e3bf',.09*a.s)
 })
}
