# Roadmap – aktuální plán

Verze jsou orientační; nejvyšší priorita je plynulost mapy po bezpečném checkpointu. Cíl 2.0.0. Po každé etapě aktualizuj stav zde a NEXT.md.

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
- Dodržet průběžné checkpointy, regresní testy, build, Actions a přejímku GitHub Pages dle revize 2.1. Stav: první fáze 1.9.7 implementována, 258/258 testů a desktop/mobil Chromium syntetická GPS. Interpolace, hystereze, izometrické modely a optická korekce simulovaných aut. Aktivní změna rychlosti okolních aut a jisté mapování na pruh zatím neimplementovány; skutečné GPS polohy beze změny. Terénní ověření, nízké FPS při reálném pohybu a fyzické zařízení neověřeny. Čeká nasazení.

## 1.9.8 – plán: plynulost dopravy a vizuální detaily

- Opravit trhavé dohánění pomalejších vozidel: plynulá akcelerace/decelerace, předvídání rozestupů a stabilní cílová rychlost, bez oscilace stop/start. Použít časově nezávislou aktualizaci a interpolaci; zachovat pravidla křižovatek, přednosti, přejezdů a živé GPS spojů. Testovat různě rychlá vozidla, kolony, rozjezdy, nízké FPS a souběh s vlastní GPS z 1.9.7. Neopakovat celý historický audit.
- Opravit vykreslení nákladních vozidel: korby a uzavřené návěsy mají neprůhledné vnější plochy a správnou geometrii, bez nežádoucího průhledu dovnitř; u otevřených koreb respektovat jejich skutečný tvar, ne zobrazovat skrz stěny. Ověřit všechna natočení a hloubkové řazení.
- Vybrané větší kamiony projíždějící městem a speciální nákladní vozidla vybavit oranžovými majáky, nikoli všechny. Umístit na střechu, stabilní výběr vozidel, plynulé blikání a správné překrývání.
- Rozšířit paletu oblečení chodců, omezit převahu červené, stabilní barvy jednotlivých postav bez přebarvování mezi snímky.
- Cíleně prověřit uživatelem hlášený chybějící dům sousedící s poštou směrem k řece, v místě lékárny. Identifikovat skutečnou budovu podle ortofota, OSM/ČÚZK a dostupných fotografií; doplnit ověřený půdorys a vzhled, zachovat okolní ruční korekce. Neodhadovat adresu bez ověření.
- Stav: nové požadavky uživatele, zatím plán. Číslo 1.9.8 orientační, ověřit aktuální verzi. Dodržet úsporný režim z úvodu, cílené testy, checkpointy, build a ověření nasazení.

- Regrese ze snímku uživatele 17. 12. 2026 (v1.9.1): tři červené autobusy u železniční trati se překrývají v zatáčce, za nimi nákladní vůz. Přesnou polohu a příčinu ověřit, neodhadovat adresu. Uživatel následně potvrzuje, že autobusy zůstávají stát a nepokračují. Prověřit deadlock vzájemného blokování, rezervace úseků, fronty GPS, zastaralé vzorky a stav po odjezdu ze zastávky. Rozlišit skutečné stání od chyby simulace; bezpečně obnovit postup simulovaných vozidel bez teleportace nebo průjezdu skrz jiné vozidlo. Test musí ověřit nejen absenci překryvu, ale i postup všech vozidel v čase a uvolnění fronty. Prověřit kolizní obálky podle délky, šířky a natočení vozidel, průjezd zatáčkou, předvídavé brzdění, odstupy, souběh živých GPS spojů a simulace; neměnit skutečné GPS údaje, odlišit vizuální korekci. Přidat cílený regresní test více autobusů v zatáčce a ověřit plynulost bez překryvu. Priorita plynulosti mapy zůstává.


## Adventní kalendář – 1.9.2, veřejně 24. 12. 2026

- Stav 17. 12.: import dne 16 a rozhraní dokončeny; 245 testů, místní sestavení a Chromium desktop/mobil, Actions #332 a přejímka GitHub Pages úspěšné. Etapa uzavřena, podrobnosti viz NEXT.md. Ostatní dny čekají na dodané podklady.

