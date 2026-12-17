# Přejímka plynulosti 1.9.3

17. 12. 2026, místní Linux / headless Chromium 159, emulovaný desktop 1366×768 a mobil 390×844, DPR 1, bez externích GPS a počasí, cache regionálního OSM. Srovnání stejného scénáře 118 requestAnimationFrame vzorků: opakovaný obousměrný posun, zoom tam a zpět, šest kroků po 5° a ustálení. Časy závisí na zatížení a denní aktivitě; nejsou zárukou stejného FPS na iPhonu.

| Metrika | Desktop 1.9.2 | Desktop 1.9.3 | Mobil 1.9.2 | Mobil 1.9.3 |
|---|---:|---:|---:|---:|
| Plné šedé výplně plátna během navigace | 14 | 0 | 21 | 0 |
| Odhad průměrných rAF FPS | 22 | 28 | 26 | 30 |
| p95 mezery rAF [ms] | 317 | 283 | 250 | 250 |
| Poslední plný render [ms] | 640 | 502 | 418 | 315 |
| Vzorky bez plného cílového výřezu | 65 | 81 | 51 | 90 |
| Počet frontovaných objektů silničního vykreslování na konci | 517 | 50 | 500 | 32 |

Diagnóza: dřívější sceneWaiting tolerovalo neúplný výřez; redraw jej vyplnil šedou barvou. Přísná kontrola pokrytí uchovává poslední zcela vykreslený snímek. Při pohybu menší náhledy s rezervou a odhadem posunu, nejvýše jeden render v běhu, zastaralé výsledky zahazovány, podklad i hloubkový buffer používají stejnou kameru. Po ustálení plná kvalita. Easing a akumulace kroků desktopového otáčení 5°, zoom s kotvou. Nedochází k vykreslování celé scény jen kvůli čekání na worker. Vozidla mimo obraz zůstávají ve fyzice a kolizích, vypouštějí se jen kreslicí volání.

Kompromis: během rychlých změn může krátce zůstat poslední úplný snímek (více čekání na cílový výřez, méně prázdných ploch). FPS živých efektů není totožné s rAF FPS a zůstává zařízení/zátěž závislé; měření ještě neprokazuje plynulých 60 FPS. Další výkonové ladění řešit před dlouhodobým cílem 2.0.0, bez vydávání odhadů za měření.
