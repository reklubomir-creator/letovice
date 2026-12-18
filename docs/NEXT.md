# Checkpoint 18.12.2026 – 1.9.12.2

- Kód 4694f7e6e8717eb4abf1742098e090aa61b8b1f4, základ 1.9.12. Místně 281/281 a build. Actions #455 úspěšné, pět souborů Pages shodných s buildem.
- P6818 – [ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.54070,49.59136,16.54104,49.59161&bboxSR=4326&imageSR=3857&size=620,700&format=jpg&f=image) naznačuje uzavření celé vozovky. Model podle místního úhlu a šířky 3,3 m má ramena asi 4,20 m a 4,06 m místo 2,55 m. Skutečné délky a uchycení neověřeny, PDF SŽ vrátilo 503.
- tools/crossing.test.mjs kontroluje dosah k protější hraně, odstup od kolejí ≥1,9 m, dva vlaky po sobě a zastavení i rozjezd oběma směry. Chromium – závory na půdorysu vozovky otevřené a zavřené ve čtyřech natočeních. Ruční přejímka čeká.
- Příště audit P6819 podle mapových dat a podkladů. Po železniční etapě veřejné osvětlení dle AGENTS.md před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
