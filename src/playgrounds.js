import {geo,pointIn} from './geo.js'
import {mix} from './palette.js'
import {drawPlayEquipment} from './school-grounds.js'

const catalog=(slug,id)=>'https://www.venkazdyden.cz/detail-hriste/'+slug+'/'+id
const directory='https://detskehernicky.cz/obec/letovice'
const municipal='https://www.letovice.net/file/736721'
const pool='https://tsletovice.cz/index.php?Itemid=104&id=5&option=com_content&view=article'
// Ring and prop offsets are in local metres, based on ortho recognition. Where
// a verified venue has no clear footprint, keep a place card only, not a model.
const rows=[
 ['pruchodni','Průchodní',49.54445,16.58443,'Sídliště mezi Průchodní a Komenského','Herní sestava se skluzavkou a lanovým lezením.',[catalog('pruchodni',14177)], [[-9.4,-1.2],[15.4,-3],[17.0,6],[9.1,8.2],[-8,10]], [['play',6.9,1.8,-1.5],['climb',-4.9,4.0,-.08]]],
 ['druzstevni','Družstevní',49.54514,16.58428,'Západně od domu Družstevní 904/2','Lanová pyramida, houpačky a lezecké prvky.',[catalog('druzstevni',14176)], [[-7.9,-6.4],[7.2,-8.4],[9.3,6.8],[-6.2,8.6]], [['rope',2.55,1.2,-.12],['swing',1.8,-4.5,-.05]]],
 ['jiraskova','Jiráskova',49.54087,16.58285,'Sídliště u Jiráskovy','Skluzavka, houpačky a stůl na ping-pong.',[catalog('jiraskova',14175),'https://www.brouzdak.cz/aktivity/detske-hriste-ul-jiraskova-v-letovicich'], [[-12.5,-4.0],[8.6,-6.9],[9.9,3.8],[5.0,5.5],[1.5,6.9],[-1.8,6.5],[-3,3.3],[-11.8,6.3]], [['play',.7,-.9,1.65],['swing',5.9,-2.1,-.12],['pingpong',-5.7,1.4,-.14]]],
 ['bezrucova','Bezručova',49.54314,16.58047,'U domů na Bezručově','Drobná dřevěná sestava se skluzavkou a prolézáním.',[catalog('bezrucova',14174),'https://www.brouzdak.cz/aktivity/detske-hriste-ul-bezrucova-v-letovicich'], [[-4.7,-4.7],[5.9,-5.7],[8.4,8.2],[-4.8,8.4]], [['wood',3.1,.7,3.12]]],
 ['u-kralovce','U Královce',49.54361,16.56914,'Letovice · U Královce','Zelená skluzavka, dvě závěsné houpačky, lanová pyramida, vahadlová houpačka, pružinové houpadlo, pingpongový stůl a malá branka.',[catalog('-kralovce',14172),'https://www.google.com/maps/@?api=1&map_action=pano&pano=kGwbp5RIEUin62RxxkEouw&heading=70','https://www.google.com/maps/@?api=1&map_action=pano&pano=peCgFmtRKreYkZjUNRDfrQ&heading=160'], [[-6.1,-2.8],[4.3,-2.9],[4.8,3.2],[-6.2,3.6]], [['green-slide',-2.1,0,1.10],['swing',1.0,1.1,.15],['rope-red',9.19,-16.35,0],['pingpong',-.43,-6.45,.17],
  ['seesaw',-1.6,6.1,1.50],['rocker',2.2,7.0,.38],['mini-goal',5.9,-7.95,1.50]],
  [[[6.69,-19.85],[11.69,-19.85],[11.69,-12.85],[6.69,-12.85]],
   [[-2.8,-8.1],[1.54,-8.0],[1.68,-3.6],[-2.31,-3.5]]]],
 ['stredni','Střední',49.54833,16.58314,'U domu na Střední','Dětská plocha s herní sestavou vedle samostatného míčového hřiště.',[directory,municipal+'#page=12'], [[-7.2,-3.4],[3.6,-10.8],[7.1,-5.1],[9.3,-1.5],[.0,5.4],[-3.2,6.1]], [['play',4.5,-7.0,-1.07]]],
 ['na-vyhlidce','Na Vyhlídce',49.54836,16.57898,'Letovice · Na Vyhlídce','Dětská herní plocha u zeleně, s herní sestavou.',['https://www.venkazdyden.cz/katalog-hrist/jihomoravsky/blansko/letovice','https://www.letovice.net/file/722149#page=1'], [[-3.9,-4.9],[3.8,-4.3],[5.5,-.8],[4.0,4.9],[-1.4,6.7],[-4.4,4.0],[-4.8,.4]], [['play',-1.6,-1.65,1.2],['swing',2.35,.8,1.1]]],
 ['zamecky-park','Zámecký park',49.54173,16.57768,'Zámecký park pod Letovickým zámkem','Dřevěná sestava, houpací mostík a houpačky. Poloha vybavení pod stromy je orientační.',[catalog('-zameckem-parku-letovice',10490),'https://www.brouzdak.cz/aktivity/detske-hriste-zamecky-park-v-letovicich'], [[-4.3,-2.9],[2.5,-3.0],[4.7,-.2],[3.0,3.6],[-2.8,3.8],[-4.3,1.5]], [['wood',.0,.0,.62]]],
 ['zamecke-nadvori','Zámecké nádvoří',49.54335,16.57559,'Areál zámku · přístup podle provozu zámku','Starší katalog dokládá pískoviště a houpačku v kryté části nádvoří. Současný stav venkovního koutku není potvrzený; bod označuje návštěvnický areál, ne přesnou polohu.',[catalog('letovicke-zamecke-nadvori',10491),'https://www.zamekletovice.cz/kavarna-happy-dragon']],
 ['u-koupaliste','U koupaliště – vedle restaurace',49.55396,16.58013,'Vedle restaurace · mimo vnitřní areál koupaliště','Pískoviště, skluzavka a houpačky. Nejde o hřiště uvnitř koupaliště.',[catalog('-koupaliste',14053)], [[-4.8,1.4],[-2.1,-3.6],[3.2,-4.1],[6.5,-.8],[5,4.2],[-2.5,4.7]], [['play',.2,-.9,.18],['sand',2.65,1.85,.35]]],
 ['koupaliste','V areálu koupaliště',49.55367,16.58054,'Městské koupaliště · sezónní areál','Samostatné dětské hřiště uvnitř areálu podle provozovatele. Bod je orientační; vstup závisí na provozu koupaliště.',[pool,directory]],
 ['afk','V areálu AFK na Tyršově',49.542933,16.570960,'Areál fotbalového klubu · volný vstup neověřen','Klub dokládá dětské hřiště u zázemí stadionu. Nejde o hřiště ZŠ v Letokruhu.', ['https://www.mks-letovice.cz/sites/default/files/stranky/archiv-starsich-cisel-lz/lz-a4-cervenec-2022.pdf#page=12'], [[-9.7,-4.0],[-3.3,-11.2],[4.1,-4.6],[2.1,1.5],[-2.3,3.9]], [['play',-.9,.2,.24],['swing',-3.5,-4.0,-.72]]],
 ['lhota','Lhota',49.53666,16.56531,'Lhota u Letovic · orientační poloha','Menší dětské hřiště s houpačkami a lezeckým lanem podle fotokatalogu. Porost zakrývá přesný obrys.',[catalog('lhota-u-letovic',14171)]],
 ['meziricko','Meziříčko',49.567762,16.551562,'Meziříčko · vedle víceúčelového hřiště','Menší dětská plocha vedle samostatného míčového hřiště; na ortofotu je patrná skluzavka.',[directory,municipal+'#page=13'], [[-4.9,-2.0],[-1.7,-4.6],[2.2,-3.5],[3.4,-1.0],[-1.1,3.2],[-4.7,2.1]], [['play',-.7,-.8,2.68]]],
 ['kladoruby','Kladoruby',49.554081,16.608054,'Kladoruby · u obecního sportoviště','Samostatná malá dětská plocha vedle zázemí sportoviště. Pod stromy není celý obrys rozeznatelný.',[directory,municipal+'#page=13'], [[-2.8,-1.3],[.4,-4.1],[3.3,-1.0],[4.0,2.3],[.7,3.8],[-2.4,2.5]]],
 ['zabludov','Zábludov',49.54105202,16.54602789,'Vedle obecní budovy u severní odbočky','Travnaté hřiště s dřevěnou sestavou, kolotočem a vahadlem; podle Street View 08/2026.', ['https://www.google.com/maps?layer=c&cbll=49.541196,16.546236&cbp=12,180,0,0,0'], [[-4,-3],[3.5,-3],[3.0,6],[-4.5,6]], [['wood',-1.6,1.9,1.57],['merry',1,-1.6,0],['seesaw',.9,4.2,0]]],
 ['zbonek','Zboněk',49.52316,16.58488,'Zboněk · u Svitavy','Obnovené hřiště: skluzavka s lezením, houpačky, kolotoč a pružinová houpadla.', ['https://zbonekaklevetov.cz/zajimavosti/hriste/'], [[-5.2,-3.9],[4.5,-5.5],[7.9,2.0],[3.9,6.7],[-2.8,4.5]], [['play',1.2,-2.5,2.66],['swing',4.5,.9,.20],['merry',-.9,1.4,0],['rocker',2.5,3.2,0]]]
]
export const playgrounds=rows.map(([key,label,lat,lon,sub,text,sources,rings=[],pieces=[],extraPads=[]])=>{
 const [x,y]=geo([lon,lat])
 return {key,id:'hriste-'+key,label,x,y,sub,text,sources,ring:rings.map(([u,v])=>[x+u,y+v]),
  extraPads:extraPads.map(r=>r.map(([u,v])=>[x+u,y+v])),pieces:pieces.map(([type,u,v,angle])=>[type,x+u,y+v,angle])}
})
export const playgroundPlaces=playgrounds.map(({id,label,x,y,sub,text,sources})=>({
 id,name:'Dětské hřiště – '+label,x,y,z:13,up:0,ids:[],sub,text,alias:'hriste detske prolezacky deti '+label,sources,kind:'place'
}))
export function playgroundAt(x,y){
 return playgrounds.find(p=>Math.abs(p.x-x)<23&&Math.abs(p.y-y)<23&&
  (p.ring.length?[p.ring,...p.extraPads].some(r=>pointIn([x,y],r)):Math.hypot(p.x-x,p.y-y)<3.2))
}
export function drawPlaygroundSurfaces(a){
 const {s,P,point,visible,poly}=a
 if(s<.42)return
 const fill=mix(P.pave,P.snow,.79),edge=mix(P.edge,P.snow,.72)
 for(const p of playgrounds)if(p.key!=='zabludov'&&p.ring.length&&visible(...point(p.x,p.y),27*s))
  for(const r of [p.ring,...p.extraPads])poly(r.map(q=>point(...q)),p.key==='u-kralovce'?mix('#e1d8c6',P.snow,.53):fill,edge,Math.max(.4,s*.13))
}
export function drawPublicPlayEquipment(a){
 for(const p of playgrounds)if(p.pieces.length&&a.visible(...a.point(p.x,p.y),27*a.s))drawPlayEquipment(a,p.pieces,{kralovce:p.key==='u-kralovce'})
}
