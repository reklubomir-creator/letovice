# Kontrola kombinované navigace – 19. 12. 2026

Rozpis 1.9.3 / plynulost do 2.0.0, základní sestavení 1.9.14.9. Dva postupné běhy v desktopovém Chromium 1440 × 900, se softwarovým vykreslením a lokálním serverem. Na centru Letovic: 36 bodů tažení myší, střídání kolečka pro zoom a Shift+kolečka pro rotaci, poslední rotace po uvolnění myši. Bez externích dat, efektů počasí a animace vozidel. Druhý běh začal na větším zoomu, takže nejde o srovnání před a po.

| Scénář | RAF / s | Překreslení podkladu / s během vstupu | Nejdelší mezera podkladu | Neúplný vykreslený podklad |
| --- | ---: | ---: | ---: | ---: |
| 1 (zoom 10 → 13,61) | 31,4 | 4,0 | 896 ms | 0 |
| 2 (zoom 13,61 → 18,52) | 35,4 | 4,4 | 937 ms | 0 |

Po posledním vstupu dorazil první náhled na konečném úhlu po 1 292 ms a 315 ms. Ve druhém běhu ostrý obraz přišel po 1 406 ms; první běh ostrý obraz nedodal do konce 1,6s měřicího okna. Jde o čas odpovědi vykreslovacího workeru, ne sám o potvrzení, kdy uživatel obraz přesně uvidí. Podklad zachovává pokrytí, ale při rychlém střídání operací může citelně zůstat na starém úplném snímku. Údaj o překreslení není snímková frekvence celé aplikace.

Další krok: změřit, kolikrát se v krátké sérii dokončí náhled zastaralého úhlu, a proti stejnému vstupu vyzkoušet jednodušší nebo časněji vyžádaný náhled. Neměnit přesný konečný úhel, čitelnost ani hloubkové řazení bez porovnání. Jednotkové testy kamery 9/9. Bez tvrzení o ruční přejímce na iPhonu.

## 1.9.14.19 – předstih náhledu cílového úhlu

Desktop při doběhnutí otáčení požádá worker s omezeným předstihem o náhled cíle. Ukáže ho až při shodě úhlu, pokrytí celého výřezu a režimu. Při dalším povelu starý cíl zahodí; může uchovat nejvýš jeden připravený náhled. Poté vykreslí ostrý snímek. Krok 5°, těžiště otáčení a dotyková větev se nemění.

A/B proti aktuální 1.9.14.18: lokální desktop Chromium 1440 × 900, softwarový renderer, zoom 10 nad náměstím, bez externí dopravy. Čtyři běhy na verzi, osm Shift+kolečko povelů po 72 ms (jeden opačným směrem), stejný výsledek +30° ve všech osmi bězích. Časy níže jsou odezvy workeru od posledního vstupu, nikoli doba skutečné prezentace nebo FPS.

| Metrika | 1.9.14.18 | 1.9.14.19 |
| --- | ---: | ---: |
| První náhled cílového úhlu, medián | 427 ms | 189 ms |
| Ostrý snímek, medián | 1 047 ms | 765 ms |
| Počet zastaralých náhledů po posledním povelu, součet | 11 | 4 |
| Neúplný vykreslený podklad, součet | 0 | 0 |

Kombinované tažení, zoom a Shift+otáčení také bez neúplných snímků (3 běhy na verzi a velikost 1440 × 900 / 390 × 844); konečné úhly se mírně liší, nepoužívat jako přesný výkonový A/B test. Bez měření na fyzickém iPhonu. Další krok: změřit delší podržení rotační šipky a střídání směru při zapnuté animaci dopravy; teprve podle výsledku upravovat cenu průběžného náhledu.


## 1.9.14.20 – delší otáčení s dopravou po opravě chodců

Lokální desktop Chromium 1440 × 900, softwarový renderer, zoom 10 nad náměstím. Simulace načetla místní dopravní data (226–231 silničních vozidel ve výpočetní frontě podle scénáře, ne počet vozidel na obrazovce); externí živá GPS se neměřila. Tři běhy na scénář. Držení rotační šipky přibližně 2,9 s; test změn střídal levou a pravou šipku po 0,95 / 0,9 / 0,5 / 0,38 s. Nejde o porovnání verzí.

| Scénář | Nejdelší mezera podkladu během každého běhu | Odezva prvního náhledu po uvolnění | Neúplné snímky |
| --- | ---: | ---: | ---: |
| Držení šipky | 1 002–1 517 ms | 103–522 ms | 0 |
| Změny směru | 509–737 ms | 292–421 ms | 0 |

