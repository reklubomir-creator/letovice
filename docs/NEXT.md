# Checkpoint 18.12.2026 – 1.9.12.4

- Kód be68159e56490d26b008cf680277c96f3be0a5c6, základ 1.9.12. Místně 283/283 a build. Actions #457 úspěšné, pět souborů Pages shodných s buildem.
- P6820 – úplné závory podle OSM [2817509751](https://www.openstreetmap.org/node/2817509751) a [2817509752](https://www.openstreetmap.org/node/2817509752), oba crossing:barrier=full. [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.53224,49.60093,16.53296,49.60148&bboxSR=4326&imageSR=3857&size=540,630&format=jpg&f=image). Modelové délky 5,96 a 5,95 m místo 3,5 m. Severovýchodní závora posunuta o 4 m dál od kolejí kvůli budově 261121133. Polohy a délky nejsou zaměřené.
- tools/crossing.test.mjs kontroluje pokrytí vozovky, půdorysy, odstup od kolejí ≥1,9 m, dva vlaky za sebou a oba směry dopravy. Chromium – závory nad půdorysy vozovky a budov otevřené a zavřené ve čtyřech natočeních. Ruční přejímka čeká.
- Příště audit P6821 včetně třetí výstražné hlavy dle PERFORMANCE-1.9.8.md, podle mapových dat a podkladů. Po železniční etapě veřejné osvětlení dle AGENTS.md před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
