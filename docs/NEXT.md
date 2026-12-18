# Checkpoint 18.12.2026 – 1.9.12.1

- Aplikace 5a9abd5, základ 1.9.12. Test e17f40b, místně 280/280 a build. Actions #453 úspěšné, pět souborů Pages shodných s buildem.
- P6817 Stvolová – dvě ramena a dva výstražníky podle popisu SŽ z roku 2023 v PERFORMANCE-1.9.8.md. [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.54234,49.58900,16.54330,49.58956&bboxSR=4326&imageSR=3857&size=700,630&format=jpg&f=image) zachycuje vlak, část přejezdu zakrytá. Model má oddělené sloupky a dvě ramena po 3,5 m přes příjezdové pruhy. Skutečné délky, uchycení a rozsah uzavření po opravě neověřeny. Geometrii měnit až podle průkazného podkladu.
- tools/crossing.test.mjs ověřuje obě koleje, odstup ≥1,9 m, výstrahu bez zvednutí mezi vlaky s mezerou 6 s a zastavení i rozjezd z obou stran. Chromium – samostatný renderer otevřeno/zavřeno ve čtyřech natočeních. Ruční přejímka čeká.
- Příště audit P6818. U P6816 zůstávají polohy a přiřazení délek odhadem, viz WORK_STATUS.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
