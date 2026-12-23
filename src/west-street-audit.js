import {streetPatchSections} from './trebetin-review.js'
import {ctvrtkyTrees} from './na-ctvrtkach.js'
import {trebetinskaSchoolRoofs,trebetinskaSchoolTrees} from './trebetinska-school-link.js'
import {trebetinskaWestTrees} from './trebetinska-west.js'
import {purkynovaYardTrees} from './purkynova-yards.js'
// Reviewed from ČÚZK orthophotos. Heights are stylised; don't infer entrances.
export const halasovaWest={
 key:'Halasova',
 roofTones:[
  [113988571,'#59535a'],[113988575,'#9b4a40'],[113988757,'#6b4d43'],
  [113989060,'#55535a'],[113989129,'#745046'],[113989267,'#aca6a1'],
  [113989491,'#55565a'],[113989572,'#9c644a'],[113989589,'#9c564a'],
  [113989636,'#5e5056'],[113990225,'#9b5b46'],[113990259,'#615158'],
  [113990305,'#6c534b'],[481032011,'#826655'],[686827990,'#444955'],
 ],
 trees:[[-705.7,670.7,7,false],[-691.7,663.8,5,false],[-729.4,691.3,7,false],[-576.1,565,8,false]],
}
export const naLavickach={
 key:'Na Lavičkách',
 roofTones:[
  [113988446,'#aa5545'],[113988568,'#674c46'],[113988666,'#8b624c'],
  [113988760,'#b4b4af'],[113989170,'#777e85'],[113989195,'#8b6250'],[113990240,'#485360'],
 ],
 trees:[[-568.4,532,6,false],[-537.2,475.2,7,false],[-526,376.8,6,false],[-543,526.7,6,false]],
}
export const lesna={
 key:'Lesná',
 roofTones:[
  [113988427,'#68504c'],[113988480,'#896651'],[113988509,'#755347'],
  [113988546,'#97664b'],[113988558,'#87674e'],[113988743,'#505158'],
  [113988956,'#5c5960'],[113988959,'#795449'],[113989197,'#5d5056'],
  [113989240,'#655555'],[113989327,'#a2523e'],[113989348,'#775447'],
  [113989414,'#4e4b54'],[113989484,'#5c4d48'],[113989832,'#b3b0a7'],
  [113990070,'#67737b'],[481032009,'#9b544d'],
 ],
 trees:[[-499.2,566.7,8,false],[-466.1,588.7,7,false],[-446.1,594,8,false],
 [-409.3,644,6,false],[-400.8,665.2,8,false],[-409.9,677.4,5,false],[-395.6,686,7,false]],
}
export const southPodlesi={
 key:'Podlesí jih',
 roofTones:[
  [113988544,'#8b624b'],[113988753,'#8d503d'],[113988779,'#a05a43'],
  [113988844,'#80514b'],[113989076,'#8d4b44'],[113989169,'#6d6960'],
  [113989234,'#8f6254'],[113989332,'#645053'],[113989575,'#794c48'],
  [113990027,'#86614c'],[113990202,'#726b63'],
 ],
 trees:[[-288.5,639.3,5,false],[-282.7,652.9,8,false],[-282.2,660.7,7,false],
  [-279.5,672.4,8,false],[-277.8,691,7,false],[-273.7,702.7,8,false]],
}
export const southRybniky={
 key:'Rybníky u betlému',
 roofTones:[
  [113988442,'#673f38'],[113988469,'#a35140'],[113988564,'#854b3d'],
  [113988615,'#54555d'],[113988677,'#68666a'],[113988694,'#9b6246'],
  [113988858,'#454e5a'],[113988927,'#6d5556'],[113989452,'#77777a'],
  [113989468,'#ad543e'],[113989581,'#ab6852'],[850074408,'#aca8a0'],
 ],
 trees:[[-552.1,-206.3,6,false],[-542.7,-194.9,6,false],[-560.2,-171,8,false],
 [-603.1,-181.6,7,false],[-615.2,-175.2,5,false],[-621.2,-274.5,5,false],[-629,-266.4,8,false]],
}
export const northRybniky={
 key:'Rybníky sever',
 roofTones:[[113989156,'#866558'],[113989664,'#a86b50']],
 trees:[[-696.4,-377.9,8,false],[-679.1,-337,7,false],[-666.6,-350.7,6,false],[-653.9,-348.1,6,false],
  [-641.1,-389.6,8,false],[-616.7,-368.2,7,false],[-641.8,-297,6,false]],
}
export const ceskaKretinka={
 key:'Česká u Křetínky',
 roofTones:[[113988878,'#bab7ae'],[113989551,'#6a4440'],[113988828,'#8e624e']],
 trees:[[-697.3,-481.9,8,false],[-676.9,-474.4,8,false],[-665.1,-466.6,7,false],
  [-652.3,-464.7,8,false],[-640.3,-472.2,8,false],[-618.8,-465.2,8,false],
  [-609.1,-449.9,7,false],[-639.3,-406.8,7,false],[-612.7,-406.5,8,false],
  [-602.2,-399,8,false],[-592.8,-383.5,7,false],[-707.1,-446,7,false]],
}
export const ceskaServicesFront={
 key:'Česká u Technických služeb',
 roofTones:[],
 trees:[[-559.7,-352.6,5,false],[-542.5,-367.6,8,false],[-518.2,-360.4,7,false],[-502,-391.8,5,false],
  [-601.3,-441.3,7,false],[-586.8,-445.5,6,false],[-486,-380.4,7,false],[-509,-397.9,6,false]],
}
// Workshop frontage and the facing row on the west approach to the bridge.
export const ceskaFolerFront={
 key:'Česká u autoservisu Foler',
 roofTones:[[113989017,'#93634d'],[113989586,'#84564b'],[113989116,'#a16d52']],
 trees:[[-678.3, -556.2, 6, false], [-663.7, -560.3, 7, false], [-654.3, -558.9, 6, false], [-643.4, -552.3, 8, false], [-596.6, -536.7, 8, false], [-588.4, -520.0, 8, false]],
}
export const ceskaFerrokontFront={
 key:'Česká u Ferrokontu',
 roofTones:[],
 trees:[[-696.1, -575.9, 8, false], [-711.3, -548.6, 7, false], [-725.7, -540.3, 8, false], [-777.8, -540.6, 8, false], [-810.6, -543.1, 7, false]],
}
// Last built-up frontage west of Ferrokont, before the wooded continuation.
export const ceskaDamEnd={
 key:'Česká pod hrází',
 roofTones:[[113988437,'#a27161'],[113989328,'#b7bfc1'],[113989432,'#805651'],
  [113989724,'#82635b'],[113990193,'#a8a39b']],
 trees:[[-881.3, -592.3, 6, false], [-872.3, -602.3, 6, false], [-869.6, -580.1, 8, false], [-886.0, -576.4, 7, false], [-845.9, -596.7, 7, false], [-837.0, -574.5, 8, false], [-906.3, -603.1, 6, false]],
}
// Central and northern frontage facing the service-lane junction; playground unchanged.
export const kralovceStreet={
 key:'U Královce',
 roofTones:[[850074402,'#4e5864'],[481032013,'#c7c9c7'],[113990132,'#a46753'],
  [1084272364,'#aea293'],[980199502,'#c9cbca'],[113990310,'#85726a']],
 trees:[[-470.3, 204.7, 6, false], [-444.8, 199.4, 7, false], [-433.9, 216.1, 8, false], [-447.1, 257.8, 5, false], [-461.8, 262.2, 5, false], [-461.4, 293.1, 6, false], [-417.3, 312.0, 6, false], [-403.0, 318.1, 8, false], [-422.0, 315.9, 5, false]],
}
// The eastern face is documented in the August 2026 street panorama.
export const kralovceGreenGarage={id:1330868152,frontEdge:2,roofTone:'#727b52',coping:'#c6c6bf',
 wall:'#666d72',door:'#e7e8e4',glass:'#646e74',doorStart:.16,doorEnd:.68,
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=3rStQZFLB_X_o1nWiAi_BQ&heading=248'}
// From the south edge of the playground to Halasova, not the bridge or the tracks.
export const kralovceSouth={
 key:'U Královce jih k Halasově',
 roofTones:[[113989163,'#755c56'],[113988636,'#a88068'],[113988497,'#976852'],
  [113989127,'#b17f65'],[113989274,'#9b6153'],[113989898,'#ad795f']],
 trees:[[-373.9, 407.9, 8, false], [-365.3, 397.2, 7, false], [-349.7, 383.6, 9, false], [-342.2, 393.3, 8, false], [-333.2, 408.6, 7, false], [-333.6, 423.6, 7, false], [-324.8, 443.4, 7, false], [-345.2, 367.3, 9, false], [-352.6, 358.6, 8, false]],
}
// Northern frontage and the wooded riverbank at the cycleway connection.
export const kralovceNorth={
 key:'U Královce sever u cyklostezky',
 roofTones:[[113990163,'#a0644f'],[254858691,'#a96552'],[254858952,'#a76a55']],
 trees:[[-414.8, 122.9, 8, false], [-414.1, 151.8, 8, false], [-418.0, 168.8, 8, false], [-427.5, 182.7, 8, false], [-430.2, 207.0, 8, false], [-424.1, 102.7, 8, false], [-423.2, 86.8, 8, false], [-433.6, 66.9, 7, false], [-443.8, 133.3, 6, false], [-462.3, 202.5, 6, false], [-439.7, 216.8, 7, false]],
}
export const kralovceCycleSurface={id:299638897,length:100}
export const naPozaru={
 key:'Na Požáru',
 roofTones:[[113989204,'#373d4b'],[113988933,'#60514c'],[481032004,'#766650'],
  [113988816,'#505158'],[113988911,'#875042'],[113989031,'#68666a'],
  [113988478,'#9b795a'],[113990251,'#514745'],[113990051,'#56484a']],
 trees:[[-241.9,-278.8,8,false],[-243.6,-250.0,7,false],[-270.1,-260.5,7,false],[-268.3,-240.4,6,false],[-243.6,-228.4,7,false],
  [-195.0,-243.4,8,false],[-240.5,-169.9,7,false],[-249.4,-152.8,7,false],[-240.4,-142.2,7,false]],
}
export const naKopecku={
 key:'Na Kopečku',
 roofTones:[[412609059,'#754a39'],[412609136,'#875145'],[412609118,'#896156'],[412609140,'#565658'],
  [412609119,'#565657'],[412609143,'#aaa7a3'],[113988849,'#8b8880'],[481032015,'#765047'],
  [412609141,'#5d616a'],[412609137,'#97664b'],[412609050,'#8a6c58'],[412609142,'#aaa9a1']],
 trees:[[-391.89, -282.39, 7, false], [-394.74, -274.02, 6, false], [-419.36, -266.22, 7, false], [-418.0, -251.01, 6, false], [-377.42, -232.18, 6, false], [-375.69, -225.33, 7, false], [-391.65, -203.65, 8, false], [-394.62, -175.88, 6, false], [-390.78, -159.72, 8, false], [-350.32, -203.27, 7, false]],
}
export const purkynovaWestFront={
 key:'Purkyňova západ',
 roofTones:[[394959709,'#858382'],[394959556,'#55565a'],[394959563,'#666664'],
  [113988436,'#4e535d'],[113989298,'#855546'],[113989122,'#916253'],
  [113990109,'#6e6862'],[394959456,'#4f4d57']],
 trees:[],
}
export const purkynovaEastFront={
 key:'Purkyňova východ',
 roofTones:[[394959449,'#6e5a56'],[394959822,'#875d50'],[394959824,'#a57050'],[394959909,'#955f48'],
  [394959474,'#9b6049'],[394959469,'#a36b4d'],[394959635,'#965e43'],[394959878,'#ac7655'],
  [394959837,'#95664d'],[394959551,'#9d573c']],
 trees:purkynovaYardTrees,
}
export const trebetinskaWestFront={
 key:'Třebětínská od Příční k Rekreační',
 roofTones:[[394959683,'#4e4e53'],[394959466,'#986d54'],[394959839,'#9b5549'],[394959835,'#855946'],
  [394959821,'#a46b4b'],[394959511,'#6d5850'],[394959707,'#90654b'],[394959642,'#9b644a'],
  [394959613,'#a9614b'],[394959866,'#71514e'],[394959768,'#865453']],
 trees:trebetinskaWestTrees,
}
export const trebetinskaSchoolFront={
 key:'Třebětínská od Rekreační ke školce',
 roofTones:trebetinskaSchoolRoofs,
 trees:trebetinskaSchoolTrees,
}
export const ctvrtkyEast={key:'Na čtvrtkách u školky',roofTones:[],trees:ctvrtkyTrees}
const reviewedSections=[halasovaWest,naLavickach,lesna,southPodlesi,southRybniky,northRybniky,ceskaKretinka,ceskaServicesFront,ceskaFolerFront,ceskaFerrokontFront,ceskaDamEnd,kralovceStreet,kralovceSouth,kralovceNorth,naPozaru,naKopecku,purkynovaWestFront,purkynovaEastFront,trebetinskaWestFront,trebetinskaSchoolFront,ctvrtkyEast,...streetPatchSections.map(s=>({key:s.name,roofTones:s.roofTones,trees:s.trees}))]
// A later field review supersedes earlier roof tones at adjacent section boundaries.
const lastRoofSection=new Map(reviewedSections.flatMap((s,i)=>s.roofTones.map(([id])=>[id,i])))
export const westStreetSections=reviewedSections.map((s,i)=>({...s,roofTones:s.roofTones.filter(([id])=>lastRoofSection.get(id)===i)}))
export const westStreetAuditRoofs=new Map(westStreetSections.flatMap(s=>s.roofTones))
export const westStreetAuditTrees=westStreetSections.flatMap(s=>s.trees)

// Visible access pavement on the opposite bank of Zábludovský potok.
// This surface does not grant public access or create a route in the graph.
const halasovaBankTrace=[
 [-519.5,575.0],[-525.8,573.2],[-532,575.0],[-542.1,578.5],[-552.1,581.8],
 [-557.4,584.7],[-568,587.9],[-578.3,593.8],[-589,601.6],[-600.4,609.7],
 [-613,620],[-624.6,630.8],[-637.5,645.1],[-644.9,658.2],[-649.6,670.4],[-655.7,676.8],[-662.1,679.9],
]
function strip(pts,w){
 const side=sign=>pts.map(([x,y],i)=>{
  const p=pts[Math.max(0,i-1)],q=pts[Math.min(pts.length-1,i+1)]
  const dx=q[0]-p[0],dy=q[1]-p[1],m=sign*w/2/Math.hypot(dx,dy)
  return [x-dy*m,y+dx*m]
 })
 return [...side(1),...side(-1).reverse()]
}
// Existing asphalt flare at the elbow; private driveway continuations excluded.
export const lesnaBend={id:-170344,ring:[
 [-460,606.2],[-453.1,609],[-446.6,610.4],[-439.6,612.9],[-434.7,619.6],
 [-431.4,627.1],[-428.5,637.3],[-433.4,639.6],[-439.4,640.4],[-447.3,645.4],
 [-451.3,645.7],[-452.2,641.5],[-451.5,632.3],[-452.2,624.3],[-455.5,615.7],
]}
// Existing small road-edge flare. It is not marked parking or a new turn.
export const podlesiShoulder={id:-170345,ring:[
 [-296.1,697.7],[-292.3,698.5],[-291,703.3],[-288.9,708.8],[-286.7,711],
 [-287.4,715.2],[-293.6,718],[-295.2,716],
]}
export const rybnikyJunction={id:-170347,ring:[
 [-561.3,-189.6],[-558.8,-190.5],[-556.8,-193.3],[-556.1,-196.6],[-553.5,-196.3],
 [-550.6,-192.1],[-548.1,-188.3],[-545.6,-181],[-547.4,-178.5],[-550.8,-181.3],
 [-553.9,-183],[-558.6,-181.9],[-562.7,-181.3],[-565.3,-182.4],
]}
// Existing taper where the narrow minor street meets Česká. No vehicle bay.
export const rybnikyNorthMouth={id:-170348,ring:[
 [-664.8,-448.3],[-661.2,-447.1],[-656.6,-444.9],[-652.8,-443.3],[-653.9,-441.3],
 [-657.5,-438.5],[-660.2,-433.8],[-661.7,-428.2],[-663.3,-425.2],[-666.9,-426.8],
 [-666,-432.1],[-664.2,-436.9],[-662.4,-441.9],[-662.6,-444.1],
]}
// Existing forecourt beside the two workshop roofs, not public parking.
export const ceskaFolerApron={id:-170349,ring:[[-619.5, -549.5], [-615.9, -548.1], [-607.8, -544.2], [-609.1, -539.5], [-611.9, -531.1], [-616.7, -526.7], [-622.4, -524.2], [-627.3, -520.8], [-631.7, -524.2], [-628.6, -529.2], [-625.7, -536.4], [-621.4, -544.5]]}
// Existing forecourt inside the eastern factory approach, clear of the street.
export const ceskaFerrokontApron={id:-170350,ring:[[-717.8, -584.2], [-712.5, -580.9], [-708.5, -575.3], [-705.1, -569.8], [-706.7, -567.0], [-711.4, -563.7], [-713.1, -564.8], [-712.2, -572.6], [-717.6, -573.4]]}
// Visible pale surface approaching the yard; not an access or routing change.
export const ceskaDamYardApproach={id:-170351,ring:[[-880.8, -614.0], [-875.3, -615.1], [-873.3, -613.2], [-874.8, -609.5], [-875.3, -604.8], [-874.6, -598.1], [-873.0, -588.4], [-875.7, -588.3], [-876.8, -593.7], [-877.7, -600.9], [-878.4, -605.9], [-879.3, -609.5]]}
export const westStreetPaved=[{id:-170343,ring:strip(halasovaBankTrace,3.8)},lesnaBend,podlesiShoulder,rybnikyJunction,rybnikyNorthMouth,ceskaFolerApron,ceskaFerrokontApron,ceskaDamYardApproach]
export const westStreetPavedIds=new Set(westStreetPaved.map(p=>p.id))
