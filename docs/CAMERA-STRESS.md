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