- Zveřejnit všech 24 dodaných oken najednou na Štědrý den, nikoli postupné odemykání. Ikonka Adventní okénka je viditelná od začátku přímo na mapě, bez přepínače v nastavení. Před 24.12.2026 po kliknutí vyžadovat heslo 2026, po správném hesle otevřít kalendář. Od 24.12.2026 00:00 Europe/Prague otevřít kalendář bez hesla. Chybějící dny neaktivní. Klientské heslo je pouze UI zábrana, nikoli ochrana dat: před veřejným nasazením skutečných fotografií a adres musí být souhlas i s jejich technickou dostupností; jinak testovat lokálně nebo se zkušebními daty. Ověřit přepínač, nesprávné heslo, testovací režim, přechod data a mobil/desktop. Termín neznamená automaticky naplánované nasazení.
- Využít existující src/advent.js a showCalendar v src/app.js. Malá ikonka čtyřtabulkového osvětleného okna ve stylu mapy, nezasahující do ovládání; panel Adventní okénka / Letovice · Prosinec 2026, mřížka 6×4 s čísly 1–24, dostupné a chybějící dny odlišit, detail s návratem, výběr dne, plynulý přelet a zvýraznění správného domu, detail s adresou, fotografií okna a případnou fotografií původní nápovědy, návrat do kalendáře. Chybějící dny neaktivní, nevymýšlet údaje.
- Uživatel dodá jediný ZIP podle původního návrhu: tabulku dnů a přesných adres, fotografie oken a dostupné původní nápovědy. Import provést až po dodání ZIP, chybějící či nejednoznačné podklady vyžádat. Veřejný sběrný formulář, Firebase, samostatná administrace ani jejich integrace nejsou součástí projektu; publikovat pouze se souhlasem, odstranit EXIF, optimalizovat snímky a ověřit jednoznačné adresy, mobilní i desktopové zobrazení, testy a build. Před termínem připravit podporu nápovědy a ověřit funkčnost; produkční data až po dodání a schválení. Rozhraní implementovat a nasadit hned v nejbližší verzi (při HEAD 1.9.1 použít 1.9.2, další plánované verze posunout dle skutečného HEAD); nečekat na ZIP. Poté až po novém výslovném zadání pokračovat optimalizací plynulosti, která zůstává nejvyšší technickou prioritou.



- 17.12.2026: uživatel schválil pokračování po adventní etapě. Dočasné omezení pouze na advent je ukončeno; pokračovat plynulostí (1.9.3), poté dalšími etapami ROADMAP, úsporně a s průběžnými checkpointy před vyčerpáním limitu. Adventní funkce zachovat.

## Ruční korekce Družstevní – implementováno v 1.9.3
Podle majitele je pořadí vchodů paneláku obrácené: na současné poloze čísla 4 má být 8, prostřední 6 zůstává, na současné poloze 8 má být 4. Ověřit konkrétní adresní body a budovu, opravit lokální mapovou konfiguraci (nikoli globálně číslování). Zachovat správné úplné adresy a provázat vyhledávání, popisky, detail a adventní okénko 16 (Družstevní 865/8) s opravenou polohou. Ověřit všechny orientace mapy a přidat regresní test. Nezaměňovat skutečné identifikátory adres, pouze opravit jejich nesprávné prostorové přiřazení.

## Přednostní změna 17.12.2026 – pozastavit Letovice Live
Uživatel odmítl filmový přelet 1.9.6 kvůli trhání a nestíhajícímu vykreslování. V nejbližší verzi skrýt/odstranit tlačítko ▶ a deaktivovat automatický filmový režim včetně jeho aktivace jinými cestami. Zachovat běžné animace dopravy, GPS, sledování spojů a ostatní funkce. Kód Live lze ponechat neaktivní pro pozdější návrat, pouze po výslovném schválení uživatele a prokázané plynulosti. Ověřit regresní testy, build a Pages. Nevracet celou verzi 1.9.6. Pokračovat ostatními etapami, plynulost nejvyšší priorita.
