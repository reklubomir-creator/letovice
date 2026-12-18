# Stav práce podle revize 2.1 – historický archiv

**Od revize 2.2:** aktuální vstup je `AGENTS.md` a `docs/NEXT.md`; živý plán je `docs/ROADMAP.md`, index `docs/CODE_MAP.md`. Níže zachovaná historie a původní plán jsou archivní; při rozporu má přednost aktuální roadmap. Nečíst celý archiv při startu.

## Povinný úsporný režim pokračování (priorita pro každou relaci)

**Priorita další relace:** po bezpečném uložení rozpracované etapy začít komplexní železniční dopravou (plán 1.9.2), před ostatními novými funkcemi. Skutečné číslo vydání ověřit podle HEAD.

- Na začátku čti pouze tento úvod a poslední aktuální checkpoint/plán na konci dokumentu (cílené rozsahy řádků nebo tail), nikoli celou historii. Ověř aktuální HEAD, verzi a stav posledního relevantního nasazení jen jednou, v minimálním rozsahu. Starší revize, audity, konverzace a soubory načítej pouze při konkrétní závislosti nebo chybě.
- Pokračuj od posledního nedokončeného kroku; neopakuj dokončené audity, měření ani historické kontroly bez důvodu. Načítej jen dotčené části zdrojů, používej cílené hledání a stručné výstupy nástrojů. Neopisuj velké soubory ani dlouhé logy do kontextu.
- Po každém uceleném kroku ulož commit a stručný checkpoint: verze, commit, hotovo, zbývá, výsledky testů/nasazení a přesný další krok. Nové požadavky udržuj v aktuálním plánu; při další relaci začni posledním checkpointem, nikoli rekonstrukcí historie. Pokud je třeba, udržuj krátký samostatný soubor docs/NEXT.md jako vstupní bod a aktualizuj jej průběžně.
- Úspora tokenů neznamená vynechat nezbytné regresní testy, build či ověření nového vydání. Neopakuj je však bez změny relevantního kódu nebo důvodu. Před vyčerpáním limitu preferuj bezpečný checkpoint před zahájením rozsáhlé další etapy.


## 1.8.6 – nasazeno na GitHub Pages; ověření vlastní domény blokováno

