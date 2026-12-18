# Roadmap – aktuální plán

Verze jsou orientační; nejvyšší priorita je plynulost mapy po bezpečném checkpointu. Cíl 2.0.0. Po každé etapě aktualizuj stav zde a NEXT.md.

## Navazující plán po 1.9.12

1. Adventní okénka: po dodání ZIPu nejdřív zkontrolovat čísla dnů, adresy a fotky. Zápis a zveřejnění skutečných podkladů až po schválení. Při čekání na ZIP může pokračovat technický plán.
2. P6816 U Kolářova mlýna – kontrola dostupných podkladů dokončena, model a testy 1.9.12.1. Polohy stožárů a přiřazení délek zůstávají odhadem, viz NEXT.
3. P6817 ve Stvolové: audit a testy v 1.9.12.1, délky a uchycení po opravě neověřeny. P6818 v 1.9.12.2 pokrývá celou vozovku podle odhadu z ortofota. P6819 v 1.9.12.3 má úplné závory podle OSM. P6820 v 1.9.12.4 má úplné závory mimo budovu. P6821 v 1.9.12.5 má úplné závory a tři výstražné hlavy. Dále audit P6822, potom zbývající úrovňová a mimoúrovňová křížení podle doložených podkladů.
4. GPS IDS JMK: při nejbližší příležitosti ručně ověřit plynulost konkrétního živého spoje na iPhonu.
5. Nákladní vlaky: v roce 2027 ověřit zdroj, jeho pokrytí a podmínky zveřejnění.

6. Po železniční etapě před 2.0.0 veřejné osvětlení dle AGENTS.md – pasport, DTM JMK, pokrytí OSM a licence, poté generátor a noční vykreslování.

## 1.9.3 – nejvyšší priorita: plynulá kamera a vykreslování mapy

