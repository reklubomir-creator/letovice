# Kontrola kombinované navigace – 19. 12. 2026

Rozpis 1.9.3 / plynulost do 2.0.0, základní sestavení 1.9.14.9. Dva postupné běhy v desktopovém Chromium 1440 × 900, se softwarovým vykreslením a lokálním serverem. Na centru Letovic: 36 bodů tažení myší, střídání kolečka pro zoom a Shift+kolečka pro rotaci, poslední rotace po uvolnění myši. Bez externích dat, efektů počasí a animace vozidel. Druhý běh začal na větším zoomu, takže nejde o srovnání před a po.

| Scénář | RAF / s | Překreslení podkladu / s během vstupu | Nejdelší mezera podkladu | Neúplný vykreslený podklad |
| --- | ---: | ---: | ---: | ---: |
| 1 (zoom 10 → 13,61) | 31,4 | 4,0 | 896 ms | 0 |
| 2 (zoom 13,61 → 18,52) | 35,4 | 4,4 | 937 ms | 0 |

Po posledním vstupu dorazil první náhled na konečném úhlu po 1 292 ms a 315 ms. Ve druhém běhu ostrý obraz přišel po 1 406 ms; první běh ostrý obraz nedodal do konce 1,6s měřicího okna. Jde o čas odpovědi vykreslovacího workeru, ne sám o potvrzení, kdy uživatel obraz přesně uvidí. Podklad zachovává pokrytí, ale při rychlém střídání operací může citelně zůstat na starém úplném snímku. Údaj o překreslení není snímková frekvence celé aplikace.

Další krok: změřit, kolikrát se v krátké sérii dokončí náhled zastaralého úhlu, a proti stejnému vstupu vyzkoušet jednodušší nebo časněji vyžádaný náhled. Neměnit přesný konečný úhel, čitelnost ani hloubkové řazení bez porovnání. Jednotkové testy kamery 9/9. Bez tvrzení o ruční přejímce na iPhonu.