- Výchozí main `271d96811e857773bc932cb6cae5115c9699a309` (1.8.5), úspěšný běh #279. Veřejný GitHub Pages před úpravou HTTP 200 s app.js?v=1.8.5.
- Zdroj zadání: plán revize 2.1, str. 2, 5 a 6. Geometrie používá existující modelové lampy a výškopis mapy. Úchyt 6,4 m a průvěs 0,85 m jsou návrhové.
- Soubory: src/street-garlands.js, src/topology.js, src/ground.js, src/winter.js, src/render.js, tools/street-garlands.test.mjs, CHANGELOG.md, package.json, tato evidence.
- Checkpointy: 6efb83d (výchozí stav), a792834 (geometrie), dfa42ed (testy), 36438f7 (číslo verze a changelog).
- npm test s verzí 1.8.6: 234/234, 0 přeskočených. npm run build s kontrolou existujícího úplného výřezu OSM z 15. 12. 2026 úspěšný. ZIP prošel kontrolou a HTML odkazuje na app.js?v=1.8.6.
- Vizuální kontrola: Chromium 158, 1366 × 768, animovaný den, Masarykovo náměstí. Čtyři otočení ve dvou měřítkách (3 a 8), osm snímků, nula výjimek stránky. Numerické testy osmi orientací a tří měřítek.
- Vlastní doména: HTTP vrací parkování WEDOS, HTTPS z pracovního prostředí HTTP 503. Provoz domény po nasazení ověřit zvlášť. Skutečná výška světel nebyla změřena.
- Produkční commit `9804d1d566f0db7644bbe9b71e10fb9a64f0c39e`, [workflow #280](https://github.com/reklubomir-creator/letovice/actions/runs/49825475838): build a deploy uspěly.
- Veřejná adresa https://reklubomir-creator.github.io/letovice/ po vydání: HTTP 200. Šest souborů (index.html, app.js, ground.js, street-garlands.js, worker.js, data/1.8.6/square.json) se shoduje po bajtech s lokální verzí.
- https://letovice.lubarek.cz/ po nasazení opět vrátilo HTTP 503; HTTP varianta zobrazila parkování WEDOS. Problém existoval už u 1.8.5. Větev ponechává úplný checkpoint bez dalšího produkčního nasazení.
- Uživatel potvrdil jako jedinou přejímací adresu GitHub Pages. Etapa 1.8.6 uzavřena.

## 1.8.7 – WIP

Výchozí commit 9804d1d566f0db7644bbe9b71e10fb9a64f0c39e. Workflow #280 uspělo, GitHub Pages nyní vrací 1.8.6. Workflow se při push do pracovní větve nespouští. Další krok: zopakovat tools/map-audit.py nad úplným výřezem OSM, srovnat se staršími nálezy a prověřit orientace. Změněna jen tato evidence.

V auditním nástroji potvrzen rozdíl proti produkci. Chyběly zpracované atributy výškových úrovní a audit zahrnoval i skryté úseky. Opraven tools/map-audit.py. Historický výstup sweep.json obsahuje 104 kontrol (19 částí a 7 míst, čtyři otočení). Nové měření následuje. Datová geometrie se zatím neměnila.

Audit os odhalil tři stejné kandidáty jako historický výstup. Patří škole a Fortně. Přidána kontrola nominální poloviční šířky cest, která umí zachytit přesah okraje i bez průniku osy. Následuje opakované měření a vizuální vyhodnocení.

Výsledky zapsány do docs/AUDIT-1.8.7.md, celkem 104 vykreslení, 3 průniky pěších os, 374 kandidátů nominálních okrajů. Změněny package.json a CHANGELOG.md. Další krok: testy a sestavení vydání 1.8.7.

Výsledek 1.8.7: npm test 234/234, úspěšný produkční build a kontrola archivu. Následuje ověření Actions a bytové shody veřejného vydání.

- GitHub Actions #281 potvrzeno jako success pro main 5a5d7c5. Bytová shoda veřejného vydání zatím znovu neověřena.

## 1.8.8 – WIP
- Výchozí main 5a5d7c5, pracovní větev work/letovice-1.8.8.
- Checkpoint ffdb501: oprava prvního stisku šipky nahoru ve vyhledávání a odstranění zastaralého aria-activedescendant při změně výsledků.
- Další krok: testy klávesové navigace, mobilní Safari, návraty panelů, odkazy, otevírací doby a GPS/OSM. Poté npm test, build a ověřené nasazení. Zatím bez testů a bez publikace 1.8.8.

- Checkpoint 94a3885: přidány dva regresní testy vyhledávání (první šipka, cyklení a odstranění zastaralého ARIA odkazu). Testy dosud nespouštěny. Produkční workflow se spouští pouze na main; před publikací je nutné samostatné ověření pracovní větve.

- Dílčí kontrola z načteného zdrojového kódu: všech pět případů klávesové navigace a statická kontrola ARIA prošly (6/6). Kompletní npm test/build ani vizuální kontrola neprovedeny: lokální prostředí nedokáže přeložit DNS github.com. Nepublikovat bez zbývajícího ověření.

## Kontrola vydané 1.8.8 a příprava 1.8.9 – WIP

- Výchozí main f50062ca91e6b0171c517d64f1ed37b0a27077bd obsahuje GPS i předchozí vyhledávací opravy. Běh #282 úspěšný. Veřejná stránka na GitHub Pages vrátila HTTP 200 s odkazy verze 1.8.8 a třemi GPS ikonami.
- Produkční workflow reaguje na push pouze do main. Práce pokračuje v work/letovice-1.8.9. Uložena pouze tato evidence. Plán revize 2.1, str. 2, 5–6.
- Další krok: testy a build se skutečným výřezem OSM, interaktivní zkouška kamery a GPS v publikované aplikaci, kontrola zbývajícího UI. Následuje měření výkonu před změnou.

### Výsledek přejímky 1.8.8 (16. 12. 2026)

- Produkce f50062c, [Actions #282](https://github.com/reklubomir-creator/letovice/actions/runs/49847498407). Všechny 237 testy prošly, sestavení v režimu CI s úplným publikovaným výřezem OSM z 15. 12. uspělo. Porovnáno s GitHub Pages po bajtech: index.html, app.js, style.css, worker.js, map.js, my-location.js a data/1.8.8/square.json – vše shodné.
- Interaktivně na veřejné adrese, Chromium 159, 1280×800 a dotykový profil 390×844. Simulované polohy přes geolokační rozhraní prohlížeče: všechny tři ikony jednotlivě viditelné, kamera centrovala i po změně polohy, ruční posun ji pozastavil, tlačítko obnovilo, opuštění oblasti skrylo značku, návrat a vypnutí fungovaly. Jde o simulaci pohybu, fyzický iPhone a terénní jízda neověřeny.
- Na obou profilech: panel OSM, spoje, informace, příspěvek, vnořený návrat a hledání šipkou nahoru → detail Nádražní 255/30. Žádné vodorovné přetečení testovaných panelů ani nezachycená JS výjimka. Při kontrole byl u 3 spojů pouze plán bez přiřazené GPS. Živý údaj zpoždění na vozidle nebyl při této zkoušce k dispozici. Jednotkové testy ověřily výpočet otevíracích dob, výjimek a expirace.
- Další krok 1.8.9: srovnávací měření před/po, delší provoz, pracovní vlákno, snímky a dokumentace zálohy.

- Před úpravou výkonu: lokální kopie produkčního buildu, headless Chrome 159, 960×640, DPR 1, den, animace zapnuté, vzdálené služby odpojené. Tři cykly náměstí → nádraží → zámek, 9 hodnot, 52 s. Medián 30 FPS, plný render workeru 357 ms, JS heap hlavní stránky po vynuceném GC 326,0 → 343,6 → 343,6 → 343,5 MiB. Paměť GPU a workeru tím změřena není.
- Referenční snímky v docs/reference-1.8.8 (náměstí, nádraží a zámek). Zálohou ruční geometrie, korekcí a jejich zdrojových dat je úplný Git strom produkčního commitu f50062ca91e6b0171c517d64f1ed37b0a27077bd. Obnova bokem: git worktree add --detach ../letovice-reference f50062ca91e6b0171c517d64f1ed37b0a27077bd. Volitelný výřez OSM se uchovává samostatně v produkční cache; SHA-256 použitého rozbaleného JSON: 6b2b963c121ab41d21b53948d5f779a9ebd764e82b754fa8be472dd3bb825264.

- 1.8.9 WIP: src/my-location.js omezuje změny DOM při animaci bez pohybu kamery, při přímém výběru cíle uvolňuje sledování kamery a doplňuje režim do přístupného popisu značky. src/map.js posílá workeru pouze data používaná rendererem. src/app.js a README.md opravují zastaralý popis GPS. Geometrie ani vstupní data se neměnila. Následuje opakované měření, ověření této změny a vydání.
- Připraveny package.json a CHANGELOG.md pro 1.8.9 a regresní test zvolení jiného cíle, pozastavení, obnovy kamery a klidového snímku. Následuje npm test a produkční sestavení.
- 1.8.9: 238/238 testů, bez přeskočených. Produkční build s ověřením úplnosti výřezu a kontrolou ZIP prošel. Lokální mobilní Chromium: výběr nádraží vydržel další GPS hlášení, tlačítko obnovilo kameru. Všechny ikony, vyhledávací karta, podnabídka/Zpět a jízdní řád s 18 zastávkami a sloupci plán/odhad prošly bez výjimky stránky.
- První měření před/po je v docs/PERFORMANCE-1.8.9.md. Osm verzovaných datových prostředků při prvním načtení HTTP 200, po obnově všech osm HTTP 304. Další krok: dokončit delší běh, ověřit vykreslení při nedostupném workeru, porovnat render se shodnými vstupy a ověřit produkční nasazení.
- Dodatečný hraniční případ: při chybějící rychlosti, hlášení každou sekundu, pohybu 4 m/s a přesnosti 8 m nedokáže dvojice sousedních poloh rozlišit kolo od chodce. Upraven výpočet v src/my-location.js a přidán cílený test v tools/my-location.test.mjs. Krátká historie má nejvýše 16 vzorků, při novém sledování se zahazuje. Znovu spustit celou sadu a sestavení.
- Veřejná 1.8.8 navíc ověřena ve WebKitu 26.5 na Linuxu, dotykový profil 390×844. Simulované osobní GPS, tři režimy, kamera a návrat, panely, vyhledávací karta, podpora a jízdní řád prošly. Skutečný živý přenos IDS v 20:49 ukázal 3/3 spojů s GPS, +2 min a včas, detail měl 18 zastávek. Nativní Safari na fyzickém iPhonu zůstává neověřeno.
- Finální 1.8.9: 239/239 testů, build a archiv ZIP v pořádku, dotykový test dokončen bez výjimky. Párový test workeru a 185s provoz, cache i záložní vykreslení viz docs/PERFORMANCE-1.8.9.md. Následuje publikace na main, potvrzení Actions a veřejný test stejného vydání.

## 1.8.9 – zveřejněna; 1.9.0 – pracovní větev

17. 12. 2026: main i větev work/letovice-1.8.9 ukazují na 82032da7299022c955d0c7e2fd48f73ec2600aa4. [Actions #283](https://github.com/reklubomir-creator/letovice/actions/runs/49889602525) skončily úspěšně. GitHub Pages vrací verzi 1.8.9. S produkčním sestavením byla ověřena bajtová shoda index.html, app.js, style.css, worker.js, map.js, my-location.js a data/1.8.9/square.json. Dřívějších 239/239 testů zůstává podkladem tohoto vydání.

Cíl pracovní větve work/letovice-1.9.0 je georeference a struktura vrstev. Další krok je dopsat interaktivní kontrolu veřejné 1.8.9 a porovnat první oblast (Masarykovo náměstí) v DTM, ortofotu a stávajícím modelu. Použít lokální pilotní výřez 300 × 250 m v EPSG:5514. Zatím změněna pouze tato evidence.

Veřejná interaktivní přejímka 1.8.9 dokončena na přejímací URL v Chromiu 159 v dotykovém profilu 390×844. Simulované osobní GPS přešlo mezi třemi ikonami, kamera reagovala na posun, volbu nádraží, obnovení i návrat do mapy. Otevřeny panely OSM, spoje, informace, příspěvek a karta adresy. Návrat o úroveň fungoval. Bez nezachycených výjimek. Fyzický iPhone nebyl testován.
- 1.9.0 WIP: data/geometry/masarykovo-namesti.json a docs/GEOMETRY.md evidují výřez 300 × 250 m, DTM, ortofoto, výškopis a OSM. Dva konce parapetu a obrubník byly zkontrolovány vizuálním překryvem. Přesné datum leteckého snímku a licence pro redistribuci krajských vektorů nebyly potvrzeny. Další krok je datová vrstva ověřených polygonů a ochrana ručních korekcí při sestavení.
- Přidány data/geometry/surface-layers.json a tools/area-surfaces.mjs. Build slučuje kontrolované a ruční polygony podle stabilního ID, publikuje soubor GeoJSON a manifest zdrojů. Archiv obsahuje vstupní data, aplikace a stránka zdrojů vysvětlují změnu. Původní obrys náměstí pochází dál ze stejného zdrojového prstence. Další krok je otestovat prioritu ručních úprav, zachování geometrie, sestavení a nasazení.
- Přes veřejný výdej DMVS byly získány čtyři archivy ZPS obce Letovice k 30. 11. 2026 (DOP, KR, OPL, PB). Jejich kontrolní součty jsou v manifestu oblasti. Objemné krajské vektory nebyly přidány do aplikace. Ochrana dřívějšího obrysu náměstí a odmítnutí neúplných dat mají regresní testy. Verze, README a changelog jsou připraveny pro 1.9.0. Další krok je npm test, build, kontrola obrysu a prokliků a poté samostatné nasazení.
- Přejímka před vydáním 1.9.0: 241/241 testů prošlo, produkční sestavení s úplným výřezem OSM i kontrola ZIP uspěly. Chromium 159 vykreslilo náměstí, otevřelo adresní kartu, informace a oba verzované soubory (1 chráněný polygon, 1 manifest oblasti). Bez výjimky stránky. Následuje potvrzení Actions a veřejné stránky po nasazení.

## 1.9.2 – prioritní další krok: komplexní železniční doprava

- Priorita po dokončení rozpracovaného checkpointu: první nový blok je železnice. Nečekat na dokončení ostatních plánovaných funkcí. Pokud by číslo verze odporovalo skutečnému stavu větve, použít nejbližší volnou verzi a zachovat toto pořadí.
- Prověřit pokrytí aktuálního jízdního řádu 2027 pro celý průjezdný úsek Letovic v obou směrech, včetně spojů bez zastavení. Odstranit závislost rozpoznání železnice pouze na prefixu S/R; využít druh dopravy, kategorii, číslo vlaku a dopravce. Zahrnout EC, IC, Ex, RJ/rj a další skutečně vedené spoje, bez duplicit s IDS JMK.
- Zdroje: otevřená data CIS JŘ/CZPTT https://portal.cisjr.cz/pub/draha/celostatni/szdc/ a alternativní GTFS https://data.jr.ggu.cz/; prověřit dostupnost a podmínky živých údajů SŽ/GRAPP a řazení. Zpracovat pouze lokální výřez při buildu, nikoli velké celostátní archivy v prohlížeči nebo kontextu modelu. Respektovat kalendář, změny a odřeknutí.
- Podle ověřeného nasazení vytvořit odlišné modely a barvy souprav (kandidáti Moravia, InterPanter, klasické EC/IC, ComfortJet, Railjet, RegioJet a další). Délku a rozestupy vozů odvozovat od typu, nikoli jen linky. Skutečné řazení použít, pokud dostupné; jinak označit typový odhad. Nákladní vlaky bez dostupných dat označit jako simulované, nikoli živé spoje.
- Zachovat bezpečnou logiku kolejí, návěstidel, výhybek, přejezdů, plynulost a sledování spojů. Cílené testy průjezdů bez zastavení, deduplikace, různých délek souprav a výkonu. Stav: plán, nikoli implementace; verzi ověřit před zahájením. Dodržet úsporný režim a checkpointy.

## 1.9.3 – plán: sledování spoje veřejné dopravy

- V detailu autobusu nebo vlaku přidat tlačítko „Sledovat spoj“ a možnost „Ukončit sledování“ dostupnou i po zavření detailu.
- Kamera plynule sleduje vybrané vozidlo podle jeho aktuální vykreslované polohy; zachovává měřítko a natočení. Podporovat GPS i simulaci podle jízdního řádu, zdroj polohy jasně označit.
- Sledovaný spoj identifikovat stabilním identifikátorem jízdy, zvýraznit jemným obrysem a zobrazit linku, směr a dostupné zpoždění. Při ukončení jízdy nebo ztrátě spoje bezpečně ukončit sledování.
- Ruční posun mapy ukončí sledování. Sledování vlastní GPS a spoje jsou vzájemně výlučné; přepnutí nesmí způsobit konflikt kamery.
- Ověřit autobusy i vlaky, změny zdroje polohy, obnovu dat, ruční posun, přepínání GPS, mobilní i desktopové ovládání a plynulost. Spustit regresní testy, build, ověřit Actions a GitHub Pages. Zachovat průběžné checkpointy dle revize 2.1.
- Stav: požadavek uživatele z 17. 12. 2026, pouze plán; implementace, testy a nasazení dosud neprovedeny. Číslo 1.9.3 je plánované, před zahájením ověřit aktuální verzi.

## 1.9.4 – plán: filmový režim Letovice Live

- Přidat tlačítko ▶ pro filmový režim. Po aktivaci požádat o fullscreen, skrýt ovládací prvky, panely a informační překryvy; při nepodporovaném fullscreen využít celou dostupnou plochu prohlížeče.
- Kamera velmi pomalu a plynule projíždí nad městem, s pozvolnými změnami měřítka a natočení bez skoků. Využít náměstí, nádraží, zámek, sídliště a další části Letovic; trasy a přechody opakovat v nekonečné smyčce.
- Zachovat animace dopravy, chodců, počasí a denní doby. Optimalizovat dlouhodobý běh, nepřidávat zbytečné rendery a respektovat omezení zařízení.
- Filmový režim je výlučný se sledováním GPS a spoje. Ukončení Esc, dotykem nebo kliknutím; obnovit ovládání a předchozí stav kamery. Ošetřit také externí ukončení fullscreen.
- Ověřit desktop, mobilní prohlížeče, dlouhodobou plynulost, paměť, návrat ovládání a přechody kamery. Dodržet checkpointy, testy, build a ověření GitHub Pages dle revize 2.1.
- Stav: plánovaný požadavek uživatele, nikoli implementovaná funkce. Číslo 1.9.4 je návrh; před realizací ověřit aktuální verzi.

## 1.9.5 – plán: přirozený pohyb vlastní GPS v živé mapě

- Opravit uživatelem pozorované přepnutí auta na chodce při přibrzdění na křižovatce a následném rozjezdu. Použít časovou hysterezi, historii rychlosti, přesnost a potvrzení změny režimu; krátké zastavení nebo kolona zachovává režim vozidla. Umožnit skutečný přechod na chůzi po vystoupení, případně ruční volbu režimu.
- Oddělit přijaté GPS vzorky od vykreslované polohy. Interpolovat pohyb postavy/vozidla a kamery v animační smyčce, vyhlazovat směr a omezit extrapolaci při výpadku. Nezaměňovat odhad za skutečnou GPS polohu; ošetřit nepřesné skoky a návrat signálu.
- Vlastní polohu vykreslovat jako izometrické vozidlo, cyklistu či chodce ve stejném stylu, měřítku a hloubkovém řazení jako ostatní objekty mapy. Natáčení podle směru pohybu, při zastavení zachovat poslední spolehlivý směr. Přichycení k silnici pouze při dostatečné jistotě, bez přesunu na nesprávnou paralelní komunikaci či mimo skutečnou trasu.
- Vlastní vozidlo zapojit do lokální simulace dopravy: simulovaná auta před ním mohou přiměřeně zrychlit nebo uvolnit prostor v mezích pravidel provozu, aby se nepřekrývala. Neměnit živé polohy autobusů/vlaků, neporušovat semafory, přejezdy ani bezpečné rozestupy; při konfliktu upřednostnit věrnost GPS a bezpečnou vizuální korekci simulovaných aut. Vlastní GPS nesmí být řízena simulovaným provozem.
- Testovat přibrzdění a rozjezd, delší zastavení, vystoupení, chůzi, kolo, nepřesné a nepravidelné GPS vzorky, výpadek signálu, zatáčky, křižovatky, dohánění aut, překrývání objektů, všechny orientace a plynulost kamery. Ověřit souběh s režimy sledování spoje a Letovice Live, výkon a mobilní ovládání. Terénní ověření pouze bezpečně, nikoli ovládáním telefonu řidičem za jízdy.
- Dodržet průběžné checkpointy, regresní testy, build, Actions a přejímku GitHub Pages dle revize 2.1. Stav: požadavek uživatele, zatím pouze plán. Verze 1.9.5 je návrh, před realizací ověřit aktuální stav.

## 1.9.6 – plán: plynulost dopravy a vizuální detaily

- Opravit trhavé dohánění pomalejších vozidel: plynulá akcelerace/decelerace, předvídání rozestupů a stabilní cílová rychlost, bez oscilace stop/start. Použít časově nezávislou aktualizaci a interpolaci; zachovat pravidla křižovatek, přednosti, přejezdů a živé GPS spojů. Testovat různě rychlá vozidla, kolony, rozjezdy, nízké FPS a souběh s vlastní GPS z 1.9.5. Neopakovat celý historický audit.
- Opravit vykreslení nákladních vozidel: korby a uzavřené návěsy mají neprůhledné vnější plochy a správnou geometrii, bez nežádoucího průhledu dovnitř; u otevřených koreb respektovat jejich skutečný tvar, ne zobrazovat skrz stěny. Ověřit všechna natočení a hloubkové řazení.
- Vybrané větší kamiony projíždějící městem a speciální nákladní vozidla vybavit oranžovými majáky, nikoli všechny. Umístit na střechu, stabilní výběr vozidel, plynulé blikání a správné překrývání.
- Rozšířit paletu oblečení chodců, omezit převahu červené, stabilní barvy jednotlivých postav bez přebarvování mezi snímky.
- Cíleně prověřit uživatelem hlášený chybějící dům sousedící s poštou směrem k řece, v místě lékárny. Identifikovat skutečnou budovu podle ortofota, OSM/ČÚZK a dostupných fotografií; doplnit ověřený půdorys a vzhled, zachovat okolní ruční korekce. Neodhadovat adresu bez ověření.
- Stav: nové požadavky uživatele, zatím plán. Číslo 1.9.6 orientační, ověřit aktuální verzi. Dodržet úsporný režim z úvodu, cílené testy, checkpointy, build a ověření nasazení.

## Checkpoint 1.9.2 – adventní okénko 16 (17. 12. 2026)

- Výhradně import testovacího ZIP, kontrola adresního bodu Družstevní 865/8, obou dodaných snímků a UI. Fotografie zůstává provizorní. Klientské heslo pouze UI zábrana.
- 245/245 testů, místní build a Chromium desktop/mobil; kódový commit 23a764f6b7e236a6fce55c9c698a47f4b40c2eab, Actions #332 build/deploy success. Živé Pages Chromium mobil: chybná/správná hesla, mřížka, detail, oba snímky, vizuální přelet k domu, návrat, automatické odemčení se simulovanou půlnocí – OK; osm souborů byte-identických s místní sestavou. Etapa uzavřena. Pokračování jiných etap zakázáno do nového zadání.

## Checkpoint 1.9.3 – Družstevní a první fáze plynulosti

- Ruční korekce bodů 865/4 a 865/8, 6 beze změny, cíl adventního okénka 16 na 766.3, 165.5 m. Strict coverage, úsporné náhledy, interpolace 5° a zoomu. 248/248 testů, místní build; měření viz PERFORMANCE-1.9.3.md. Kódový commit 9fcc1e0bbd13a1d6f4b355d697a664f8ea13fde3, Actions #338 úspěch; živé Pages mobilní Chromium a 7 souborů bajtově shodných. Cíl okénka vizuálně správně na opraveném konci domu; emulace půlnoci prošla.

## Checkpoint 1.9.4 – národní železniční jízdní řád

- 49 variant CZPTT, k 17.12. 22 doplněných jízd, z toho 20 průjezdných. 250/250 testů, místní build a desktop/mobil Chromium pro rj 251. Zdroj a nepokryté údaje viz RAIL-1.9.4.md. Kódový commit bd686a34ba7f8f3848591e75e47b53508551b189, Actions #339 success, živé Pages mobilní Chromium a 6 souborů bajtově identických včetně traffic.json.

## Checkpoint 1.9.5 – sledování spoje

- Kamera sleduje vykreslovaný vlak/autobus, zachová zoom/natočení, režim je výlučný s vlastní GPS. 252/252 testů, místní build a Chromium desktop/mobil se simulovanou GPS a časem: vlak rj 251, autobus 10, pohyb kamery, ukončení. Kódový commit fa9dd64eeabed8a947c93f6fdaff44a91c64c393, Actions #340 success, živé Pages mobil a 7 souborů bajtově shodných.

## Checkpoint 1.9.6 – Letovice Live

- Cyklická filmová kamera, fullscreen a fallback, přesná obnova původní kamery/ovládání. 254/254 testů, místní build a přejímka desktop/mobile Chromium. Krátké měření PERFORMANCE-1.9.6.md, dlouhodobá paměť neověřena. Kódový commit 8211142405a4f493d3cec28f5620b5796b46b3b1, Actions #341 success a živé Pages mobil, šest shodných souborů.

## Checkpoint 1.9.7 – vlastní GPS

- Hystereze režimu, plynulé vykreslení a kamera, izometrický model a zdroj/přesnost, optické ztlumení simulovaných aut při jistém konfliktu. Bez snapování a změn skutečných jízd. 258/258 testů, místní build a syntetická GPS desktop/mobil Chromium. Nový pokyn AGENTS.md v commitu c329a2d: filmový runtime a tlačítko deaktivovány pro trhání na skutečném zařízení. Fyzické zařízení a reálný provoz neověřeny. Kódový commit 4330b4c6a829f1a8daefbdd7f368feefe93eb970, Actions #345 success, živé Pages mobil GPS/sledování bez Live, osm souborů shodných.

## Checkpoint 1.9.8 – doprava a cílené vizuální detaily

- Predikce rozestupů 4 Hz, kolizní kontrola každý krok, neprůhledné návěsy a korby, majáky, paleta chodců, lékárna 206/25. 264/264 testů a místní build; měření a omezení PERFORMANCE-1.9.8.md. Další 1.9.9 – cílený audit železničních staveb podle NEXT, nikoli prohlášení 2.0.0.

- Kódový commit 548558566dbcf7cad6d0ce788ba4d9d050292914, Actions #348 success. Desktop/mobil Chromium čtyři orientace lékárny, živé Pages mobil GPS, vypnuté Live, rj 251 sledování a ukončení; osm shodných souborů. ZTP SŽ z roku 2023 identifikují typ šestice přejezdů, nutná další přejímka skutečné polohy, konstrukce a stavu.

## 1.9.8.3 – ZUŠ

- Kódový commit 6b1076ea3cca9d5ec190a15e7e8038c6ffd030f1. 271/271 testů, build, den/noc ve 4 orientacích v místním rendereru, Actions #406 úspěšné, živé Pages 1.9.8.3 ověřeny v Chrome a čtyři soubory shodné s buildem. Půdorys OSM 113988539 a údaje o rekonstrukci [Cemix](https://www.cemix.cz/cs/Stavebnictvi/Podpora/Reference/Rekonstrukce-ZUS-Letovice). Rozměry přístavby odhadnuté. Ruční přejímka čeká.

## 1.9.8.4–1.9.8.5 – busta Václava Havla a GPS spojů

- Kódový commit a7ea6835965a1f1aec8749a2000510460d3f05b3. 273/273 testů, build, den/noc ve 4 orientacích v místním rendereru, Actions #407 úspěšné, kliknutí na bustu a GPS příjem na živých Pages ověřeny v Chrome, šest souborů shodných s buildem. Popisek GPS v 1.9.8.5 sjednocen s nastavením vykreslování, kód e941a778b38bd712226fbd09c2be1584d989c0bd. 273/273 testů, build, Actions #408 úspěšné, živé Pages 1.9.8.5 v Chrome: karta busty, panel s 20 s a živá GPS ověřeny, šest souborů shodných s buildem. Busta s klikacím detailem a zdroji, poloha potvrzena katalogem ÚSD AV ČR, natočení a rozměry stylizované podle fotografií. Vykreslovací odstup GPS IDS JMK 20 s místo 8 s. Zkoušky na nepravidelných hlášeních ověřily interpolaci, živá dlouhodobá plynulost čeká na ověření uživatelem.

## 1.9.8.6 – strom u busty Václava Havla

- Kódový commit 2fd694aee5757665938520024e338961f0b8b04d. 273/273 testů, build, místní den/noc ve 4 natočeních při šířce 390 px, Actions #409 úspěšné, živé Pages 1.9.8.6 ověřeny v Chrome včetně kliknutí na bustu, čtyři soubory shodné s buildem. Strom je při pohledu zepředu za bustou mírně vpravo. Sdílená poloha pro kreslení a překážky chodců, kontrola viditelnosti busty ve čtyřech základních natočeních. Podklad IMG_5942.webp (Mapy.com, panorama 29.5.2023) a IMG_5943.webp (mapa 1.9.8.5). Poloha a výška jsou odhadnuté. Ruční přejímka čeká.

## 1.9.9 – P6812 Sasina

- Kódový commit 9ec452bc4aa4ca14ef42749f95b63c4e312ab6b7. 274/274 testů, build, otevřené a zavřené závory ve 4 natočeních místně, Actions #410 úspěšné, živé Pages 1.9.9 ověřeny v Chrome, šest souborů shodných s buildem. OSM way 147025594 má při modelování dvě křížení ve vzdálenosti 6,8 m. Čtvrtá sestava vznikla druhým výpočtem západního příjezdu. Společný stav používá oba průjezdy vlaků a na průjezdné silniční trase první místo k zastavení. Počet ramen vychází z [issue #2](https://github.com/reklubomir-creator/letovice/issues/2) a [ZTP SŽ z roku 2023](https://smlouvy.gov.cz/smlouva/soubor/30540527/2149_2023_ZTP.pdf). Rozsah jižní závory podle [záběru z roku 2020](https://www.youtube.com/watch?v=hWhwr0epR3o) a šířky mapové vozovky. Přesné polohy, délky a současná zařízení bez místního měření nejsou potvrzené. Ruční přejímka čeká.

## 1.9.9.8 – západní závora P6812

- Kódový commit 434d63180cfaf7098d9086a9266f791a9bdc53f5. 274/274 testů, build, místní otevřený a zavřený stav ve čtyřech natočeních, Actions #446 úspěšné, živé Pages 1.9.9.8 ověřeny v Chrome, čtyři soubory shodné s buildem. Verze 1.9.9.7 (Actions #445) ponechávala po natočení západního ramene v mapě 0,42 m k protější hraně vozovky. 1.9.9.8 odvozuje délku od příčného průmětu ramene. Všechny tři závory v testu překryly šířku modelované vozovky a splnily odstup od vyhlazené geometrie kolejí i obrysu vozů. Vzhled čeká na uživatelskou přejímku.

## 1.9.9.9 – přejezdy U Zastávky a Tyršova

- Kódový commit 4c0f5f5de5b1ba3fdc4eabb9e58ac21f2c33de4b. 275/275 testů, build, místní otevřený a zavřený stav obou přejezdů ve čtyřech natočeních, Actions #447 úspěšné, oba přejezdy na Pages ověřeny v Chrome, pět souborů shodných s buildem. P6814 U Zastávky: dvě závory na společných stožárech, projektové délky 5,5 m a 6 m, přiřazení a polohy odhadnuty z panoramatu a mapové geometrie. P6815 Tyršova: dvojice kratších ramen u mostu, jedno delší na protějším příjezdu, sdružené výstražníky, dvojice hlav směrem k Tyršově a Halasově. Polohy a délky P6815 jsou modelové, červené svítilny na ramenech zachovány. Doprava zastavuje před závorami z obou směrů. Vzhled čeká na ruční přejímku.

## 1.9.10 – přehled vlaků mimo IDS JMK

- Kódový commit bed0167b4ee6cb1f5b3fb0733efe9d71da044a7c. 276/276 testů, build, Actions #448 úspěšné, šest souborů na Pages shodných s buildem. Chrome na Pages: seznam, odhad průjezdu RJ 1049, přesun mapy na vykreslený RJ 1049 při otevřeném detailu, návrat do filtru, příjezd a odjezd RJ 1053 bez mapové polohy před vjezdem.. Panel Vlaky a autobusy → Vlaky mimo IDS JMK: příštích 24 h pro železniční stanici Letovice, plánované příjezdy/odjezdy, odhad průjezdů z jízdního řádu, číslo, kategorie, směr a dopravce. Detail vykresleného spoje zároveň posune mapu k poloze podle plánu. Stávající deduplikace a kalendář CZPTT/IDS JMK, 20 s u GPS IDS JMK. Bez ověřeného veřejného zdroje jízd nákladních vlaků a bez integrace GRAPP. Uživatelská přejímka otevřená.

## 1.9.11 – plynulost GPS spojů

- Kódový commit c4ac56845e21b3a8fad441c7df999f324527037c. 279/279 testů a build. Actions #449 nasadily aplikaci, první volitelná mobilní kontrola skončila na očekávaném odstínu tmavého režimu. Opravný commit kontroly 35a2bed0c20168b5f8512aacef094f535d83c15f ověřuje oba motivy, Actions #450 úspěšné včetně mobilní kontroly v Chrome (353 × 628, živý příjem GPS, jízdní řád bez přetečení). Živé Pages 1.9.11 v Chrome: příjem IDS JMK, údaj 20 s a posun mapy, čtyři soubory shodné s buildem. Při ručním ověření nebyla poloha přiřazena ke zobrazenému spoji, pohyb konkrétního spoje na iPhonu čeká na přejímku. GPS spojů IDS JMK: historie hlášení pro 20sekundový odstup, výběr dvojice podle vykreslovaného času, omezení šumu a skoků podle směru a rychlosti. Syntetický scénář nepravidelných hlášení při stání: největší odchylka na vzorcích po 0,25 s 100,5 m → 0 m. Ověřen plynulý přechod při výpadku, omezená historie a výměna vozidla. Čas a zpoždění hlášení beze změny. Nákladní vlaky zařazeny na rok 2027 dle pokynu uživatele. Před publikací ověřit dostupný zdroj s možností zveřejnění a odlišit plán, hlášenou polohu a simulaci.

## 1.9.12 – import adventních okének bez Work

- Kódový commit 0c270ba7a2bb5972c99ffb94e55d1e546b5cbb6a. 279/279 testů a build, Actions #451 úspěšné. Místní end-to-end ověření: čtení CSV/XLSX, JPEG/PNG/HEIC, kontrola bez zápisu, import v izolované kopii, odmítnutí chybějících fotografií, duplicitního dne, nesprávné adresy a nebezpečné cesty; EXIF odstraněn a nepoužité soubory vyloučeny z Pages i zdrojového ZIPu. V Chrome zobrazen vstup do kalendáře, pět souborů nasazené verze 1.9.12 včetně fotky a nápovědy dne 16 shodných s buildem. Import bez Work: jeden ZIP s CSV nebo XLSX a fotkami, stačí sloupce den/adresa a názvy podle čísla dne. npm run import:okna -- okna.zip provede kontrolu a vypíše souhrn, --apply zapisuje místní data. Ověření jednoznačné adresy proti mapě, otočení a zmenšení fotek na 1600 px, odstranění metadat, zachování nedodaných dnů a dřívější nápovědy u téže adresy. Ověřeno na zkušebních datech, produkční vstup zůstává jediný publikovaný den 16.

- 18.12.2026 | 1.9.12.1 | 5a9abd5 | P6816 společné stožáry, ramena 6 a 6,5 m, strany a polohy odhadnuty. 279 testů, build, renderer 4×2, Actions #452 a čtyři soubory Pages ověřeny. Čeká na snímek a přejímku. Historie vstupních dokumentů v de819e8.

- 18.12.2026 | audit P6816 na 1.9.12.1 | Ortofoto ČÚZK a obě přiřazení délek zkontrolovány. Minimální modelový odstup 2,67 m, po záměně 2,64 m. Skutečné strany a čepy vyžadují další podklad, viz NEXT. Kód a nasazení beze změny.

- P6816 | Mapy.com 16. 8. 2016 – jeden příjezd, sklopená závora přes vozovku. Opačný pohled není k dispozici. Model 1.9.12.1 beze změny.

- 18.12.2026 | audit P6817 Stvolová | 1.9.12.1 | e17f40b | dva vlaky na sousedních kolejích, oba příjezdy, 280/280, build, renderer 4×2. Actions #453 úspěšné, pět souborů Pages shodných s buildem. Délky 3,5 m modelové. Geometrie beze změny.

- 18.12.2026 | 1.9.12.2 | 4694f7e | P6818, odhad délek podle šířky a úhlu příjezdů. 281/281, build, Chromium 4×2, Actions #455 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | 1.9.12.3 | 6bca3c7 | P6819, OSM 3476687113 a 3476687114, délky odhadnuty na 4,05 m. 282/282, build, Chromium 4×2, Actions #456 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | 1.9.12.4 | be68159 | P6820, OSM 2817509751 a 2817509752, model 5,96 a 5,95 m, posun SV o 4 m kvůli 261121133. 283/283, build, Chromium 4×2, Actions #457 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | 1.9.12.5 | 38df384 | P6821, OSM 2817509759 a 2817509760, model 5,95 a 6,15 m, tři hlavy dle SŽ, umístění dvojice odhadnuto. 284/284, build, Chromium 4×2, Actions #458 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | 1.9.12.6 | 5a036ff | P6822, OSM 25770933 a 2817509777, obě ramena 4,05 m, západní před zatáčkou 14,5 m po silnici od středu (odhady). 285/285, build, Chromium 4×2, Actions #459 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | 1.9.12.7 | 29f7072 | P6813, OSM 1602219891 a 2784435153, odhady SV 5,70 m, JZ 5,96 m. 286/286, build, Chromium 4×2, Actions #460 úspěšné, pět souborů Pages shodných s buildem. Ruční přejímka čeká.

- 18.12.2026 | audit 1.9.12.7 | 9df2556 | docs/RAIL-INVENTORY.md a tools/rail-inventory.mjs. 15 skupin mostů, 11 přejezdů, 3 nejasná místa. Aplikace beze změny. 286/286 a build, Actions #461 úspěšné, soupis i čtyři soubory Pages ověřeny.

- 18.12.2026 | 1.9.12.8 | ba1cb03 | Svitava, odstraněn propad kolejí asi 1,8 m v modelu, sjednocení mostovky a napojení na náspy. 287/287, build, Chromium 4×3, Actions #462 úspěšné, šest souborů Pages shodných s buildem. Ruční přejímka čeká.

- Křetínka 8ec4b99 | 288/288, build, Chromium 4×3. Na 5916d6c oba testy mostů prošly, Actions #466 úspěšné, pět souborů Pages shodných s buildem.

- Advent 1.9.13 – ověřeny limity Workers Free, veřejný repozitář a konfigurace radaru. Čeká na ověření přístupu k účtu dle AGENTS.md. Bez změny aplikace 1.9.12.12.

- Advent | e6d5d15 | oddělený Worker pro ověření vlastníka, bez zápisu, pouze mock OAuth. 290 testů, build a Wrangler dry-run. Actions #467 úspěšné, tři soubory Pages včetně okének shodné s buildem. Čeká na adresu Workeru.
