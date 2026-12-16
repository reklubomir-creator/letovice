# Výkon před změnou geometrie

Měření z 16. prosince 2026 proběhlo v headless Chrome 159.0.8154.107 na Linuxu, při rozlišení 960 × 640 a DPR 1. Obě sestavení použila stejný výřez OSM. V lokálně hostované aplikaci byl nastaven den, zapnutá animace a vypnutý sníh. Externí služby byly pro srovnávací běh odpojené. Jde o výsledky tohoto prostředí.

## Srovnání verzí

Třikrát za sebou otevřít náměstí, nádraží a zámek přes spodní zkratky. Po každé změně počkat na vykreslení a odečíst hodnoty ze sekce Výkon v informacích o mapě. Po každém úplném cyklu odečíst přes DevTools velikost hlavní JS haldy po garbage collection. Tímto způsobem se nezměří grafická paměť ani paměť samostatného workeru.

| Měření | 1.8.8 | 1.8.9 |
| --- | ---: | ---: |
| Medián diagnostických FPS (9 pohledů) | 30 | 31 |
| Medián animace (ms/snímek) | 9,6 | 8,5 |
| Medián posledního plného renderu v panelu (ms) | 357 | 383 |
| Hlavní JS halda po 1. / 2. / 3. cyklu (MiB) | 343,6 / 343,6 / 343,5 | 343,5 / 343,8 / 344,9 |

Při druhém průchodu vykreslil worker deset obrazů oproti devíti při prvním. Mapa obnovuje prostředí při změně minuty. Z těchto dvou průchodů nelze samotnou změnu času plného renderu spolehlivě přiřadit nové verzi.

## Veřejná kontrola před úpravou

Na verzované veřejné stránce 1.8.8 byly při desktopovém a mobilním rozměru ověřeny panely a práce s vlastní polohou. Podrobnosti jsou v [evidenci práce](WORK_STATUS.md). [Referenční snímky](reference-1.8.8/) zobrazují výchozí stav ručně upravovaných scén. Geometrii lze obnovit z úplného stromu commitu f50062ca91e6b0171c517d64f1ed37b0a27077bd.

## Kontrolní běhy

- Stejné vstupy workeru obou verzí, plátno 900 × 640, stejná minuta, orientace a tři pevné polohy kamery. Čtyři páry se střídáním pořadí, 12 plných renderů na verzi. Medián měřený uvnitř workeru 269 ms (1.8.8) a 233 ms (1.8.9). Samotný renderovací algoritmus se v této verzi neměnil. Výsledky nelze přenést na jiné telefony ani garantovat určité FPS.
- První načtení osmi datových prostředků z lokálního HTTP serveru vrátilo 8× HTTP 200, opakované načtení 8× HTTP 304. Při 185 sekundách se šesti změnami pohledu byla hlavní JS halda po GC postupně 330,3 / 331,3 / 337,9 / 336,5 / 338,5 / 337,6 MiB. Delší provoz v řádu hodin nebyl měřen.
- Po vypnutí Worker se mapa vykreslila na hlavním vlákně a otevřela panel s diagnostikou bez výjimky stránky. První plný obraz trval 537 ms.
