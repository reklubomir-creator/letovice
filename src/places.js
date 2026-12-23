import {tylexHeatingStack} from './strani-potucky-review.js'
import {reservoirFacility,reservoirOpening} from './prehrada-zazemi.js'
import {dopazCanopy} from './prazska-front.js'
import {trebetinChapel} from './trebetin-chapel.js'
import {elektro} from './photo-holiday-lights.js'
import {fireStation,florian} from './fire-station.js'
import {valea,castleCourtGate,farmSource} from './castle-court.js'
import {rybnikyNativity} from './rybniky-nativity.js'
import {mrazekWorks,mrazekStack} from './mrazek-works.js'
import {masarykStatue} from './masaryk-statue.js'
import {wishingBell} from './wishing-bell.js'
import {decemberEvents} from './square-december-events.js'
import {riverTerraceId,terracePlace,terraceContains} from './river-terrace.js'
import {square216} from './square-216.js'
import {crossPhoto,square1097,square1098} from './square-cross-houses.js'
import {square148} from './square-148.js'
import {square679} from './square-679.js'
import {ceramicChimney} from './ceramic-chimney.js'
import {elpPlaces} from './elp.js'
import {square150} from './square-150.js'
import {havelBust} from './havel-bust.js'
import {schoolBears} from './school-grounds.js'
import {playgroundPlaces,playgroundAt} from './playgrounds.js'
import {yardLocal,yardFence} from './yard.js'
import {correctedAddresses} from './address-corrections.js'
import {prepareOsmPlaces} from './osm-places.js'
import {tree,along,norm,pointIn,bytexGroundId,nadrazniParkingId} from './geo.js'
export const places=[
 ['rybarske-potreby-ceska','ZEKO – rybářské potřeby',-268.8,-82.3,15,2,[113989081],'Česká 197/3 · prodejna Rybářství Letovice','Obchod přímo za viaduktem. K silnici jsou natočené dvě výlohy a modrá cedule Rybářské potřeby. Rybářský domeček spolku je dál v ulici na č. 28.','zeko fishing rybarsky obchod rybarske potreby ceska tri',['https://www.rybarstvi-letovice.cz/inpage/kontakty/','https://www.google.com/maps/@?api=1&map_action=pano&pano=Zs-ADAGfLcunj3NR9oGUYw&heading=177']],
 ['ikebana-ceska','Ikebana – květiny a aranže',-341.6,-138.3,14,2,[113989661],'Česká 183/22','Květinářství poznáš podle zeleného lemování světlé fasády, dřevěných latěk a tabulky Květiny aranže.','ikebana kvety kvetinarstvi kvetiny aranze floristicky material ceska',['https://www.mks-letovice.cz/sites/default/files/stranky/aktualni-letovicky-zpravodaj/lz-rijen-2019.pdf#page=26','https://www.google.com/maps/@?api=1&map_action=pano&pano=9pDusP65odtMn-wsIUTOLw&heading=3']],
 ['rybarsky-domecek-ceska','Rybářský domeček',-366.7,-147.4,14,1,[412609138],'Česká 321/28 · Moravský rybářský svaz','Nízká světlá klubovna letovického rybářského spolku za laťkovým plotem. Nejde o obchod s rybářskými potřebami.','rybarsky domecek mrs spolek povolenky rybari ceska',['https://www.rybariletovice.cz/kontakt/','https://www.google.com/maps/@?api=1&map_action=pano&pano=uA8Iz0Pnu6kZ_XOEh82CEw&heading=354']],
 ['straka-barber-ceska','Honza Straka Barber & Shop',-259.7,-105.5,15,1.8,[113989391],'Česká 672/8','Holičství ve zděném přízemí. U prosklených dřevěných dveří je červeno-bílo-modrý barber sloupek.','straka holicstvi barber kadernictvi ceska',['https://www.strakabarber.cz/kontakt/','https://www.google.com/maps/@?api=1&map_action=pano&pano=Zs-ADAGfLcunj3NR9oGUYw&heading=24']],
 ['ferrokont-ceska','FERROKONT',-757,-572.6,8,2,[113989251],'Česká 632/62','Kovovýroba v západní části České ulice. Karta označuje provozovnu, nikoli volný vstup do areálu.','ferrokont kovovyroba ceska',['https://www.ferrokont.cz/kontakt/']],
 ['foler-ceska','Autoservis Martin Foler',-634.3,-535.1,9,2,[113988503],'Česká 880/19','Autoservis podle průvodce Boskovickem. Do mapy není přidáno nové veřejné parkování.','foler autoservis ceska',['https://www.kulturaboskovice.cz/sites/default/files/docs/2026-04/V%C3%ADtejte%20na%20Boskovicku%202026.pdf#page=23']],
 ['technicke-sluzby-ceska','Technické služby Letovice',-524.7,-406.6,9,2,[113989330],'Česká 1033/17','Sídlo technických služeb města. Sběrný dvůr v Třebětíně je samostatné místo.','technicke sluzby ceska mesto letovice',['https://www.letovice.net/file/722135#page=6']],

 ['mrazkova-keramicka','Mrázkova keramička',...mrazekWorks.position,5.4,9,[mrazekWorks.id,mrazekStack.id],'Nádražní 452/11 · kulturní památka','Bývalá keramická továrna s ornamentálním průčelím a samostatným třicetimetrovým komínem. Zdobená fasáda je obrácena do dvora. Karta neoznačuje areál za volně přístupný.','mrazkova keramika keramicka nadrazni tovarna komín',[mrazekWorks.source,mrazekStack.source]],
 ['komin-keramika','Tovární komín s čapím hnízdem',...ceramicChimney.position,15,ceramicChimney.height,[ceramicChimney.id],'Nádražní 167/6','Cihlový komín Keramiky Letovice, poloha dle KODA č. 4354. Výška je odhad; čápi jsou sezónní simulace podle místní informace.','komin keramika capi hnizdo nadrazni 6'],
 ['namesti','Masarykovo náměstí',...tree,8,7,[],'U radnice','Vánoční strom stojí na západní straně obnovené pěší plochy. Mezi stromem a cestou u řeky stojí otevřený betlém s dřevěnými postavami otočenými k radnici.','strom trhy betlém centrum'],
 ['betlem-rybniky','Pohyblivý betlém v Rybníkách',...rybnikyNativity.p,12,1.2,[rybnikyNativity.id],'Rybníky · u odbočky poblíž lávky přes Křetínku','Místní vánoční betlém s pohyblivými postavami. Bod odpovídá místnímu označení, podoba a mechanismus jsou v mapě stylizované. Otevírací doba není ověřená.','betlem jeslicky rybniky vanoce mechanicky betlem'],
 ['zvonicka-prani','Zvonička přání',...wishingBell.p,12,1.6,[wishingBell.id],'U lékárny Milosrdných bratří · Masarykovo náměstí','Dřevěná zvonička se čtvercovým půdorysem, nápisem Letovice, zvonkem pod obloukem a modrobílými světýlky. Poloha mezi betlémem a lékárnou podle upřesnění uživatele z 23. prosince 2026.','zvon zvonicka prani vanoce advent',[wishingBell.source]],
 ['valea-caffe','Valea Caffé',...valea.position,12.5,2.1,[valea.id],'Zámek 1178/1a · u zámeckého areálu','Kavárna ve východním křídle podzámčí. Vyšší vstup s erbem a schodištěm je ze Zámecké; severněji je širší nízký portál sálu. Na opačné straně jsou dvorní vstup a letní zahrádka. Vlastní zámek má samostatný vstup.','valea caffe kavarna kava zamecka zamek podzamci',[valea.source,valea.pano,valea.entrancePhoto,valea.terracePhoto]],
 ['hospodarsky-dvur-zamek','Hospodářský dvůr zámku',280,426,9.5,1.3,[69728054,69728058],'Zámek · východně od hlavní budovy','Nízká zámecká hospodářská křídla obklopují otevřený dvůr. Areál v minulosti zahrnoval mimo jiné stáje a pivovar. Karta neoznačuje soukromé plochy jako veřejně přístupné.','zamek dvur staje pivovar zamecka podzamci',[farmSource]],
 ['valea-parkovani','Štěrkové stání u Valea Caffé',315.4,394.8,14,0,[],'Zámecká · před kavárnou','Před východním průčelím je nevyznačené štěrkové stání. Parkoviště na protější straně ulice a soukromé parkování u sálu jsou samostatné plochy.','valea parkoviste sterkova stani zamecka',[valea.pano]],
 ['brana-zamecky-dvur','Brána do zámeckého areálu',...castleCourtGate.position,13,2.1,[castleCourtGate.id],'Od Zámecké · začátek příjezdu k zámku','Světle okrová historická brána s otevřeným segmentovým obloukem, vrstvenou římsou a zvlněným štítem. Stupňovitý štít patří sousední stodole. Brána navazuje na obě ohradní zdi, není to vstup do kavárny.','brana zamek vjezd zamecky dvur zamecka',[castleCourtGate.pano,castleCourtGate.heritage]],
 ['zamek','Zámek Letovice',73,386,7,8,[282549739,282983784,1193193124,1193193125],'Nad údolím Svitavy','Obytná křídla zámku obklopují nádvoří. U nižšího dvora hledej válcovou věž s cimbuřím. Otoč mapu kompasem a uvidíš ji z druhé strany.','hrad zamecky areal'],
 ['kostel','Farní kostel sv. Prokopa',261,-138,9,13,[283440785],'Nad Podkostelním náměstím','Gotický kostel s pozdějšími barokními úpravami, hranolovou věží, opěrnými pilíři a krytým schodištěm z města.','svaty prokop fara'],
 ['vlak','Vlakové nádraží',-231,-1043,6,6,[273611448],'Nádražní 256/9','Stanici Letovice najdeš severně od centra. Koleje vedou údolím Svitavy směrem k Brnu a České Třebové. Jízdy na mapě jsou animované.','zeleznicni stanice vlaky nadrazi'],
 ['prehrada','Letovická přehrada',-1366,-920,2.1,0,[],'Vodní nádrž Letovice','Nádrž na Křetínce se rozkládá západně od města. Oddal si mapu a sleduj její členité břehy směrem ke Křetínu.','kretinka prehrada hraz voda'],
 ['prehrada-zazemi','Sociální zázemí přehrady',...reservoirFacility.p,12,1.8,[reservoirFacility.id],'Vranová · parkoviště u pláže','Nové sociální zázemí na břehu Křetínky ve Vranové bylo slavnostně otevřeno 28. srpna 2026. Nabízí toalety, sprchy, bezbariérový přístup a prostor pro občerstvení. Kolem stavby je pochozí štěrk s dřevěnými lavičkami z kmenů; parkování je mimo pěší plochu. Projekt vznikl díky spolupráci obcí Mikroregionu Letovicko. Aktuální otevírací doba není ověřená.','prehrada kretinka vranova zazemi wc toalety sprchy obcerstveni',[reservoirFacility.source,reservoirOpening,reservoirFacility.northPhoto,reservoirFacility.westPhoto]],
 ['hasici','Hasičská zbrojnice SDH Letovice',136.5,119.55,9,4,[113989789],'Nové Město 243/11','Čtyři červená vrata, krytý vstup a věž na sušení hadic. Na trávníku před zbrojnicí stojí socha sv. Floriána.','hasici hasicska zbrojnice sdh',fireStation.photos],
 ['svaty-florian','Socha sv. Floriána',...florian.position,16,1.9,[florian.id],'Před hasičskou zbrojnicí · Nové Město','Kamenná socha patrona hasičů z druhé poloviny 19. století. Podle městské kroniky byla roku 2005 restaurována. Podstavec, plášť, přilba a žerď jsou v mapě stylizované podle fotografií.','florian hasici patron socha zbrojnice',[florian.history,florian.figure,fireStation.photos[0]]],
 ['ceska-sporitelna-letovice','Česká spořitelna',3.65,25.15,14,2,[113990012],'Masarykovo náměstí 212/17','Pobočka České spořitelny se světle modrou cedulí má vlastní prosklený vstup vedle služebny Policie ČR.','ceska sporitelna banka pobocka',['https://smlouvy.gov.cz/smlouva/soubor/38598548/sml_o_najmu_KRPB-79895-3_%C4%8CJ-2024_Letovice_banka_Ceska_sporitelna.pdf','https://www.csas.cz/cs/pobocky-a-bankomaty/']],
 ['policie-cr','Policie ČR – obvodní oddělení',-6.15,24.25,12,5,[113990012],'Masarykovo náměstí 212/17','Služebna Policie ČR. Vozidla v mapě jsou pouze ilustrativní simulace.','policie statni policie pcr sluzebna'],
 ['mestska-policie','Městská policie Letovice',-122.6,31,12,5,[113989799],'Tyršova 205/1','Služebna městské policie. Vozidlo a strážníci jsou pouze ilustrativní simulace.','mestská policie straznici sluzebna'],
 ['radnice','Radnice',-25,24,11,7,[113989407],'Masarykovo náměstí 210/19','Městský úřad stojí na jižní straně náměstí. Nad portálem je státní znak a ve štítu znak města. Vstup je i ve skutečnosti mimo osu štítu s nápisem Radnice, nejde o chybu mapy. Trojice stylizovaných postav připomíná vedení města: Petra Novotného, Petra Striu a Drahoslavu Královcovou. Jde o výtvarnou scénku, nikoli jejich skutečnou polohu.','mestsky urad'],
 ['klaster','Klášter Milosrdných bratří',369,207,6.6,9,[113989518],'Kostel sv. Václava','Klášterní křídla s vnitřním dvorem navazují na kostel sv. Václava. Jeho barokní věž zakončuje zelená cibulová báň. V areálu sídlí nemocnice.','milosrdni bratri klaster'],
 ['vaclav','Klášterní kostel sv. Václava',344.65,196.6,9,13,[282549737],'Klášter Milosrdných bratří','Barokní kostel v severním křídle kláštera. Západní průčelí zdobí pilastry a volutový štít, věž má zelenou cibulovou báň.','kostel svateho vaclava barokni'],
 ['nemocnice','Nemocnice Letovice',394,215,7,5,[113988467],'Areál kláštera','Nemocnice Milosrdných bratří sousedí s kostelem sv. Václava a stojí na svahu nad městem.','lecebna'],
 ['autobus','Autobusové nádraží',-202,-1152,6,2,[432451779],'Nádražní 1146/38 · u železniční stanice','Samostatná odbavovací budova autobusového terminálu stojí severně od vlakového nádraží. Vstup je od autobusových nástupišť.','autobusy terminal bus dopaz čekárna',['https://dopaz.cz/autobusova-linkova-doprava/']],
 ['park','Zámecký park',122,503,3.8,1,[],'Pod zámkem','Cesty se mezi stromy klikatí po svahu pod zámeckým areálem. Přiblížením uvidíš pěšiny i menší zákoutí.','zahrada'],
 ['most-halasova','Most přes Křetínku na Halasově',-315.81,452.75,13,0,[360005753],'Halasova · západně od železničního přejezdu','Silniční most se světlým okrajem a modrým ocelovým zábradlím. Vedle silnice vede přes Křetínku samostatná lávka.','halasova most kretinka podlesi silnicni most',['https://www.letovice.net/file/723847#page=110','https://www.google.com/maps/@?api=1&map_action=pano&pano=hXgwEGuwhOgL7w1ykHNzmg&heading=354']],
 ['lavka-halasova','Lávka přes Křetínku u Halasovy',-318.31,436.98,15,0,[299638906],'Severně od silničního mostu · Halasova','Samostatná úzká lávka spojuje pěší cesty podél Křetínky mimo vozovku.','halasova lavka kretinka podlesi pesi most'],
 ['most-namesti','Silniční most přes Svitavu',-68.9,-27.3,12,0,[69728057],'Masarykovo náměstí · silnice II/365','Silniční most spojuje obě části náměstí. Po rekonstrukci z roku 1996 má chodník po obou stranách vozovky. Tmavé zábradlí doplňují světlé pilířky.','most namesti svitava silnice 365 chodnik',['https://www.letovice.net/file/723849#page=5','https://g.denik.cz/67/f0/letovice_nabrezi_svitava_schody__2_.jpg']],
 ['lavka-svitava','Lávka přes Svitavu',-72.8,3.8,12,0,[636800032],'Mezi nábřežím a lékárnou','Úzká lávka pro pěší a cyklisty spojuje jižní okraj náměstí s protějším břehem u lékárny. Má plochou mostovku a průhledné zábradlí s jemnými svislými příčkami.','lavka svitava pesi cyklisti most lekarna',['https://d48-a.sdn.cz/d_48/c_img_qA_A/nCTUX1iX5DwDWzBUzNGalRz3/1936.jpeg']],
 ['dotknout-se-vody','Dotknout se vody · nábřeží Svitavy',...terracePlace,15,0,[riverTerraceId],'Masarykovo náměstí · realizace 2011','Projekt architektky Jany Kaštánkové a týmu otevřel náměstí k řece. Široké žulové stupně fungují jako místa k posezení; užší schodiště vede až k hladině. Záměr byl umožnit lidem pobýt přímo u vody a zároveň zachovat protipovodňovou ochranu centra.','dotknout se vody reky svitava nabrezi schody zula architektura kastankova',['https://ceskacenazaarchitekturu.cz/app/uploads/2016/06/16-02-B-webVM8XkTHt1466679448.pdf#page=88','https://janakastankova.cz/','https://www.edpp.cz/let_odtokove-pomery/']],
 ['soutok','Soutok Svitavy a Křetínky',305.7,1261,6,0,[],'Jižně od centra','Křetínka přitéká od přehrady. Za železniční zastávkou se její voda spojuje se Svitavou.','reka řeky svitava kretinka'],
 ['skola','Základní škola Letovice',526,296,4.6,6,[55935891],'Komenského 902/5','Dlouhá budova se školními křídly stojí nad klášterem. Západně jsou školní sportoviště. U hlavního vstupu z Komenského stojí ocelové sousoší Medvědi.','zs komenskeho'],
 ['pruchodni-panelak','Průchodní 1001/2',726.6,200.3,14,7,[55936014],'Průchodní 1001/2','Severní bytový dům s terakotovými balkony, zvýšeným vstupem a fotovoltaikou na střeše. Před domem je dlážděné sídlištní parkování.','pruchodni 1001 panelak parkovani druzstevni'],
 ['stredni','Masarykova střední škola',-183,128,7,6,[113989492],'Tyršova 500/6','Školní areál leží západně od Svitavy mezi Tyršovou ulicí a železnicí. Vedle domova mládeže je školní zahrada využívaná i ke sportu.','stredni skola mss stredni skola stavebni'],
 ['medvedi-zs','Medvědi – Petr Schenk',...schoolBears.position,15,1,[schoolBears.id],'Před ZŠ · Komenského 902/5','Ocelové sousoší Petra Schenka z roku 1980. Stojí v zeleni před jižním průčelím školy. Je vysoké 2,1 m, široké 3,25 m a hluboké 0,76 m. Prostorový model je stylizovaný.','medvedi socha sousosi plastika zakladni skola albina krejciho',[schoolBears.source]],
 ['sport-zs','Sportovní areál ZŠ – Komenského',374,309,7,0,[],'Západně od ZŠ · Komenského','Víceúčelové hřiště s běžeckou drahou a vedle něj menší fotbalové hřiště. Pro návštěvu ověř podmínky na webu školy.','zs komenskeho skola hriste beh draha fotbal',['https://www.zsletovice.cz/sportovni-areal']],
 ['zs-tyrsova','Základní škola – Tyršova 25',-193.9,412.4,8,5,[],'Tyršova 1069/25 · Letokruh','Odloučené pracoviště ZŠ v budově střediska volného času. Sousední fotbalový areál není označen jako hřiště školy.','zs skola letokruh tyrsova komenskeho',['https://www.zsletovice.cz/informace-o-skole']],
 ['masaryk-socha','Socha Tomáše Garrigua Masaryka',...masarykStatue.position,16,1.4,[masarykStatue.id],'Předzahrádka Masarykovy SŠ · Tyršova 500/6','Sochu prvního československého prezidenta vytvořil letovický sochař Jan Komárek. Poprvé ji odhalili na náměstí roku 1928. V červnu 2024 ji znovu odhalili v zahradě Masarykovy střední školy.','tgm tomas garrigue masaryk pomnik socha tyrsova',[masarykStatue.source,masarykStatue.history]],
 ['stredni-zahrada','Školní zahrada Masarykovy střední školy',-222,170,10,0,[],'U domova mládeže · Tyršova','Školní zahrada u domova mládeže slouží i ke sportovním aktivitám. Poloha plochy je orientační; nejde o mapový bod veřejného hřiště.','mss tyrsova sport skola zahrada domov mladeze',['https://www.stredni-skola.cz/cs/ubytovani']],
 ['zus','Základní umělecká škola',-149,-9,8,6,[113988539],'Masarykovo náměstí 203/29','Krémové průčelí k náměstí má oblouková přízemní okna a tři ozdobné štíty.','zus'],
 ['knihovna','Městská knihovna',-157,61,7.8,4,[113989454],'Tyršova 336/2','Ve stejné budově sídlí také mateřská škola Tyršova a turistické informační centrum.','infocentrum mks'],
 ['busta-vaclava-havla','Busta Václava Havla',...havelBust.position,17,1.1,[havelBust.id],'Tyršova 336/2 · park mezi knihovnou a ZUŠ','Bronzovou bustu vytvořil akademický sochař Kryštof Hošek. Podnět vzešel od spolku PaLetA, park navrhla Hana Matějková. Bustu odhalili 8. října 2016 k nedožitým 80. narozeninám Václava Havla a k 80. výročí povýšení Letovic na město. V kamenných deskách v parku jsou Havlovy citáty a červené srdce na bustě v noci svítí.','havel vaclav pomnik pamatnik',[
  'https://www.pametnimista.usd.cas.cz/letovice-busta-vaclava-havla/',
  'https://www.literarnimuzea.cz/busta-vaclava-havla-v-letovicich/'
 ]],
 ['letokruh','SVČ Letokruh',-193.9,412.4,8,5,[113989461],'Tyršova','Středisko volného času u severní branky fotbalového hřiště.','svc letokruh tyrsova'],
 ['skola-tyrsova','Masarykova střední škola – Tyršova',-186.8,379.7,7,5,[113988941],'Tyršova 23 · U Letokruhu','Odloučené dílny Masarykovy střední školy pro keramické a elektrikářské obory.','masarykova stredni skola tyrsova'],
 ['sport','Fotbalové hřiště',-210,494,4,0,[],'U Tyršovy ulice','Krytá tribuna stojí u železniční trati. Severní branka je na straně SVČ Letokruh.','fotbal stadion sportoviste'],
 ['bazen','Koupaliště',475,-797,5,0,[],'U Koupaliště','Venkovní bazén 50 × 20 m se světlým otevřeným spirálovým tobogánem na modrých podpěrách, žlutou skluzavkou a červeným vodním hřibem. V areálu je občerstvení a dětské hřiště.','plovarna bazen'],
 ['bytex','Bývalý Bytex – plánovaný kulturní dům',16,-179,8,0,[],'Českobratrská · záměr města','V roce 2026 byly zbourány dva rozsáhlé objekty bývalého Bytexu a bývalý Dům dětí a mládeže. Na části uvolněné plochy město plánuje nový kulturní dům; zvažuje také byty, obchody a stezku podél Svitavy. Podoba a termín stavby zatím nejsou definitivní. ELIM a část zástavby zůstávají.','fabrika bytex kulturni centrum demolice ddm'],
 ['elim','ELIM – Fabrika',-25,-210.6,10,5,[113989948],'Českobratrská 1160/3c','V zachované části bývalého Bytexu působí nezisková organizace ELIM Letovice a volnočasové aktivity pro děti a mládež.','elim fabrika klub'],
 ['prazska-truck','Odstavné parkoviště kamionů a autobusů',-111,-1552,9,0,[],'Pražská','Kamiony a autobusy stojí převážně po obvodu zpevněné plochy, s volným středem pro manévrování.','kamiony autobusy parking'],
 ['shell-prazska','Shell – Pražská 84b',-115.6,-1798.2,15,4,[260571535],'Pražská 1050/84b','Čerpací stanice Shell s otevřeným žlutočerveným přístřeškem, prodejnou a mycím boxem.','shell benzinka cerpaci stanice palivo'],
 ['prazska-wash','Bezkontaktní myčka',58,-1393,15,3,[],'Pražská · naproti 558/85','Dvouboxová bezkontaktní myčka s červenými sloupy a světlým přístřeškem. Poloha a rozměry jsou orientační podle dodané fotografie.','mycka automycka bezkontaktni wash'],
 ['prazska-fuel','DOPAZ – samoobslužná čerpací stanice',...dopazCanopy.center,12,4,[],'Pražská 1119/82a','Samoobslužná stanice s otevřeným přístřeškem. Odstavná plocha kamionů je od tankování oddělená.','dopaz cerpacka benzinka palivo',['https://dopaz.cz/cerpaci-stanice/']],
 ['parking-nadrazni','Parkoviště u Nádražní 8',-158.5,-226,12,0,[],'Nádražní · vedle č. 204/8','Malé štěrkové parkoviště bez vyznačených stání u Nádražní. Oplocené, s volným vjezdem. Do budovy č. 8 se nevstupuje přímo z ulice. Nejde o údaj o volných místech.','parkoviste nadrazni'],
 ['tenis','Tenisové kurty',712,-747,4.4,0,[],'U Koupaliště','Vedle areálu koupaliště se táhne řada tenisových dvorců.','tenis sportoviste'],
 ['zastavka','Letovice zastávka',173,1217,5.7,0,[],'Železniční zastávka','Menší ze dvou železničních zastavení v Letovicích leží poblíž soutoku Svitavy a Křetínky.','vlak'],
 ['muzeum','Muzeum města Letovice',495,971,4.6,4,[113988606],'Areál Tylex','Muzeum sídlí v areálu bývalé textilní výroby. Ke vchodu se dostaneš ze Zámecké ulice.','tylex muzeum mesta'],
 ['komin','Komín Tylexu',326.51,949.43,5.5,35,[11540140264],'Areál Tylex · 82 m','82 metrů vysoký komín z betonových tvárnic. Červeno-bílé pásy u vrcholu potvrzuje panorama ze září 2026. Karta neoznačuje výrobní areál jako volně přístupný.','tylex telex tovarna komin',[tylexHeatingStack.source]],
 ['zmrzlina','Zmrzlina Letovice',-171,-24,15,3,[113990252],'Masarykovo náměstí 201/33','Na průčelí hledej žlutobílý štít a barevně osvětlené tabule. Okénko je sezónní. U okénka skáče maskot Krajánek, i za šera až do 18:00.','zmrzlinove okenko krajanek maskot krajka'],
 ['pivoteka','SALENAtéka Letovice',111,-837,16,3,[113990097],'Pražská 419/58','Pivotéka a vinotéka na Pražské. V mapě ji poznáš podle výlohy s lahvemi.','pivoteka vinoteka pivo'],
 ['kebab-150','Dům Masarykovo náměstí 150/12',69,-28.9,17,1.3,[square150.id],'Masarykovo náměstí 150/12 · nároží Českobratrské','Přízemní nárožní dům s lososovou výlohou Kebab House a krémovou částí průčelí pod společnou střechou. Model podle snímků ze srpna 2026.','kebab house namesti ceskobratrska rohovy dum',[square150.source,square150.corner]],
 ['namesti-optika','Oční optika Doctor Optic',-79.48,-47.47,14,3,[113988735],'Masarykovo náměstí 158/30','Vpravo od průjezdu při pohledu z náměstí, výloha s modrým štítem.','optika brýle bryle optik',['https://doctoroptic.cz/ocni-optika/optik-letovice-masarykovo-nam-30/']],
 ['namesti-potraviny','Potraviny 158/30',-89.7,-49.1,14,3,[113988735],'Masarykovo náměstí 158/30','Výloha vlevo od průjezdu, se světelným nápisem nad vstupem.','potraviny obchod',['https://www.firmy.cz/detail/13985553-potraviny-158-30-letovice.html']],
 ['namesti-zelenina','Ovoce a zelenina',-110.2,-52.6,14,3,[113990046],'Masarykovo náměstí 160/34','Zelený nápis a zelená stříška vedle obloukových vrat.','ovoce zelenina kovarova'],
 ['namesti-hracky','Hračky a papírnictví',-134.1,-54.5,14,3,[113989542],'Masarykovo náměstí 162/38','Výloha pod světlou markýzou s barevným lemem.','hracky papír papir papírnictví'],
 ['namesti-wc','Veřejné WC u Svitavy',-74.66,-70.41,15,2,[113988735],'Masarykovo náměstí 158/30','Zelená cedule WC nad samostatným vstupem směrem k řece. Provozní dobu nemáme ověřenou.','wc verejne toalety zachody řeka',['https://euroklic.odjezdy.online/lokace/3373-verejne-wc']],
 ['pivnice-u-reky','Pivnice U Řeky',-73.66,-75.2,15,2,[113989092],'Masarykovo náměstí 158/30','Od veřejného WC pokračuj podél domu. Dveře jsou na čelní stěně vystupujícího křídla, přímo proti lávce pod tmavou vývěskou.','hospoda pivnice reka u svitavy',['https://d48-a.sdn.cz/d_48/c_img_m3_A/nPt0vAiT3tBh4bTZsBvQ5QC/a14f.jpeg']],
 ['zelezarstvi-bednar','Železářství u Bednářů',-162.12,-56.35,15,3,[113988456],'Masarykovo náměstí 164/42','Zelené průčelí mezi Delikas a Karlov Gym. Ke střednímu vchodu se jde po nízkých schodech.','zelezo zelezarstvi bednar',['https://www.pilulka.cz/letovice-masarykovo-nam']],
 ['kvetiny-u-mostu','Květiny u mostu',-207.5,-41.8,14,2,[217203657],'Masarykovo náměstí 704/39','Nízké květinářství těsně u železničního viaduktu. Na chodníku u opěry je lavička.','květiny kvetiny květinářství lavička',['https://www.kvetinovka.eu/kvetiny-u-mostu']],
 ['zlata-nedele','Zlatá letovická neděle',...decemberEvents[0].focus,14,2,[decemberEvents[0].id],'Masarykovo náměstí · 20. 12. 2026, 12:00–15:00','Adventní zabijačka, setkání u svařáku a vánoční fotokoutek. Rozmístění v mapě je výtvarná stylizace.','advent adventní zabijačka svařák fotokoutek',['https://www.boskovicko.info/kalendar-akci/obec/4659-letovice/75678-zlata-letovicka-nedele-letovice.html']],
 ['stedrodenni-polevka','Polévka pro chudé a bohaté',...decemberEvents[1].focus,14,2,[decemberEvents[1].id],'Masarykovo náměstí · 24. 12. 2026 od 12:00','Dobročinný výdej polévky, živá kapela, koledy, Betlémské světlo a jmelí. Vezměte si vlastní lžičku. Čas 12:00–14:00 na mapě je doba stylizované scény; vzhled a dav vycházejí z fotografií roku 2025, nikoli předpovědi návštěvnosti.','štědrý den polevka chude bohate Betlémské světlo',['https://mksletovice.cz/polevka-pro-chude-a-bohate','https://mksletovice.cz/image/4708568/800/600']],
 ['ak-elektro','AK Elektro',...elektro.position,14,2,[elektro.id,elektro.extension],'Českobratrská 1067/3 · poblíž Alberta','Oranžová prodejna s modrými výlohami, výdejním boxem a bílým světelným závěsem. Na třech lampách v ulici jsou v mapě modrobílé komety podle večerní fotografie.','ak elektro planeo zasilkovna z-box ceskobratrska albert',[elektro.source]],
 ['cafe-kk','Kavárna K+K',30,29,13,3,[113989072],'Masarykovo náměstí 514/13','Okrové nároží s modrým svítícím nápisem. V proskleném přízemí jsou teple nasvícené výlohy a vánoční hvězdy.','kavarna kavarna kk kavarna k+k masarykovo namesti',['https://kavarnakk.eatbu.com/?lang=cs','https://vdp.cuzk.gov.cz/vdp/ruian/adresnimista/2028034']],
 ['namesti-213','Dům Masarykovo náměstí 213/15',19,31.9,13,3,[113988569],'Masarykovo náměstí 213/15','Úzký třípodlažní dům s pásovými okny a řadou výloh směrem do náměstí.','obuv namesti vyloha'],
 ['namesti-209','Dům Masarykovo náměstí 209/21',-46.2,22,13,3,[113989852],'Masarykovo náměstí 209/21','Dům v okru mezi radnicí a lékárnou, jednoduchá okna a vstupy do náměstí.','dum u radnice',['https://vdp.cuzk.gov.cz/vdp/ruian/adresnimista/2024985']],
 ['namesti-1065','Veselá Vinotéka',57.85,31.85,14,4,[113989184],'Masarykovo náměstí 1065/11','Růžová rohová budova má prosklené podloubí, kruhové okno a vstup do vinotéky.','vino vinoteka podloubi bankomat',['https://www.veselavinoteka.cz/vinoteka-letovice/','https://vdp.cuzk.gov.cz/vdp/ruian/adresnimista/2035472']],
 ['namesti-216','Dům Masarykovo náměstí 216/7',97.8,5,14,4,[square216.id],'Masarykovo náměstí 216/7','Nárožní dům s ornamentální omítkou, obloukovými výlohami a zaoblenými balkony podle uličních snímků.','dum namesti balkony obuv',[square216.source,square216.corner]],
 ['namesti-1097','Dům Masarykovo náměstí 1097/3',129.7,.8,15,3,[square1097.id],'Masarykovo náměstí 1097/3 · u přechodu','Světlé průčelí s oblým štítem, vikýři a výlohami podle uličního snímku.','papirnictvi kreativni dum namesti',[crossPhoto,square1097.registry]],
 ['namesti-1098','Dům Masarykovo náměstí 1098/3a',120.5,1.6,15,3,[square1098.id],'Masarykovo náměstí 1098/3a · u boční ulice','Světlé průčelí se dvěma vikýři, výlohami a bočním vstupem podle uličního snímku.','kvetinka tiskarna dum namesti',[crossPhoto,square1098.registry]],
 ['namesti-148','Dům Masarykovo náměstí 148/6',120.7,-34.6,16,2.1,[square148.id],'Masarykovo náměstí 148/6 · nároží u přechodu','Průčelí s cihlovým obkladem, výlohami a nápisem Lotex podle uličního snímku ze srpna 2026.','lotex dum namesti',[square148.source,square148.cadastre]],
 ['namesti-679','Dům Masarykovo náměstí 679/8',99.2,-34.8,16,2.1,[square679.id],'Masarykovo náměstí 679/8 · vedle pekárny','Dvoupodlažní dům se světlým průčelím a šesti bílými okny do náměstí. Úprava podle uličního snímku ze srpna 2026.','dum namesti',[square679.source,square679.cadastre]],
 ['pekarna','Moravec – pekárny',88,-27,15,3,[113988674],'Masarykovo náměstí 149/10','Prodejna pečiva na náměstí. Za výlohou se zlatým nápisem najdeš stylizované bochníky.','pekarna pecivo'],
 ['delikas','Delikas',-144,-56,15,3,[113990326],'Masarykovo náměstí 163/40','Cukrárna a snack bar na náměstí. Podívej se na výlohu se zákusky.','cukrarna snack bar'],
 ['ms-tyrsova','Mateřská škola – Tyršova',-165.2,70.2,10,7,[113989454],'Tyršova 336/2','Pracoviště Mateřské školy Letovice ve společné budově s městskou knihovnou a infocentrem.','ms skolka materska skola tyrsova'],
 ['ms-komenskeho','Mateřská škola – Komenského',664.5,227.3,9,7,[55935890],'Komenského 671/11','Pracoviště Mateřské školy Letovice.','ms skolka materska skola komenskeho'],
 ['ms-capkova','Mateřská škola – Čapkova',-23.2,115.8,9,4,[113989971],'Čapkova 802/10','Pracoviště Mateřské školy Letovice.','ms skolka materska skola capkova'],
 ['kaple-trebetin','Kaple sv. Jana Nepomuckého',...trebetinChapel.p,15,4,[trebetinChapel.id],'Třebětínské náměstí','Drobná kaple se světlým průčelím a otevřenou zvonicí. Vedle stojí samostatný kříž na kamenném podstavci.','kaple zvonice jan nepomucky trebetin',[trebetinChapel.source]],
 ['ms-trebetinska','Mateřská škola – Třebětínská',916.4,-1377.8,9,7,[394959882],'Třebětínská 28/19','Pracoviště Mateřské školy Letovice v Třebětíně.','ms skolka materska skola trebetin'],
 ['albert','Albert supermarket',86.7,-85.4,8,5,[113988594],'Českobratrská 1028/2a','Prodejna na této adrese byla podle investora otevřena 1. listopadu 2025. Průčelí, schody a zábradlí jsou stylizované podle uličních fotografií.','potraviny supermarket obchod'],
 ['penny','PENNY Market',34.6,-475.4,7,5,[570907968],'Pražská 1120/25','Supermarket s červeným značením a krytým prostorem pro nákupní vozíky.','potraviny supermarket obchod kik'],
 ['coop-albina','COOP Jednota – Albína Krejčího',513.7,231.3,9,7,[273805369],'Albína Krejčího 840/2','Prodejna potravin.','coop jednota potraviny obchod'],
 ['coop-prazska','COOP Jednota – Pražská',126,-746.9,10,4,[113989527],'Pražská 807/48','Prodejna s oranžovou fasádou a krytým vstupem.','coop jednota potraviny obchod'],
 ['letiste','Letiště Letovice (LKLETO)',1758.3,1.48,2.1,0,[],'Sportovní letiště · Písečná','Veřejná plocha pro sportovní létání. Travnatá dráha 16/34, podle VFR příručky. Model je orientační, nikoli navigační.','letiste lkleto letecky klub letadla draha aeroklub'],
 ['hrbitov','Hřbitov Letovice',218,-310,4.2,0,[],'Pod Kostelem · nad Pražskou','Parkoviště leží u jihovýchodního vstupu. Členění areálu, hlavní cesty a pásy náhrobků odpovídají ortofotu. Jednotlivé značky náhrobků jsou pouze ilustrační, nejde o evidenci hrobových míst.','hrbitov letovice pohrebiste pod kostelem'],
 ['sberny-dvur','Sběrný dvůr Letovice',210,-2450,4.6,0,[394959629],'Třebětín 276 · Červený vrch','Technické služby Malá Haná. Příjezdy, vykládka a lidé jsou simulace. Poloha vybavení je přibližná podle ortofota ČÚZK.','tsmh odpad sberny dvur cerveny vrch kontejnery sako'],
 ['reuse','RE-USE centrum Letovice',246,-2476,9,2,[],'Sběrný dvůr · Třebětín 276','Prostor pro předávání funkčních věcí k dalšímu využití. Poloha uvnitř areálu je orientační. Leták centra neuvádí polední přestávku, aktuální provoz dvora ji má.','reuse re-use centrum darovani knihy trebetin'],
 ['vez','Vodárenská věž',116,-349,9,9,[640382215],'Březovský vodovod','Úzkou cihlovou věž s kuželovou střechou najdeš severně od náměstí.','vodarenska vez vodovod']
].map(([id,name,x,y,z,up,ids,sub,text,alias,sources])=>({id,name,x,y,z,up,ids,sub,text,alias,sources,kind:'place'})).concat(playgroundPlaces,elpPlaces)
export const byId=Object.fromEntries(places.map(p=>[p.id,p]))
export function makeSearch(data,index,osmSource=[],register=[]){
 const catalog=prepareOsmPlaces(data,osmSource,places,register),allPlaces=catalog.all
 let streets=new Map(),addrs=[]
 for(let l of data.lines){
  if(!l.name||!['trunk','primary','secondary','tertiary','residential','service','unclassified','living_street','pedestrian','footway'].includes(l.k))continue
  if(!streets.has(norm(l.name))||streets.get(norm(l.name)).len<l.len){
   let [x,y]=along(l,l.len/2)
   streets.set(norm(l.name),{kind:'street',x,y,len:l.len,z:4.7,up:0,name:l.name,sub:'Ulice'})
  }
 }
 for(const [st,no,part,u,v] of correctedAddresses(index.addresses)){
  let x=u/10,y=v/10
  if(st&&!streets.has(norm(st)))streets.set(norm(st),{kind:'street',x,y,z:5,name:st,sub:'Ulice',len:0})
  addrs.push({kind:'address',x,y,name:(st||part)+' '+no,number:no.replace(/^ev[.]/,''),alias:part+' Letovice',z:12,up:4,sub:part==='Letovice'?part:'Letovice · '+part})
 }
 const areas=index.villages.map(([name,x,y])=>({name,x:x/10,y:y/10,z:2.9,kind:'area',sub:'Část města'}))
 for(const [name,x,y]of index.outside||[])areas.push({name,x:x/10,y:y/10,z:2.9,kind:'area',sub:'Okolí Letovic'})
 const entries=[...allPlaces,...streets.values(),...areas,...addrs].map(p=>({...p,key:norm(p.name),terms:norm([p.name,p.alias||'',p.sub].join(' '))}))
 function search(term){
  let str=norm(term).replace(/\s*\/\s*/g,'/').replace(/\b(nam|namesti)\b/g,'namesti')
  if(!str)return places.slice(0,7)
  if(['box','boxy','vydejni box','vydejni boxy','zasilkove boxy','balikove boxy'].includes(str))return allPlaces.filter(p=>p.registry?.category==='Výdejní box').sort((a,b)=>a.name.localeCompare(b.name,'cs'))
  const tokens=str.replace(/\b9 (?=kvet)/g,'').replace(/\bc (p|o|ev)\b/g,'$1').split(' ').filter(x=>!['cp','co','cislo','popisne','p','o'].includes(x)||str.length===1)
  if(!tokens.length)return []
  const numbers=tokens.filter(x=>/^\d/.test(x)),words=tokens.filter(x=>!numbers.includes(x))
  const primary=new Map([['zamek','zamek'],['nadrazi','vlak'],['skola','skola'],['kostel','kostel'],['namesti','namesti'],['masarykovo namesti','namesti'],['prehrada','prehrada']]).get(str)
  const found=[]
  for(let p of entries){
   if(numbers.length&&!numbers.every(n=>p.number&&(p.number.startsWith(n)||p.number.split('/').some(v=>v.startsWith(n)))||p.kind==='place'&&p.key.split(' ').includes(n)))continue
   if(!words.every(w=>p.terms.includes(w)))continue
   const score=(primary&&p.id===primary?1200:0)+(p.key===str?1000:0)+(p.key.startsWith(str)?140:0)+(p.kind==='place'?65:p.kind==='street'?55:p.kind==='area'?45:0)+(p.key.includes(words.join(' '))?35:0)+(numbers.length&&p.number&&numbers.every(n=>p.number===n||p.number.split('/').includes(n))?230:0)
   found.push({score,p})
  }
  return found.sort((a,b)=>b.score-a.score||a.p.name.localeCompare(b.p.name,'cs',{numeric:true})).slice(0,10).map(i=>i.p)
 }
 function lookup(id,x,y,z){
  if(id===riverTerraceId||(!id&&z>2.2&&terraceContains([x,y])))return catalog.byId.get('dotknout-se-vody')
  const play=!id&&z>2.2&&playgroundAt(x,y)
  if(play)return catalog.byId.get(play.id)
  if(id===-170101||(!id&&Math.hypot(x-246,y+2476)<5))return catalog.byId.get('reuse')
  const matches=catalog.byBuilding.get(id)||[]
  if(matches.length>1)return {...matches[0],name:matches.some(p=>p.osm)?'Místa v budově':matches.map(p=>p.name).join(' / '),sub:matches.length+' míst a provozoven',text:'Vyber konkrétní místo nebo provozovnu.',osm:null,registry:null,related:matches}
  if(matches.length)return matches[0]
  if(id){
   const b=data.buildings.find(b=>b.id===id)
   if(b){
    const hits=addrs.filter(p=>p.x>=b.b[0]&&p.x<=b.b[2]&&p.y>=b.b[1]&&p.y<=b.b[3]&&pointIn([p.x,p.y],b.rings[0]))
    if(hits.length)return hits.sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]
   }
  }
  if(!id&&x>135&&x<270&&y> -2505&&y< -2400&&pointIn(yardLocal(x,y),yardFence))return catalog.byId.get('sberny-dvur')
  if(!id){
   for(const zone of data.zones)if((zone.id===bytexGroundId||zone.id===nadrazniParkingId)&&pointIn([x,y],zone.rings[0]))return zone.id===bytexGroundId?byId.bytex:byId['parking-nadrazni']
  }
  const pitch=data.zones.find(z=>z.id===47198367)
  if(!id&&pitch&&pointIn([x,y],pitch.rings[0]))return byId.sport
  const cemetery=data.zones.find(q=>q.id===47198373)
  if(!id&&cemetery&&pointIn([x,y],cemetery.rings[0]))return byId.hrbitov
  const pool=data.zones.find(q=>q.id===50997662)
  if(pool&&pointIn([x,y],pool.rings[0]))return byId.bazen
  const a=20*Math.PI/180,dx=x-byId.letiste.x,dy=y-byId.letiste.y
  if(!id&&Math.abs(dx*Math.sin(a)+dy*Math.cos(a))<=235&&Math.abs(dx*Math.cos(a)-dy*Math.sin(a))<=20)return byId.letiste
  const nearby=catalog.osm.filter(p=>!id&&!p.ids.length&&Math.hypot(p.x-x,p.y-y)<Math.min(7,Math.max(2,12/z))).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))
  if(nearby.length)return nearby.length===1?nearby[0]:{...nearby[0],name:'Místa v okolí',sub:nearby.length+' míst a provozoven',text:null,osm:null,registry:null,related:nearby}
  return allPlaces.filter(p=>!p.osm||p.ids.includes(id)).find(p=>Math.hypot(p.x-x,p.y-y)<Math.min(35,Math.max(7,24/z)))
 }
 return {search,lookup,streets,addrs,catalog}
}
