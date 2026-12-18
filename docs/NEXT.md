# Checkpoint 18.12.2026 – 1.9.12.3

- Kód 6bca3c7e6655a7686bfc87eda5b2ba07c99dcc3e, základ 1.9.12. Místně 282/282 a build. Actions #456 úspěšné, pět souborů Pages shodných s buildem.
- P6819 – úplné závory podle OSM [3476687113](https://www.openstreetmap.org/node/3476687113) a [3476687114](https://www.openstreetmap.org/node/3476687114), oba crossing:barrier=full. [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.53809,49.59383,16.53873,49.59429&bboxSR=4326&imageSR=3857&size=590,650&format=jpg&f=image). Délka obou ramen 4,05 m místo 2,55 m podle šířky 3,3 m a odstupu 0,75 m. Délky a uchycení jsou modelové.
- tools/crossing.test.mjs kontroluje dosah k protější hraně podle úseku pod ramenem, odstup od kolejí ≥1,9 m, dva vlaky za sebou a oba směry dopravy. Chromium – závory na půdorysu vozovky otevřené a zavřené ve čtyřech natočeních. Ruční přejímka čeká.
- Příště audit P6820 podle mapových dat a podkladů. Po železniční etapě veřejné osvětlení dle AGENTS.md před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