- Zachovat stávající desktopové šipky a krok přesně 5° (upřesnění uživatele; ruší dřívější návrh 90°). Animovat každý krok plynule, spojovat opakované stisky do cílového úhlu bez fronty zbytečných animací. Zachovat střed, zoom a mobilní gesto.
- Plynulý zoom oběma směry a posun myší/dotykem. Cíleně diagnostikovat šedé rámečky při změně výřezu: cache, invalidace, worker, fronty vykreslení a dostupnost dlaždic. Nezaměňovat příčinu za předpoklad.
- Podle zjištění využít omezenou cache, přednačítání okolí a predikci směru/zoomu, prioritizovat viditelný výřez, rušit zastaralé úlohy, zachovat předchozí obraz do připravení nové vrstvy (bez dlouhodobého zobrazení nesprávné geometrie). Zabránit šedým mezerám, blikání a skokům při běžné navigaci; ošetřit první načtení a výpadky dat. Omezit paměť a práci na snímek.
- Zachovat správné překrývání objektů, živé animace a ruční korekce; ověřit mezilehlé úhly, rychlé střídání směru, kombinaci zoomu/posunu/rotace, GPS a Letovice Live. Změřit FPS, časy snímků a výskyt prázdných oblastí před/po na desktopu a mobilu. Cílené testy, build, přejímka a checkpoint. Stav: první fáze 1.9.3 implementována, změřena, nasazena a přejímka GitHub Pages úspěšná (Actions #338). Bez šedých ploch v testu, stále prodlevy při rychlém pohybu. Podrobnosti PERFORMANCE-1.9.3.md; navazuje železniční etapa, zbývající prodlevy zůstávají technickým cílem do 2.0.0.

## 1.9.4 – prioritní další krok: komplexní železniční doprava

- Priorita po dokončení rozpracovaného checkpointu: železnice následuje po dokončení plynulosti mapy. Pokud by číslo verze odporovalo skutečnému stavu větve, použít nejbližší volnou verzi a zachovat toto pořadí.
- Prověřit pokrytí aktuálního jízdního řádu 2027 pro celý průjezdný úsek Letovic v obou směrech, včetně spojů bez zastavení. Odstranit závislost rozpoznání železnice pouze na prefixu S/R; využít druh dopravy, kategorii, číslo vlaku a dopravce. Zahrnout EC, IC, Ex, RJ/rj a další skutečně vedené spoje, bez duplicit s IDS JMK.
- Zdroje: otevřená data CIS JŘ/CZPTT https://portal.cisjr.cz/pub/draha/celostatni/szdc/ a alternativní GTFS https://data.jr.ggu.cz/; prověřit dostupnost a podmínky živých údajů SŽ/GRAPP a řazení. Zpracovat pouze lokální výřez při buildu, nikoli velké celostátní archivy v prohlížeči nebo kontextu modelu. Respektovat kalendář, změny a odřeknutí.
- Podle ověřeného nasazení vytvořit odlišné modely a barvy souprav (kandidáti Moravia, InterPanter, klasické EC/IC, ComfortJet, Railjet, RegioJet a další). Délku a rozestupy vozů odvozovat od typu, nikoli jen linky. Skutečné řazení použít, pokud dostupné; jinak označit typový odhad. Nákladní vlaky bez dostupných dat označit jako simulované, nikoli živé spoje.
- Zachovat bezpečnou logiku kolejí, návěstidel, výhybek, přejezdů, plynulost a sledování spojů. Cílené testy průjezdů bez zastavení, deduplikace, různých délek souprav a výkonu. Stav: první fáze 1.9.4 implementována, 250/250 testů, místní build, Actions #339 success a přejímka živých Pages (mobil, vlak rj 251 a šest shodných souborů). Pokrytí, zdroje a omezení viz RAIL-1.9.4.md. Skutečná kolej, řazení, živé údaje SŽ a úplné pokrytí zůstávají otevřené. Dodržet úsporný režim a checkpointy.

- Prověřit správnou volbu koleje pro oba směry Brno–Česká Třebová podle skutečné infrastruktury a dostupných provozních podkladů, nikoli podle orientace kamery nebo paušálního předpokladu levostranné/pravostranné jízdy. Ověřit mapování směru, preferredOf/reverseOf, trainPath, chooseTrack, rezervace a výhybky, návaznost na nástupiště a průjezdné koleje. Odlišit běžnou kolej od oprávněné jízdy po jiné koleji při výluce či předjíždění; pokud skutečná kolej není dostupná z dat, označit ji jako simulovanou. Testovat protisměrné vlaky, průjezdy bez zastavení, zastavení u správného nástupiště, přechody přes výhybky, souběh GPS a jízdního řádu, kolize a všechny orientace mapy. Zachovat návěstidla a přejezdy.


## 1.9.5 – plán: sledování spoje veřejné dopravy

- V detailu autobusu nebo vlaku přidat tlačítko „Sledovat spoj“ a možnost „Ukončit sledování“ dostupnou i po zavření detailu.
- Kamera plynule sleduje vybrané vozidlo podle jeho aktuální vykreslované polohy; zachovává měřítko a natočení. Podporovat GPS i simulaci podle jízdního řádu, zdroj polohy jasně označit.
- Sledovaný spoj identifikovat stabilním identifikátorem jízdy, zvýraznit jemným obrysem a zobrazit linku, směr a dostupné zpoždění. Při ukončení jízdy nebo ztrátě spoje bezpečně ukončit sledování.
- Ruční posun mapy ukončí sledování. Sledování vlastní GPS a spoje jsou vzájemně výlučné; přepnutí nesmí způsobit konflikt kamery.
- Ověřit autobusy i vlaky, změny zdroje polohy, obnovu dat, ruční posun, přepínání GPS, mobilní i desktopové ovládání a plynulost. Spustit regresní testy, build, ověřit Actions a GitHub Pages. Zachovat průběžné checkpointy dle revize 2.1.
- Stav: implementováno 1.9.5. 252/252 testů, místní build a emulovaný desktop/mobil (vlak rj 251, autobus 10, GPS výlučnost, pohyb kamery, ruční ukončení). Actions #340 success a mobilní přejímka Pages (detail rj 251, sledování, plán, ukončení a sedm shodných souborů). Přechod mezi skutečnými GPS hlášeními neověřen v reálném provozu; změna zdroje testována jednotkově.

## 1.9.6 – plán: filmový režim Letovice Live

- Přidat tlačítko ▶ pro filmový režim. Po aktivaci požádat o fullscreen, skrýt ovládací prvky, panely a informační překryvy; při nepodporovaném fullscreen využít celou dostupnou plochu prohlížeče.
- Kamera velmi pomalu a plynule projíždí nad městem, s pozvolnými změnami měřítka a natočení bez skoků. Využít náměstí, nádraží, zámek, sídliště a další části Letovic; trasy a přechody opakovat v nekonečné smyčce.
- Zachovat animace dopravy, chodců, počasí a denní doby. Optimalizovat dlouhodobý běh, nepřidávat zbytečné rendery a respektovat omezení zařízení.
- Filmový režim je výlučný se sledováním GPS a spoje. Ukončení Esc, dotykem nebo kliknutím; obnovit ovládání a předchozí stav kamery. Ošetřit také externí ukončení fullscreen.
- Ověřit desktop, mobilní prohlížeče, dlouhodobou plynulost, paměť, návrat ovládání a přechody kamery. Dodržet checkpointy, testy, build a ověření GitHub Pages dle revize 2.1.
- Stav: implementováno 1.9.6, na základě uživatelského ověření se trhá; deaktivováno v 1.9.7, nevracet bez výslovného schválení a prokázané plynulosti; 254/254 testů, místní build, přejímka desktop fullscreen a mobilní fallback. Cyklická trasa ověřena jednotkově; krátké měření PERFORMANCE-1.9.6.md, dlouhodobý běh a paměť neověřeny. Actions #341 success a živá mobilní přejímka Pages; šest shodných souborů.

## 1.9.7 – plán: přirozený pohyb vlastní GPS v živé mapě

- Opravit uživatelem pozorované přepnutí auta na chodce při přibrzdění na křižovatce a následném rozjezdu. Použít časovou hysterezi, historii rychlosti, přesnost a potvrzení změny režimu; krátké zastavení nebo kolona zachovává režim vozidla. Umožnit skutečný přechod na chůzi po vystoupení, případně ruční volbu režimu.
- Oddělit přijaté GPS vzorky od vykreslované polohy. Interpolovat pohyb postavy/vozidla a kamery v animační smyčce, vyhlazovat směr a omezit extrapolaci při výpadku. Nezaměňovat odhad za skutečnou GPS polohu; ošetřit nepřesné skoky a návrat signálu.
- Vlastní polohu vykreslovat jako izometrické vozidlo, cyklistu či chodce ve stejném stylu, měřítku a hloubkovém řazení jako ostatní objekty mapy. Natáčení podle směru pohybu, při zastavení zachovat poslední spolehlivý směr. Přichycení k silnici pouze při dostatečné jistotě, bez přesunu na nesprávnou paralelní komunikaci či mimo skutečnou trasu.
- Vlastní vozidlo zapojit do lokální simulace dopravy: simulovaná auta před ním mohou přiměřeně zrychlit nebo uvolnit prostor v mezích pravidel provozu, aby se nepřekrývala. Neměnit živé polohy autobusů/vlaků, neporušovat semafory, přejezdy ani bezpečné rozestupy; při konfliktu upřednostnit věrnost GPS a bezpečnou vizuální korekci simulovaných aut. Vlastní GPS nesmí být řízena simulovaným provozem.
- Testovat přibrzdění a rozjezd, delší zastavení, vystoupení, chůzi, kolo, nepřesné a nepravidelné GPS vzorky, výpadek signálu, zatáčky, křižovatky, dohánění aut, překrývání objektů, všechny orientace a plynulost kamery. Ověřit souběh s režimy sledování spoje a Letovice Live, výkon a mobilní ovládání. Terénní ověření pouze bezpečně, nikoli ovládáním telefonu řidičem za jízdy.
- Dodržet průběžné checkpointy, regresní testy, build, Actions a přejímku GitHub Pages dle revize 2.1. Stav: první fáze 1.9.7 implementována, 258/258 testů a desktop/mobil Chromium syntetická GPS. Interpolace, hystereze, izometrické modely a optická korekce simulovaných aut. Aktivní změna rychlosti okolních aut a jisté mapování na pruh zatím neimplementovány; skutečné GPS polohy beze změny. Terénní ověření, nízké FPS při reálném pohybu a fyzické zařízení neověřeny. Actions #345 success a živá mobilní přejímka GPS i sledování spoje bez Live; osm shodných souborů.

## 1.9.8 – plán: plynulost dopravy a vizuální detaily

- Opravit trhavé dohánění pomalejších vozidel: plynulá akcelerace/decelerace, předvídání rozestupů a stabilní cílová rychlost, bez oscilace stop/start. Použít časově nezávislou aktualizaci a interpolaci; zachovat pravidla křižovatek, přednosti, přejezdů a živé GPS spojů. Testovat různě rychlá vozidla, kolony, rozjezdy, nízké FPS a souběh s vlastní GPS z 1.9.7. Neopakovat celý historický audit.
- Opravit vykreslení nákladních vozidel: korby a uzavřené návěsy mají neprůhledné vnější plochy a správnou geometrii, bez nežádoucího průhledu dovnitř; u otevřených koreb respektovat jejich skutečný tvar, ne zobrazovat skrz stěny. Ověřit všechna natočení a hloubkové řazení.
- Vybrané větší kamiony projíždějící městem a speciální nákladní vozidla vybavit oranžovými majáky, nikoli všechny. Umístit na střechu, stabilní výběr vozidel, plynulé blikání a správné překrývání.
- Rozšířit paletu oblečení chodců, omezit převahu červené, stabilní barvy jednotlivých postav bez přebarvování mezi snímky.
- Cíleně prověřit uživatelem hlášený chybějící dům sousedící s poštou směrem k řece, v místě lékárny. Identifikovat skutečnou budovu podle ortofota, OSM/ČÚZK a dostupných fotografií; doplnit ověřený půdorys a vzhled, zachovat okolní ruční korekce. Neodhadovat adresu bez ověření.
- Stav: 1.9.8 implementováno, nasazeno a ověřeno na Pages (Actions #348), predikce odstupů obnovovaná 4 Hz, okamžité kolizní podmínky beze změny; 264/264 testů, místní build, desktop/mobil Chromium ve čtyřech orientacích, živá mobilní přejímka GPS a sledování rj 251, osm shodných souborů. Neprůhledné korby/návěsy, stabilní majáky, barvy chodců, ověřený půdorys a stylizované průčelí lékárny. Viz PERFORMANCE-1.9.8.md; mobilní měření nedokládá plošné zrychlení, místo původně hlášené kolony neověřeno. Před 2.0.0 následuje 1.9.9 audit železničních staveb níže.

- Mikroverze 1.9.8.4 přidává klikací bustu Václava Havla u knihovny a 20sekundový odstup zobrazení GPS spojů IDS JMK pro interpolaci. V 1.9.8.5 se stejná hodnota promítá i do panelu spojů. Stav ověření a STOP před 1.9.9 viz NEXT.md.

- Regrese ze snímku uživatele 17. 12. 2026 (v1.9.1): tři červené autobusy u železniční trati se překrývají v zatáčce, za nimi nákladní vůz. Přesnou polohu a příčinu ověřit, neodhadovat adresu. Uživatel následně potvrzuje, že autobusy zůstávají stát a nepokračují. Prověřit deadlock vzájemného blokování, rezervace úseků, fronty GPS, zastaralé vzorky a stav po odjezdu ze zastávky. Rozlišit skutečné stání od chyby simulace; bezpečně obnovit postup simulovaných vozidel bez teleportace nebo průjezdu skrz jiné vozidlo. Test musí ověřit nejen absenci překryvu, ale i postup všech vozidel v čase a uvolnění fronty. Prověřit kolizní obálky podle délky, šířky a natočení vozidel, průjezd zatáčkou, předvídavé brzdění, odstupy, souběh živých GPS spojů a simulace; neměnit skutečné GPS údaje, odlišit vizuální korekci. Přidat cílený regresní test více autobusů v zatáčce a ověřit plynulost bez překryvu. Priorita plynulosti mapy zůstává.


## Adventní kalendář – 1.9.2, veřejně 24. 12. 2026

- Stav 17. 12.: import dne 16 a rozhraní dokončeny; 245 testů, místní sestavení a Chromium desktop/mobil, Actions #332 a přejímka GitHub Pages úspěšné. Etapa uzavřena, podrobnosti viz NEXT.md. Ostatní dny čekají na dodané podklady.

- Zveřejnit všech 24 dodaných oken najednou na Štědrý den, nikoli postupné odemykání. Ikonka Adventní okénka je viditelná od začátku přímo na mapě, bez přepínače v nastavení. Před 24.12.2026 po kliknutí vyžadovat heslo 2026, po správném hesle otevřít kalendář. Od 24.12.2026 00:00 Europe/Prague otevřít kalendář bez hesla. Chybějící dny neaktivní. Klientské heslo je pouze UI zábrana, nikoli ochrana dat: před veřejným nasazením skutečných fotografií a adres musí být souhlas i s jejich technickou dostupností; jinak testovat lokálně nebo se zkušebními daty. Ověřit přepínač, nesprávné heslo, testovací režim, přechod data a mobil/desktop. Termín neznamená automaticky naplánované nasazení.
- Využít existující src/advent.js a showCalendar v src/app.js. Malá ikonka čtyřtabulkového osvětleného okna ve stylu mapy, nezasahující do ovládání; panel Adventní okénka / Letovice · Prosinec 2026, mřížka 6×4 s čísly 1–24, dostupné a chybějící dny odlišit, detail s návratem, výběr dne, plynulý přelet a zvýraznění správného domu, detail s adresou, fotografií okna a případnou fotografií původní nápovědy, návrat do kalendáře. Chybějící dny neaktivní, nevymýšlet údaje.
- Uživatel dodá jediný ZIP podle původního návrhu: tabulku dnů a přesných adres, fotografie oken a dostupné původní nápovědy. Import provést až po dodání ZIP, chybějící či nejednoznačné podklady vyžádat. Veřejný sběrný formulář, Firebase, samostatná administrace ani jejich integrace nejsou součástí projektu; publikovat pouze se souhlasem, odstranit EXIF, optimalizovat snímky a ověřit jednoznačné adresy, mobilní i desktopové zobrazení, testy a build. Před termínem připravit podporu nápovědy a ověřit funkčnost; produkční data až po dodání a schválení. Rozhraní implementovat a nasadit hned v nejbližší verzi (při HEAD 1.9.1 použít 1.9.2, další plánované verze posunout dle skutečného HEAD); nečekat na ZIP. Poté až po novém výslovném zadání pokračovat optimalizací plynulosti, která zůstává nejvyšší technickou prioritou.



- 1.9.12: kontrola a import ZIPu běží lokálně v repozitáři bez Work. Podporuje CSV/XLSX a stávající kalendář doplňuje podle čísla dne. Skutečné podklady zveřejnit po schválení. Postup v README, stav v NEXT.

- 17.12.2026: uživatel schválil pokračování po adventní etapě. Dočasné omezení pouze na advent je ukončeno; pokračovat plynulostí (1.9.3), poté dalšími etapami ROADMAP, úsporně a s průběžnými checkpointy před vyčerpáním limitu. Adventní funkce zachovat.

## Ruční korekce Družstevní – implementováno v 1.9.3
Podle majitele je pořadí vchodů paneláku obrácené: na současné poloze čísla 4 má být 8, prostřední 6 zůstává, na současné poloze 8 má být 4. Ověřit konkrétní adresní body a budovu, opravit lokální mapovou konfiguraci (nikoli globálně číslování). Zachovat správné úplné adresy a provázat vyhledávání, popisky, detail a adventní okénko 16 (Družstevní 865/8) s opravenou polohou. Ověřit všechny orientace mapy a přidat regresní test. Nezaměňovat skutečné identifikátory adres, pouze opravit jejich nesprávné prostorové přiřazení.

## Přednostní změna 17.12.2026 – pozastavit Letovice Live
Uživatel odmítl filmový přelet 1.9.6 kvůli trhání a nestíhajícímu vykreslování. V nejbližší verzi skrýt/odstranit tlačítko ▶ a deaktivovat automatický filmový režim včetně jeho aktivace jinými cestami. Zachovat běžné animace dopravy, GPS, sledování spojů a ostatní funkce. Kód Live lze ponechat neaktivní pro pozdější návrat, pouze po výslovném schválení uživatele a prokázané plynulosti. Ověřit regresní testy, build a Pages. Nevracet celou verzi 1.9.6. Pokračovat ostatními etapami, plynulost nejvyšší priorita.

## Regrese železničních staveb – snímky 1.9.6, 17.12.2026 9:41–9:44
Před 2.0.0 cíleně auditovat všechny železniční mosty přes Svitavu a menší toky, silniční/pěší podjezdy a úrovňové přejezdy. Snímky uživatele ukazují nepřirozené konce mostovek, překryvy náspu/kolejí, jednoduché opěry a stíny, nesourodé umístění a sklon závor. Identifikovat objekty z mapových dat a ortofota, ověřit skutečnou konstrukci a typ křížení; nepřidávat závory k mimoúrovňovým křížením. Opravit spojitou geometrii mostovky, opěr, náspů, kolejí, průjezdný profil a hloubkové řazení, skutečné rozmístění závor a výstražníků dle geometrie vozovky, správné osy otáčení, délku ramen a synchronizaci s vlaky a silniční dopravou. Bílé světlo uprostřed výstražníku, červená výstraha synchronizovaná dle skutečného typu. Nepředpokládat čtyři závory všude. Ověřit všechny orientace, průjezd vlaku nad mostem a vozidla pod ním, otevření/uzavření přejezdu, zachovat ruční korekce a výkon. Přidat cílené regresní testy a vizuální přejímku. Přesná místa ze snímků zatím nepotvrzena. Letovice Live zůstává deaktivováno dle předchozího zadání.

## 1.9.9 – skutečné délky závor
Pro každý přejezd ověřit nejen počet ramen, ale také jejich skutečný rozsah: poloviční závora uzavírá příslušný jízdní pruh, celá závora oba pruhy; protilehlá či dělená ramena podle skutečného provedení. Z dokumentace SŽ, aktuálních fotografií a geometrie vozovky určit stranu, polohu čepu, směr sklápění, délku v metrech a pokrytí pruhů; nepoužívat univerzální délku ani odvozovat typ jen z počtu ramen. Při chybějícím podkladu označit odhad a nezaměňovat jej za ověřený stav. Ověřit otevřenou i zavřenou polohu ve všech orientacích, návaznost na výstražníky, zastavení dopravy před přejezdem a absenci kolizí ramen s okolím. Zahrnout do aktuální etapy 1.9.9, poté checkpoint a STOP.

- **První vydání 1.9.9:** přejezd [P6812 Sasina](https://github.com/reklubomir-creator/letovice/issues/2) v mapě tvoří tři ramena a výstražníky s jednou signalizací dvou větví. Rozsah jižního ramena odvozen ze šířky vozovky podle [archivního záběru](https://www.youtube.com/watch?v=hWhwr0epR3o). Přesné rozměry a současný stav ostatních přejezdů a mostů zůstávají k ověření. Přejímka P6812 zůstává otevřená.

- **1.9.9.9 – P6814 a P6815:** P6814 U Zastávky: dvě závory na společných stožárech, projektové délky 5,5 m a 6 m, přiřazení a polohy odhadnuty z panoramatu a mapové geometrie. P6815 Tyršova: dvojice kratších ramen u mostu, jedno delší na protějším příjezdu, sdružené výstražníky, dvojice hlav směrem k Tyršově a Halasově. Polohy a délky P6815 jsou modelové, červené svítilny na ramenech zachovány. Doprava zastavuje před závorami z obou směrů. Podklady: [SŽ PS 02, str. 13–14](https://smlouvy.gov.cz/smlouva/soubor/30540527/2149_2023_ZTP.pdf#page=13), [Street View U Zastávky, srpen 2026](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=49.535752,16.576393&heading=50), [Street View Tyršova, červenec 2026](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=49.54285,16.57061&heading=245). Stav ověření a navazující přehled spojů viz NEXT.md.

## Vizuální korekce lékáren – 17.12.2026
Magistra, Masarykovo náměstí 206/25 (OSM 113988631): výloha z 1.9.8 je doplněna, podle uživatele však chybí okna celého domu a vjezd do dvora. Ověřit fasády, počet a rozmístění oken, podlaží a skutečný průjezd podle fotografií a ortofota; zachovat výlohu a půdorys. Upřesnění uživatele: vjezd do dvora či domu má velká vrata; vykreslit vrata jako součást fasády, nikoli trvale otevřený tunel. Přesný vzhled a rozměry ověřit podle fotografií. Lékárna Milosrdných bratří: identifikovat správnou budovu a skutečnou výlohu, doplnit ji na správnou fasádu podle podkladů, nezaměňovat s Magistra. Ověřit všechny orientace, hloubkové řazení, průjezd a výkon. Neodhadovat neověřené detaily jako fakta. Zařadit po železniční etapě 1.9.9 před 2.0.0, respektovat STOP po 1.9.9.

## Překryv nápisu lékárny vánočním řetězem – 17.12.2026
- Uživatelský snímek (v1.9.8, 10:16, IMG_5888(1).webp): zelený nápis lékárny na Masarykově náměstí je částečně zakrytý vánočním světelným řetězem a jeho úchyty. Zařadit jako lokální vizuální korekci k již rozpracovaným fasádám lékáren před 2.0.0, s respektováním STOP po 1.9.9.
- Prověřit konkrétní průčelí, skutečné vedení řetězu, závěsné body, průvěs a hloubkové řazení (src/street-garlands.js, src/buildings.js a relevantní renderer). Upravit lokálně výšku, trasu či úchyt řetězu tak, aby nápis zůstal celý čitelný; zachovat výzdobu, správnou perspektivu a přirozené překrývání ostatních objektů. Nezakrývat chybu pouhým globálním pořadím vrstev ani neodstraňovat výzdobu plošně.
- Ověřit obě lékárny, všechna čtyři natočení, blízké i běžné měřítko, den/noc, zachování světel a plynulosti. Cílené regresní testy, build, kontrola Pages a checkpoint. Přesná příčina dosud neověřena; jde o plán, nikoli nasazenou opravu.

- **Milosrdných bratří, Masarykovo náměstí 208/23 (OSM 113988508):** uživatelský snímek 17.12.2026 10:19 (IMG_5889.webp, v1.9.8) a výslovná korekce: nápis LÉKÁRNA MILOSRDNÝCH BRATŘÍ a vstup mají směřovat na Masarykovo náměstí, nikoli do boční ulice. V src/buildings.js ověřit a opravit volbu fasádní hrany (dosavadní hrana 4 nemusí být správná), přesunout celý odpovídající celek průčelí včetně vitrín a znaku, zachovat správnou polohu vrat dle podkladů; na původní hraně obnovit odpovídající boční fasádu bez duplikace. Také zde řetěz ani úchyty nesmějí překrývat název či vchod. Ověřit směr v půdorysu nezávisle na otočení kamery a provést vizuální přejímku čtyř orientací včetně Magistry. Číslo správné hrany zatím neověřeno.

## 1.9.10 – přehled vlaků mimo IDS JMK

- Panel Vlaky a autobusy → Vlaky mimo IDS JMK: příštích 24 h pro železniční stanici Letovice, plánované příjezdy/odjezdy, odhad průjezdů z jízdního řádu, číslo, kategorie, směr a dopravce. Detail vykresleného spoje zároveň posune mapu k poloze podle plánu. Stávající deduplikace a kalendář CZPTT/IDS JMK, 20 s u GPS IDS JMK. Bez ověřeného veřejného zdroje jízd nákladních vlaků a bez integrace GRAPP. Rozsah a zdroje v [RAIL-1.9.4.md](RAIL-1.9.4.md), ověření a přejímka v NEXT.md.

## 1.9.11 – přehrávání GPS spojů

- GPS spojů IDS JMK: historie hlášení pro 20sekundový odstup, výběr dvojice podle vykreslovaného času, omezení šumu a skoků podle směru a rychlosti. Syntetický scénář nepravidelných hlášení při stání: největší odchylka na vzorcích po 0,25 s 100,5 m → 0 m. Ověřen plynulý přechod při výpadku, omezená historie a výměna vozidla. Čas a zpoždění hlášení beze změny. Ověření a přejímka v NEXT.md.

## 2027 – nákladní vlaky

- Nákladní vlaky zařazeny na rok 2027 dle pokynu uživatele. Před publikací ověřit dostupný zdroj s možností zveřejnění a odlišit plán, hlášenou polohu a simulaci. Zahrnout do přehledu spojů jen ověřené průjezdy Letovic s dostupnými časy nebo polohou; u chybějících dat reálné jízdy neodvozovat.
