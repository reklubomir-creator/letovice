# Index kódu – výchozí, průběžně doplňovat

| Soubor | Oblast / orientační symboly |
|---|---|
| src/traffic.js | scheduled, movement, countOf, matchKordis, correctedPosition; železnice a silniční simulace |
| src/address-corrections.js | correctedAddresses; lokální korekce Družstevní 865/4 ↔ 865/8 |
| src/map.js | sceneRequest, redraw, useScene, turnTween, zoomTween; statické snímky a kamera |
| src/fold-viewport.js | viewportFold; čistě vizuální přechod při změně proporcí dotykového displeje |
| src/performance.js | sceneWaiting, sceneRequest, easedPhase; pokrytí, náhled a interpolace |
| src/advent.js | windows, calendar, adventPublic, adventAccess; import a ověření dat |
| src/okna/ | publikované optimalizované snímky adventních oken |
| src/app.js | openAdvent, showCalendar; ikonka, heslo, detail, přelet |
| src/app.js | vehicleInfo, vehicleSource, vehicleAt; detail spoje a ovládání |
| src/cinematic.js | cityTour, tourPose; cyklická trasa Letovice Live |
| src/follow-run.js | followSelection, followStep; stabilita jízdy, tolerance výpadku, kamera |
| src/own-gps-motion.js | modeHysteresis, ownGpsMotion, ownVisualOpacity; vyhlazené vzorky, bezpečná optická korekce |
| src/my-location.js | vlastní GPS, following, flyToFix |
| src/rail-service.js | isRailTrip, typové řazení, přehled CZPTT podle kalendáře a projekce průjezdu stanicí Letovice |
| src/app.js | Přepínač přehledu spojů, detail jízdního řádu a přesun kamery na aktuálně vykreslený spoj |
| tools/import-national-rail.py | lokální výřez GTFS CZPTT a deduplikace podle kalendáře |
| tools/national-rail.mjs | připojení národních jízd při buildu |
| src/rail.js | alignment, coach |
| src/rail-dispatch.js | chooseTrack, advanceTrain, trainLength, forecastConflict |
| src/rail-signals.js | loadRailSignals, signalAspect, drawRailSignal |
| src/crossing.js | crossingTrackRange, crossingTrainWindow, crossingState, crossingStates, crossingLights |
| src/road-traffic.js | routeGates, advanceRoad, followingCaps; predikce odstupu a okamžitá kolizní kontrola |
| src/traffic.js | followingCache; 4 Hz komfortní predikce, reset po dlouhém výpadku |
| src/vehicle-style.js | cargoFaces, truckBeacon; neprůhledné korby/návěsy, stabilní majáky |
| src/life.js | vykreslení korby a majáků, barevná paleta chodců |
| src/buildings.js | průčelí lékárny OSM 113988631 |
| src/gps-motion.js | updateGpsMotion, playbackLag; historie hlášení, interpolace a 20sekundový vykreslovací odstup GPS spojů |
| src/havel-bust.js | havelBust, drawHavelBust, drawHavelPaving; poloha, 3D geometrie, mapa kliknutí a kamenné desky |
| src/gps-queue.js | observeQueue, stepQueue, queueSpeedCap |
| src/kordis.js | connectKordis |
| src/timetable.js | passengerStops, delayReport |
| src/vehicle-life.js | emergencyTrips |
| tools/build.mjs | sestavení dle package.json |
| tools/*.test.mjs | regresní testy dle package.json |
| tools/import-advent.py | Kontrola ZIPu, rozlišení adres stejně jako mapa, optimalizace fotografií a místní zápis src/advent-windows.js |

Index vychází z dříve čtených souborů a importů traffic.js, není úplný audit. Konkrétní implementaci a aktuální symboly ověř cíleně. Při změně doplň umístění vykreslování vozidel, chodců a datových importů.


Advent 1.9.13: `src/advent-online.js` slučuje výhradně zveřejněná okénka se statickými. `advent-admin/worker.mjs` hlídá přihlášení a `advent-admin/admin-store.mjs` odděluje návrhy a zveřejněné verze v D1.

Ilustrační procházka rodiny na náměstí: `src/square-family.js` kontroluje veřejnou plochu a všechny úseky vůči překážkám a silnicím; `src/life.js` řeší rozestupy, denní rytmus a vizuální hloubku. Bez identifikace reálné rodiny nebo vazby na konkrétní adresu.
