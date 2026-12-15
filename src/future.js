// Future scenarios are deliberately separate from the observed city.
// All positions use the existing local metre grid. Study massing is not a survey.
import {bounds,pointIn,bytexGroundId} from './geo.js'
const study='https://www.mensikarchitekti.cz/projekty/nove-kulturni-centrum-letovice/'
const housing='https://www.kt-arch.eu/urbanismus/projekt/uzemni_studie_letovice'
const permit='https://www.letovice.net/file/723163'
const programme='https://www.oiletovice.cz/OI-WEB/index.html'
const cultureNews='https://www.top09.cz/regiony/jihomoravsky-kraj/napsali-o-nas/tiskove-zpravy/novotny-demolice-letovickeho-bytexu-jde-do-finale-32941.html'
const definitions=[
 ['kulturni-centrum','Nové kulturní centrum','Kulturní centrum',16,-179,8,7,'study','Soutěžní studie · 2021','Vítězná studie Menšík Architekti: převýšený sál, menší kulturní prostory, nádvoří, knihovna a galerie. Návrh etapově počítá také s nábřežním parkem, rozhlednou a bydlením. V březnu 2026 město zvažovalo nové soutěžní zadání; konečná podoba není schválena. Model je orientační hmotová interpretace, nikoli přesný půdorys. ELIM zůstává.',[['Originální studie a vizualizace',study],['Stav přípravy v březnu 2026',cultureNews]]],
 ['komenskeho-50','Komenského – 50 rodinných domů','50 rodinných domů',735,495,4.2,0,'approved','Územní rozhodnutí · 18. 5. 2023','Rozdělení pozemků 1949/1 a 1949/4 na 50 stavebních parcel ve třech blocích. Dvojdomy, samostatné domy a bungalovy, max. výška 6,5 m, vegetační ploché střechy. Poloha značky je orientační v širší lokalitě Komenského / V Potůčkách; hranice parcel a jednotlivé budovy zatím nezobrazujeme.',[['Územní rozhodnutí města',permit],['Urbanistická studie a ukázky',housing],['Veřejné osvětlení – zakázka','https://dzakazky.cz/archiv/69f46f33344ed-letovice-dopravni-infrastruktura-v-lokalite-komenskeho-verejne-osvetleni']]],
 ['lesopark','Lesopark Komenského','Lesopark',790,615,4,0,'study','Územní studie · vize','Studie navrhuje rekreační zeleň, hřiště, lanové centrum, minigolf, lezeckou stěnu, venkovní posilovnu a inline dráhu. Realizace všech prvků ani jejich přesná poloha nejsou potvrzeny. Značka označuje širší oblast studie.',[['Urbanistická studie KT architekti',housing]]],
 ['namesti-zapad','Masarykovo náměstí – západní část','Obnova náměstí',-132,-16,10,0,'intent','Záměr · 2026','Další obnova západní části náměstí. Jde o veřejně uváděný záměr; nemáme ověřený aktuální realizační výkres, proto ponecháváme stávající geometrii ulic a parkovišť.',[['Dřívější rekonstrukce a její vizualizace','https://ct24.ceskatelevize.cz/clanek/regiony/masarykovo-namesti-v-letovicich-prochazi-rekonstrukci-dostane-novou-dlazbu-zelen-i-vodni-prvek-6614'],['Veřejně uváděné priority 2026','https://www.govserv.org/CZ/Letovice/1525874420961963/Pro-Letovice']]],
 ['hala','Modernizace sportovní haly','Sportovní hala',-65.8,-508.8,7,5,'contract','Veřejná zakázka · 2026','Stavební úpravy, přístavba a nástavba stávající haly V Zahradách 831/1a. Zakázka obsahuje modernizaci objektu a venkovních úprav. Novou geometrii doplníme až podle ověřené dokumentace.',[['Profil veřejné zakázky','https://www.vhodne-uverejneni.cz/zakazka/stavebni-upravy-pristavba-a-nastavba-sportovni-haly-letovice']]],
 ['skola-rozsireni','Rozšíření ZŠ Komenského','Rozšíření ZŠ',526,296,6,6,'intent','Záměr · 2026','Záměr rozšíření základní školy. Přesná podoba budoucí nástavby zde zatím není modelována.',[['Veřejně uváděné priority 2026','https://www.govserv.org/CZ/Letovice/1525874420961963/Pro-Letovice']]],
 ['lavka-tylex','Lávka k Tylexu','Lávka k Tylexu',310,820,5,0,'intent','Volební program · 2026','Záměr pěšího propojení centra a lokality u Tylexu přes Svitavu pod zámeckým parkem. Značka je orientační; přesná trasa ani stavba nejsou potvrzeny.',[['Program Občanské iniciativy Letovice',programme]]]
]
export const futureProjects=definitions.map(([id,name,label,x,y,z,up,status,sub,text,links])=>({id,name,label,x,y,z,up,status,sub,text,links,kind:'future'}))
export const futureById=Object.fromEntries(futureProjects.map(p=>[p.id,p]))
// Simplified volumes within cleared former building footprints: southern hall,
// foyer and multipurpose room; separate northern cultural wing. No ELIM demolition.
const volumes=[
 [1900000001,-24.5,-157.8,-12,-147.1,5.1,'#e0d9ce'],
 [1900000002,-11,-157.6,15,-147,10.8,'#ede7dc'],
 [1900000003,16,-157.2,32,-147,5.1,'#e0d9ce'],
 [1900000004,13,-184.8,43,-170.2,6.6,'#dedbd6'],
 [1900000005,-15,-212,-1,-196.5,6.2,'#d7d4cb']
]
export const cultureIds=new Set(volumes.map(v=>v[0]))
export function withFuture(data){
 const cleared=data.zones.filter(z=>z.id===bytexGroundId)
 const extra=[]
 for(const [id,x,y,X,Y,H,color] of volumes){
  const ring=[[x,y],[X,y],[X,Y],[x,Y]]
  // Do not build over any ground that the current correction did not clear.
  if(!cleared.some(z=>ring.every(p=>pointIn(p,z.rings[0]))))continue
  extra.push({id,k:'civic',l:Math.max(1,Math.round(H/3.3)),rings:[ring],roof:[],b:bounds(ring),x:(x+X)/2,y:(y+Y)/2,future:[color,'#b5bbc0',Math.max(1,Math.round(H/3.3)),H,'civic']})
 }
 return {...data,buildings:[...data.buildings,...extra]}
}
export function futureHit(id){return cultureIds.has(id)?futureById['kulturni-centrum']:null}
