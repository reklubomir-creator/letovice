# Aktuální checkpoint – 17. 12. 2026

- 1.9.6: Letovice Live (▶), okružní přelet, plynulé změny zoomu a natočení, stav kamery a nastavení obnoven po ukončení. Fullscreen nebo fallback; vlastní GPS i spoj pozastaveny. Zachována atribuce, animace a denní režim. Viz PERFORMANCE-1.9.6.md.
- 254/254 testů a místní build. Chromium desktop 1366×768 fullscreen a mobil 390×844 s odmítnutým fullscreen: pohyb, skrytí/obnova UI a přesná obnova kamery, ukončení externím fullscreen/dotykem. 24s měření rAF ~57,5/60,6 FPS; čekání 49/1380 a 15/1455 snímků, FPS animací nejsou totéž. Dlouhodobá paměť a fyzický iPhone neověřeny. Kódový commit 8211142405a4f493d3cec28f5620b5796b46b3b1, Actions #341 (50010857414) success; živé Pages mobil: film, skrytí ovládání, dotyk a obnova OK; šest souborů bajtově shodných.
- 1.9.5 bezpečný checkpoint: kódový commit fa9dd64eeabed8a947c93f6fdaff44a91c64c393, Actions #340 success a mobilní Pages; sledování spoje a výlučnost vlastní GPS.
- 1.9.4 národní železnice Actions #339; RAIL-1.9.4.md (skutečná kolej, řazení, živá GPS SŽ a úplné pokrytí neověřené). Družstevní 865/4 ↔ 865/8, 6 beze změny a advent 16 opraven v 1.9.3; PERFORMANCE-1.9.3.md.
- Další po přejímce: vylepšení vlastní GPS 1.9.7 podle ROADMAP, pak doprava/vizuální detaily 1.9.8 a cílové 2.0.0. Plynulost hlavní technická priorita; přetrvávající čekání při změně úhlu a dlouhodobý běh otevřené.

## Přednostní změna 17.12.2026 – pozastavit Letovice Live
Uživatel odmítl filmový přelet 1.9.6 kvůli trhání a nestíhajícímu vykreslování. V nejbližší verzi skrýt/odstranit tlačítko ▶ a deaktivovat automatický filmový režim včetně jeho aktivace jinými cestami. Zachovat běžné animace dopravy, GPS, sledování spojů a ostatní funkce. Kód Live lze ponechat neaktivní pro pozdější návrat, pouze po výslovném schválení uživatele a prokázané plynulosti. Ověřit regresní testy, build a Pages. Nevracet celou verzi 1.9.6. Pokračovat ostatními etapami, plynulost nejvyšší priorita.
