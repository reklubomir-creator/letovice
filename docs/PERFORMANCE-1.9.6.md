# Letovice Live 1.9.6 – cílené měření

Emulace Chromium na stejném vývojovém hostu, 17.12.2026 12:40:29 Europe/Prague, externí data blokována. Kamera filmového režimu čeká na pokrytí při změně úhlu, nikoli fronta renderů. 18s úvodní přechod a následně 38s segmenty s jemným natočením po 0,5°. Při pomalém zařízení se film zpomaluje namísto přeskočení nedokončeného výřezu. Přesná obnova kamery po ukončení.

| Rozměr | rAF za 24s | čekající rAF | odhad rAF FPS | poslední render | efekt animace (EMA) | cílový FPS animací |
|---|---:|---:|---:|---:|---:|---:|
| 1366×768 fullscreen | 1380 | 49 | 57,5 | 617 ms | 9,5 ms | 30 |
| 390×844 bez fullscreen | 1455 | 15 | 60,6 | 174 ms | 8 ms | 60 |

Po dobu testu se změnila poloha, zoom a úhel (desktop 0,5°, mobil 1°); ovládání se obnovilo, kamera u/v/q/z shodná s původní. Desktop ukončen externí změnou fullscreen, mobil dotykem. Vstupní GPS a počasí v testu nenahrazují fyzické zařízení. Odhad rAF je obnovovací rytmus prohlížeče, nikoli počet skutečně překreslených kompletních animací. Čekající rAF znamená držený poslední kompletní výřez. Paměťový údaj nebyl v headless prohlížeči dostupný, test má jen 24 s, nikoli celou smyčku živě; spojitost smyčky ověřena jednotkově. Neprokazuje dlouhodobou stabilitu ani 60 FPS na fyzickém iPhonu.
