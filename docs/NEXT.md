# Checkpoint 18.12.2026 – 1.9.12.12

- Načítání mapy 5916d6c, Actions #464–466 úspěšné. Místní build a pět souborů Pages včetně bridge.js shodných. Ruční přejímka čeká.
- Křetínka 1.9.12.9 (8ec4b99) zachována. 288/288, build a Actions #463 prošly. Místní Chromium – vůz u obou opěr a uprostřed ve čtyřech natočeních. Oba testy říčních mostů prošly i na 1.9.12.12. Výška odhadnuta podle břehů.
- Advent 1.9.13 rozpracován, mapa zůstává 1.9.12.12. Uživatel potvrdil přístup k účtu Cloudflare. Worker e6d5d15, místně 290/290 testů, build a Wrangler dry-run. Actions #467 úspěšné, tři soubory Pages včetně okének shodné s buildem.
- STOP dle AGENTS.md. Čekáme na veřejnou URL samostatného Workeru [podle kroku 1](ADVENT-ADMIN.md). Po obdržení zkontrolovat /health a odmítnutí zápisu. Teprve pak nastavit GitHub OAuth v Cloudflare dle kroku 2. Žádné tajné údaje do chatu. Radar neměnit.
- Přihlášení testováno s náhradou GitHub API. Vlastník 340604736, bez práva zápisu. Reálné ověření, formulář, CRUD, fotky a publikace zbývají.
- [Limity Workers Free](https://developers.cloudflare.com/workers/platform/limits/) – 100 000 požadavků/den, 10 ms CPU, 128 MB. Návrh: mobilní komprese, serverové ověření správce, neveřejné ověření a překódování snímků před publikací. Do veřejného GitHubu jen schválené výstupy, zápis s kontrolou výchozího SHA. Ověřit bezpečnost, limity a latenci před vydáním.
- Po návratu k železnici prověřit otvor u OSM 340440972 a 340441004 dle [soupisu](RAIL-INVENTORY.md). Bez podkladů neměnit geometrii. Veřejné osvětlení po železniční etapě před 2.0.0.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. STOP.

- 18.12.2026: uživatel odložil Cloudflare a doménu do práce u počítače. Pokračovat nezávislými částmi administrace. Izolovaná validace návrhu src/advent-admin-draft.js (3b33578), tři testy (6b39c9f); CI zatím neověřeno, bez integrace do mapy. Větev `advent-mobile-form`: mobilní formulář s ověřením adresy a místními fotkami dostupný z nastavení lokální mapy přes `npm run preview:advent`. [Návod](ADVENT-ADMIN.md). Standardní sestavení volbu nezobrazuje; bez nasazení. Další krok: veřejná URL Workeru a ověření přihlášení, pak bezpečný ostrý zápis. Cloudflare/doména beze změny.
