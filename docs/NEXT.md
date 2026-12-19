# Checkpoint 19.12.2026 – 1.9.14.29

- Po načtení se pěší grafy dopočítávají v krátkých dávkách; dopravní trasy se nemapují předčasně. [Měření](STARTUP-MOTION.md).

- Dva protější domy u přechodu 1097/3 a 1098/3a: oblý štít, vikýře, průčelí a podélná zálivová stání bez zásahu do chodníku.

- Okénka: veřejně 24. 12. 2026 od 12:00 českého času; do té doby informace a funkční vstup heslem. Správa beze změny.

- U pekárny jsou šikmá stání, před Lotexem už mapa nepředstírá podélná stání. Řetězy jen na hlavních průčelích této řady domů.

- Sdílení: vánoční stromek jako ikona kompaktního náhledu; po Vánocích se k podobě mapy a znaku města teprve vrátit. Bez automatického přepnutí.

- Holá adresa mapy vrací pohled na náměstí; sdílené odkazy nadále vedou na své místo.

- Betlém: obě poloviny střechy se kreslí podle hloubky; poloha, prostorový tvar a zimní vzhled beze změny.

- Náměstí od kebabu na východ: ověřený dům 679/8 vedle zachované pekárny. Následoval Lotex 148/6 u přechodu. Po protějším bloku 1097/3 a 1098/3a navazuje zdobený dům 216/7. Před další prací ověř jeho vchody a okolní parkování. [Podklady a kontrola](SQUARE-FACADES.md).

- Další přesný krok: při dlouhém otáčení změřit zvlášť čas workeru a čekání od hotového náhledu po zobrazení; při testu podklad stál až 1,52 s. [Měření](CAMERA-STRESS.md).

- Opraven chybný zákryt chodců před terminálem a dalšími fasádami v reliéfu. [Příčina a kontrola](STATION-WALKS.md).

- Plynulost: první náhled konečného úhlu se připravuje dřív; [porovnání a další krok](CAMERA-STRESS.md).

- Pěší napojení u nádraží a zákryt přístřešků ověřen vůči půdorysům a jízdním pruhům. [Podklady](STATION-WALKS.md).

- Čtyři označníky u ZUŠ jsou těsně za obrubníkem. Stanoviště 05 a jízdní řády beze změny.

- Jižní chodník od viaduktu po ZUŠ sleduje průběžný obrubník a zaoblení do Tyršovy. Viz [zdroje](ELP.md).

- Odbavovací budova autobusového terminálu podle [fotek DOPAZ](BUS-TERMINAL-BUILDING.md). Železniční budova beze změny.

- U ZUŠ se chodník lokálně rozšiřuje pod ELP. Osa autobusu, označníky a parkování beze změny.

- U ZUŠ a na vlakovém nádraží jsou klikací ELPy s autobusovými odjezdy a odděleným plánem/odhadem. Náměstí v noci vrhá červené světlo na fasádu. Východní čekárna na Družstevní je ze severu průchozí. [Podklady a omezení](ELP.md).

- Náměstí, první dům: přízemní nároží Masarykovo náměstí 150/12. Pod společnou střechou lososová výloha a krémová část. Sousední pekárna a schválené fasády beze změny.

- Autobusové zastávky: první ověřená skupina označníků a přístřešků podle panoramat. Jízdní řády a trasy beze změny. [Zdroje a pokrytí](BUS-STOP-DESIGN.md).

- Busta Václava Havla a zimní parčík podle fotografií z roku 2026 a ortofota: zachovaný GPS bod, směr k Tyršově, pět kamenných pásů a kládové lavičky.

- Dohledaná dětská hřiště v Letovicích a místních částech jsou vyhledatelná a mají zdroj v kartě. Nejasný přístup a zaměněné staré body jsou popsány v [inventáři](PLAYGROUNDS.md).

- Družstevní 904/2 má podle snímků z ulice ručně modelovanou fasádu, východní vstup a nízkou zasněženou střechu s atikami; sousední blok 865 je beze změny.

- Školní zahrady, záhon i kurty používají sněhovou paletu mapy; zasněžené jsou také střechy herních domků. Polohy prvků se nemění.

- Před veřejným sdílením jsme doplnili zahrady MŠ, sportovní areál ZŠ, ocelové Medvědy před ZŠ a zahradu u domova mládeže SŠ. [Doklady a omezení](SCHOOL-GROUNDS.md).

- Z rozpisu: [kombinovaný zátěžový test kamery](CAMERA-STRESS.md) zaznamenal v místním Chromium prodlevy při rychlém střídání úkonů, ale žádný neúplně vykreslený podklad.

- Otáčení: po ustálení úhlu rychlý náhled před ostrým vykreslením, bez změny kroku šipek či středu.

- Lampy mají stylizované polohy jen na doložených úsecích; přesné body OSM a náměstí zůstávají. [Metoda a zdroje](PUBLIC-LIGHTING.md).

- Ve správě domény je ověřené HTTPS a přesměrování z HTTP na letovice.lubarek.cz.

- Rychlý posun myší předkresluje terén podle aktuální rychlosti a času vykreslení; dotyková gesta zůstávají.

- Nová okénka: fotografie okénka a pod ní samostatný snímek nápovědy podle č. 16. Stávající č. 16 je beze změny.

- Načítání mapy 5916d6c, Actions #464–466 úspěšné. Místní build a pět souborů Pages včetně bridge.js shodných. Ruční přejímka čeká.
- Křetínka 1.9.12.9 (8ec4b99) zachována. 288/288, build a Actions #463 prošly. Místní Chromium – vůz u obou opěr a uprostřed ve čtyřech natočeních. Oba testy říčních mostů prošly i na 1.9.12.12. Výška odhadnuta podle břehů.
- Worker `letovice-advent`: GitHub OAuth správce, D1 pro soukromé návrhy a výslovně zveřejněné kopie. Administrace je na samostatném původu Workeru; z nastavení mapy vede odkaz.
- Mapa načítá jen seznam zveřejněných okének při otevření kalendáře. Při výpadku zůstává fungovat dosavadní statický kalendář i import ZIPu. Po stažení online verze se případné statické okénko opět použije.
- Správa je bez placeného tarifu; limity a obsluha viz [návod](ADVENT-ADMIN.md). V tomto vydání neměnit Radar ani DNS.
- ČÚZK potvrdil most 340440972/340441004, nikoli účel otvoru; geometrie beze změny. Potoky 1282706904 a 81926043 jsou dle [soupisu](RAIL-INVENTORY.md) zakryté v doložené délce. Lampy: [audit zdrojů](PUBLIC-LIGHTING.md) hotov; OSM jen jeden bod v ověřeném výřezu, veřejná soutěž obsahuje mapu úseků, ne přesné polohy. Uživatel schválil odhad na doložených úsecích; další rozšíření vyžaduje doložené podklady.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. STOP.
