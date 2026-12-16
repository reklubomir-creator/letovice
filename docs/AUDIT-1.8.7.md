# Kontrola mapy 1.8.7

Předchozí kontrola obsahovala 104 vykreslení. Zopakováno 16. 12. 2026 v produkčním rendereru na lokálním sestavení s úplným výřezem OSM z 15. 12. 2026 21:21 UTC. Chromium 158, 460 × 270 px, čtyři čtvrtotáčky pro každou z 19 částí z vyhledávacího indexu a pro nádraží, podjezd Meziříčko, školu, Českou, sběrný dvůr, PENNY a Tyršovu. Všechny pohledy se vykreslily. Kontrola statické vrstvy je doplněna samostatnými testy parkování, mostů, hloubkových masek, hřišť a průjezdu dvorem.

## Geometrie

Po sestavení spusťte `python3 tools/map-audit.py vysledek.json` s Pythonem a Shapely 2. Kontrola používá stejné atributy vrstev jako renderer. U 7 232 budov a 3 221 linií zaznamenala 115 mostních úseků, 309 křížení sledovaných kategorií, 12 železničních přejezdů a 44 propustků. Mostní úseky mohou patřit jedné konstrukci.

| Budova | Cesta | Délka průniku osy | Vyhodnocení |
|---|---|---:|---|
| 55935891 | -55935891 | 5,92 m | Ručně zakreslený průchod školou, zachován. |
| 55935891 | 437501985 | 0,36 m | Krátký překryv pěší cesty u školy. Přesná hrana vyžaduje georeferencovaný podklad. |
| 283440818 | 283440831 | 0,16 m | Schody u kryté Fortny. Zachováno. |

Stejné tři dvojice obsahoval dřívější audit. Žádná osa silnice ani koleje nepronikla do budovy o více než 0,1 m. Samostatný výstup widthCandidates obsahuje 374 překryvů nominálního okraje cesty nad 0,25 m. Zahrnuje odhadnuté šířky před lokálním ořezem v rendereru. Přesahy ponecháváme k porovnání s DTM a ortofotem v etapách 1.9.x. Odhadované výšky mostů a umístění RE-USE zůstávají otevřené. Geometrii ulic ani budov tato etapa neposunula.
