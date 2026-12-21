# Příční, Jevíčská, Havírenská a Krchňákova · pátá pětice k přejímce

Pět ověřených úseků, 21. 12. 2026. Úpravy pouze v pracovní větvi `nocni-revize-2026-12-21`; živá mapa 1.9.14.120 se nemění. Navazuje na první dříve revidovaný ohyb Příční. [Předchozí pětice](TREBETIN-SEVER-REVIEW.md) zůstávají oddělené.

## Příční · od prvního ohybu k rozhraní u Krchňákovy
- OSM 47198369 od prvního ohybu (49.5590184 N, 16.5820478 E) po úsek těsně jihovýchodně od napojení P. Františka Krchňáka (49.5604703 N, 16.5798891 E). [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.57975,49.55855,16.58245,49.56072&bboxSR=4326&imageSR=4326&size=1350,1085&format=jpg&f=image). Příjezdy, zeleň a vedlejší stavby jsou jen vizuální. Nezavádí se nový chodník, veřejná stání ani změna průjezdnosti.

## Příční · od Krchňákovy k Jevíčské
- OSM 47198369 od předchozího bodu (49.5604703 N, 16.5798891 E) po křižovatku s Jevíčskou (49.5613766 N, 16.5788070 E). [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.57848,49.56013,16.58032,49.56175&bboxSR=4326&imageSR=4326&size=1104,972&format=jpg&f=image). Zahradní stavby, výsadby, zpevněné vstupy a odstíny střech jsou doložené shora, bez domýšlených fasád, oficiálních stání nebo pěší průchodnosti.

## Jevíčská od Příční přes Havírnu k severnímu okraji
- Rozsah: OSM 503949229, mezi křižovatkou s Příční (49.561376 N, 16.578807 E), odbočkou Havírna a severním koncem stávajícího úseku (49.562208 N, 16.579400 E). Jižní pokračování ani východní strana křižovatky při Příční se nepřekreslují.
- [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.57848,49.56114,16.57980,49.56242&bboxSR=4326&imageSR=4326&size=1056,1024&format=jpg&f=image). Přibyly dvě doložené zpevněné partie soukromých dvorů, dva přístavky, 17 korun, tři živé ploty, zelené pásy a zahradní plocha. U dvou stávajících střech byly upraveny odstíny; tvary ani výšky se nemění.
- Osa a šířka komunikace, návazné větve a dopravní graf jsou beze změny. Na podkladě nelze doložit nové veřejné stání ani oddělený souvislý chodník. Zahradní prvky a barvy jsou stylizované.

## Havírenská · od Jevíčské k Havírně
- Rozsah: OSM 503949227 od stávajícího napojení na Jevíčskou a Příční (49.561376 N, 16.578807 E) k rozcestí s Havírnou (49.561672 N, 16.578010 E). Vedlejší větev 503949228 ani Jevíčská se v rámci tohoto úseku nemění.
- [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.57766,49.56109,16.57899,49.56201&bboxSR=4326&imageSR=4326&size=1064,736&format=jpg&f=image). Doplněny dvě části zpevněných ploch u stávajícího penzionu, jeden nízký zahradní přístavek na severní straně ulice, dvě části živého plotu, tři travnaté plochy, 15 korun a čtyři odstíny stávajících střech včetně rozlehlého půdorysu [penzionu Havírna](https://www.penzionhavirna.cz/kontakt/).
- Osy ulic, přístupy a půdorys penzionu jsou stejné. Zřetelné zpevněné partie jsou výtvarné a neznamenají parkovací stání, novou cestu nebo veřejný průchod. Odstíny a výšky stylizované, bez změny fasád. Cílené testy geometrie, střech a odstupů v pracovní integraci tohoto úseku: 83/83.

## P. Františka Krchňáka · severní větev k Příční
- Rozsah: od východního zlomu ([446.3, −1422.2], 49.5594661 N, 16.5804848 E) přes vidlici po severní napojení na Příční ([394.8, −1544.8], 49.5605683 N, 16.5797731 E); části OSM 260971311 a 260971344. Dříve revidovaný kontakt s Purkyňovou není dotčen.
- [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.57896,49.55806,16.58099,49.56069&bboxSR=4326&imageSR=4326&size=1015,1315&format=jpg&f=image). Doplněny zpevněný domovní vjezd, zahradní bazén, tři vedlejší stavby, 12 korun, dva živé ploty a členění zahrad. Žádné nové veřejné stání, vstup, chodník ani změna tras.
- Další návaznost: starší Havírenská a Havírna západně od Jevíčské, s vymezením podle dalších podkladů.

Ověření: 604/604 regresních testů, statický build a vizuální kontrola pěti párových výřezů i natočeného mobilního náhledu.
