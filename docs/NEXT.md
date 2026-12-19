# Checkpoint 19.12.2026 – 1.9.14.1

- Rychlý posun myší předkresluje terén podle aktuální rychlosti a času vykreslení; dotyková gesta zůstávají.

- Nová okénka: fotografie okénka a pod ní samostatný snímek nápovědy podle č. 16. Stávající č. 16 je beze změny.

- Načítání mapy 5916d6c, Actions #464–466 úspěšné. Místní build a pět souborů Pages včetně bridge.js shodných. Ruční přejímka čeká.
- Křetínka 1.9.12.9 (8ec4b99) zachována. 288/288, build a Actions #463 prošly. Místní Chromium – vůz u obou opěr a uprostřed ve čtyřech natočeních. Oba testy říčních mostů prošly i na 1.9.12.12. Výška odhadnuta podle břehů.
- Worker `letovice-advent`: GitHub OAuth správce, D1 pro soukromé návrhy a výslovně zveřejněné kopie. Administrace je na samostatném původu Workeru; z nastavení mapy vede odkaz.
- Mapa načítá jen seznam zveřejněných okének při otevření kalendáře. Při výpadku zůstává fungovat dosavadní statický kalendář i import ZIPu. Po stažení online verze se případné statické okénko opět použije.
- Správa je bez placeného tarifu; limity a obsluha viz [návod](ADVENT-ADMIN.md). Neměnit Radar ani vlastní doménu.
- Po návratu k železnici prověřit otvor u OSM 340440972 a 340441004 dle [soupisu](RAIL-INVENTORY.md). Bez podkladů neměnit geometrii. Veřejné osvětlení po železniční etapě před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. STOP.
