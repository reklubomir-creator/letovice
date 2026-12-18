# Checkpoint 18.12.2026 – 1.9.12.5

- Kód 38df38419921ca7f723f5570084c7d610287ec67, základ 1.9.12. Místně 284/284 a build. Actions #458 úspěšné, pět souborů Pages shodných s buildem.
- P6821 – úplné závory dle OSM [2817509759](https://www.openstreetmap.org/node/2817509759) a [2817509760](https://www.openstreetmap.org/node/2817509760). Dva stožáry a tři hlavy podle popisu SŽ z roku 2023 v PERFORMANCE-1.9.8.md. [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.53086,49.60391,16.53178,49.60457&bboxSR=4326&imageSR=3857&size=620,690&format=jpg&f=image). Modelové délky 5,95 m na východě a 6,15 m na západě. Dvojice na východním stožáru ±60° k oběma směrům hlavní silnice je odhad.
- tools/crossing.test.mjs kontroluje tři hlavy, pokrytí vozovky, půdorysy, odstup od kolejí ≥1,9 m, dva vlaky za sebou a oba směry dopravy. Chromium – závory nad půdorysy vozovky a budov otevřené a zavřené ve čtyřech natočeních. Ruční přejímka čeká.
- Příště audit P6822 podle mapových dat a podkladů. Po železniční etapě veřejné osvětlení dle AGENTS.md před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
