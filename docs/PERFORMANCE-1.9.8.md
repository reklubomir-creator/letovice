# 1.9.8 – plynulost dopravy a cílené vizuální detaily

## Měření
Lokální sestavy 1.9.7 a 1.9.8; stejný výřez náměstí, zoom 9, běžící simulace 430 silničních vozidel, 17.12.2026 12:40 (posunutý, nikoli zastavený čas), Chromium headless, desktop 1366×768 a mobilní emulace 390×844, externí služby vypnuty. Šest sekund po načtení scény. Hodnota animationMs je průběžná metrika aplikace, ne přímo latence snímku. Krátký vzorek není měření fyzického telefonu ani důkaz stabilních FPS v provozu.

| | 1.9.7 desktop | 1.9.8 desktop | 1.9.7 mobil | 1.9.8 mobil |
| --- | ---: | ---: | ---: | ---: |
| rAF počet | 285 | 312 | 349 | 333 |
| medián animationMs | 16,8 | 17,3 | 14,2 | 16,0 |
| p95 animationMs | 139,9 | 126,2 | 62,2 | 74,5 |
| metrika FPS na konci / cíl | 30/30 | 30/30 | 30/30 | 30/30 |
| rAF při čekání na scénu | 0 | 0 | 0 | 0 |

První varianta výpočtu každý snímek byla pomalejší; predikce komfortního odstupu se proto obnovuje po 250 ms, bez oslabení kolizní kontroly každý krok simulace. Krátká měření nedokládají plošné zrychlení: desktop p95 lepší, mobil p95 horší; další profilování a fyzické zařízení zůstávají otevřené. Regrese tří simulovaných autobusů v zatáčce ověřuje postup všech vozidel, rozestupy a vyloučení protisměru/živé GPS, ale přesné místo hlášeného zaseknutí nebylo potvrzeno.

## Lékárna vedle pošty
Masarykovo náměstí 206/25, Magistra, Mgr. Lenka Starhová; OSM půdorys 113988631 a provozovna 4359481490. Půdorys již existoval a odpovídá poloze v lokálním ortofotu (geometry/masarykovo-namesti.json); nepřidávána duplicitní budova. Podklad: https://www.magistra.cz/cs/lekarna-mgr-lenka-starhova-letovice (fotografie fasády 2019). Stylizovaná světle žlutá výkladní část, zelený přístřešek a kříž směrem k náměstí. Chromium desktop/mobil: budova vykreslena a kliknutelná ve všech čtyřech orientacích, výkladní část vizuálně ověřena ve dvou pohledech směrem k náměstí. Výška a přesné rozměry fasády neověřeny, půdorys a výška beze změny.

## Další etapa – orientační inventura 1.9.9
Lokální transportDetails a prepareCity s buildingAttributes: 34 segmentů železnice označených jako most; 32 má ID v bridge-axes.js/bridge.js (15 skupin včetně speciálního mostu), dva nemají přímou shodu ID (183538354, 277218770; délky 1,53 a 0,41 m na hranici výřezu y = -7800, generátor záměrně vynechává segmenty kratší než 3 m). 12 záznamů úrovňových křížení, 11 s číslem a 1 bez čísla; u jednoho pouze jeden silniční přístup. Počet není potvrzením skutečných staveb ani typů závor. Před 2.0.0 podle NEXT a ROADMAP identifikovat objekty z uživatelských snímků, ověřit geometrii a inventář dle podkladů, teprve poté provést opravy a vizuální přejímku.

Podklad pro pokračování: oficiální dokumentace SŽ z roku 2023, [ZTP Oprava PZS, 3. část](https://smlouvy.gov.cz/smlouva/soubor/30540527/2149_2023_ZTP.pdf), kap. 4.6.1–4.6.6. Popis tehdejšího stavu: P6812 (Sasina) tři samostatná ramena a tři výstražníky; P6814, P6816, P6817, P6818 dvě ramena a dva výstražníky; P6821 dvě ramena a dva stožáry s celkem třemi výstražnými hlavami. Zvláště P6812: vedle hlavního záznamu je v mapě nečíslovaný záznam vzdálený cca 6,8 m, jen s jedním vypočteným přístupem; prověřit, zda jde o rozvětvenou tutéž stavbu, nikoliv další přejezd, a neodstraňovat bez ověření. Dokument neprokazuje nynější skutečné provedení po opravě, neověřil zbývající typy ani přesné umístění ramen. Nutná lokální identifikace a vizuální přejímka.

Nasazení: Actions #348 success, kódový commit 548558566dbcf7cad6d0ce788ba4d9d050292914. Osm souborů živých Pages odpovídá místnímu buildu; mobilní Chromium: GPS, vypnuté Live, rj 251 včetně sledování a ukončení.