Animační smyčka přitom měla 49–60 volání za sekundu; tento údaj neznamená stejně plynulý podklad. Další krok: změřit zvlášť čas renderu workeru a prodlevu mezi hotovým náhledem a jeho použitím. Dlouhé držení je nejhorší scénář; žádný nový výkonový zásah se tímto měřením nenasazuje.

## 1.9.14.99 – držení rotační šipky, srovnání s 1.9.14.98

Lokální desktop Chromium 1440 × 900, softwarové vykreslení, náměstí při zoomu 10, denní režim se zapnutými animacemi a místní simulovanou dopravou; požadavky mimo místní server byly blokovány. Tři čerstvé relace na scénář a verzi: držení přibližně 2,9 s; střídání šipek 950 / 900 / 500 / 380 ms. Zachyceno odeslání úlohy, čas renderu měřený workerem, doručení odpovědi a první vykreslení její bitmapy do podkladového plátna. Nebyl měřen moment fyzického zobrazení na displeji.

| Scénář | Nejdelší mezera podkladu během vstupu (medián ze tří / maximum) | Render zobrazeného náhledu (medián) | Doručení → vykreslení zobrazeného náhledu (maximum) | Ostrý snímek po uvolnění (medián) | Nezobrazené koncové náhledy (součet) | Neúplný podklad |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Držení .98 | 1055 / 1173 ms | 127 ms | 13 ms | 565 ms | 27 | 0 |
| Držení .99 | 300 / 325 ms | 136 ms | 5 ms | 592 ms | 3 | 0 |
| Změny směru .98 | 468 / 1256 ms | 125 ms | 68 ms | 699 ms | 15 | 0 |
| Změny směru .99 | 375 / 516 ms | 128 ms | 60 ms | 753 ms | 7 | 0 |

Při delším držení byl na vině hlavně předstih koncových náhledů: worker je dokončil, ale mezitím šipka naplánovala jiný úhel. Jen při opakovaném držení šipky se proto zpracovává průběžný úhel. Po uvolnění zůstává předstih cíle, pokud do něj kamera ještě dobíhá. Krok 5°, střed, zoom, držení posledního úplného podkladu, přesné zakončení a vstup kolečkem/dotykem se nemění. Při střídání směru se konečný úhel podle počtu registrovaných opakování lišil, nejde o srovnání identických úhlů.

V držení všechny běhy skončily na 250°; ostrost po uvolnění není rychlejší v každém běhu, hlavní zlepšení je během držení. Na fyzickém iPhonu neměřeno.

## 1.9.14.100 – kombinované gesto v emulaci telefonu

Lokální Chromium v režimu mobilu (390 × 844 CSS px, emulovaný DPR 3, plátno s interním poměrem 1, softwarové vykreslení). Tři čerstvé relace na verzi: nad náměstím při zoomu 10 nejprve 12 kroků posunu jedním prstem, poté 27 kroků souběžného posunu dvěma prsty, roztažení na 1,5násobek a natočení o 36°. Měřeno při denním světle a lokálních animacích dopravy, bez živých dat. Před nasazením bylo měření .99 zopakováno bez souběžného běhu testovací sady; tabulka používá tento kontrolní běh. V časech jde o první kresbu do podkladového plátna, ne fyzickou prezentaci na displeji.

| Verze | Medián nejdelší prodlevy během gesta / nejhorší běh | Čas vykreslení použitého náhledu (medián běhů) | Pixely v náhledu (medián běhů) | První náhled / ostrý záběr po uvolnění (medián) | Snímky s nepokrytým okrajem |
| --- | ---: | ---: | ---: | ---: | ---: |
| .99 | 190 / 234 ms | 108 ms | 222464 | 124 / 273 ms | 0 |
| .100 | 170 / 186 ms | 73 ms | 183330 | 120 / 264 ms | 0 |

Při aktivní rotaci dvěma prsty zmenšen pouze přesah průběžného náhledu (1,13× místo 1,38×/1,42×). Geometrie, škála náhledu, hloubkové řazení, hustota ostrého snímku, drag, samostatný zoom a desktop se nemění. Odpadá část mimo výřez, kterou náhled jiného úhlu nemůže znovu použít. Běhy skončily se shodným středem, zoomem 15 a zobrazeným úhlem 36°. Vizuální porovnání konečného záběru bez změn mimo přirozeně plynoucí dopravu. Nejde o měření výkonu fyzického iPhonu ani Safari.
