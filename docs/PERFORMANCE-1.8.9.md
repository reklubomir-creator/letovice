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
