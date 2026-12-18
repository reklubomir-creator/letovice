# Checkpoint 18.12.2026 – 1.9.12.6

- Kód 5a036ff0f0f9546474a96a18f9241454fd2aa73a, základ 1.9.12. Místně 285/285 a build. Actions #459 úspěšné, pět souborů Pages shodných s buildem.
- P6822 – úplné závory dle OSM [25770933](https://www.openstreetmap.org/node/25770933) a [2817509777](https://www.openstreetmap.org/node/2817509777). [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.53105,49.61278,16.53179,49.61334&bboxSR=4326&imageSR=3857&size=540,630&format=jpg&f=image). Modelová ramena 4,05 m. Západní závora před zatáčkou, odhad 14,5 m po silnici od středu přejezdu.
- tools/crossing.test.mjs kontroluje dosah, kolmost k vozovce, shodu polohy ramene a zastavovací čáry, budovy, koleje, dva vlaky za sebou i oba směry dopravy. Chromium – závory nad půdorysy vozovky a budov otevřené a zavřené ve čtyřech natočeních. Ruční přejímka čeká.
- Příště ověřit typ a současný stav P6813, který v přehledu auditů chybí. Nepřidávat závory bez doložení úrovňového přejezdu. Po železniční etapě veřejné osvětlení dle AGENTS.md před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
