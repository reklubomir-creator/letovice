# Jih a jihovýchod Letovic · pětice 9–10 · pracovní návrh
23.12.2026. Zdroj: ČÚZK ORTOFOTO, veřejný MapServer (https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer), výřezy v EPSG 4326, převod do lokálního metrového systému; © Zeměměřický úřad, CC BY 4.0. Datum jednotlivých snímků není z exportu doloženo. Street View nebylo možné pro tyto výřezy nezávisle znovu ověřit, proto žádné nové výšky, podlaží, průčelí, značky ani režim parkování. Prvky, jejichž tvar nelze bezpečně odlišit od stínu či existující geometrie, se nedoplňují.

## Pětice 9
1. **Bezručova jižní zahrady:** skutečná světlá a tmavá krytina dříve neřešených domů, neveřejný příjezd, viditelný bazén a koruny zahrad.
2. **Mánesova, zahrady a severní strana Jiráskovy:** dlouhá řada červenohnědých střech, světlejší kovové či šedé krytiny, samostatné předprostory; nezasahovat do jízdního pásu.
3. **Jiráskova jižní řada:** zahrady u V Chaloupkách, doplněna barevnost dosud nepřezkoumaných staveb a krátký doložený vjezd. Nejednoznačnou plochu bazénu překrývající starý půdorys vynechat.
4. **Zámecká západní řada:** odstíny šedých a taškových střech, dvě kruhové modré zahradní plochy a doložené koruny; stávající přechod a chodníky beze změny. Auta v ortofotu nepotvrzují nový vyhrazený parkovací pruh.
5. **V Potůčkách východní oblouk:** dlouhá řada nepravidelně rozmístěných domů, jedna skutečná šedá drobná stavba chybějící v půdorysech, přístup a koruny zahrad. Nezavádět nový pruh podél potoka.

## Pětice 10
1. **V Potůčkách boční areál:** fotovoltaické pásy na čtyřech střechách areálu 113989026, přístupová zpevněná plocha mimo potok. Půdorysy zachovány.
2. **Zámecká průmyslové haly:** skutečné barevné a konstrukční pásy na velké střešní ploše 113988606, navazující střešní odstíny a vnitřní manipulační dvůr. Pásy stylizované bez přidávání podlaží.
3. **Brněnská průmyslový dvůr:** solární řady na 113988656 mezi dalšími halami, střešní pásy dle ortofota; manipulační plocha a tráva, ne nové parkování.
4. **Na Kroupce zahrady:** šedé a hnědočervené dosud neupravené střechy, skutečný obdélný modrý bazén, jednotlivý neveřejný vjezd, nezměněno napojení garážové uličky.
5. **Alšova východní areál (obsluhovaný ulicí Albína Krejčího):** skutečná světlá/tmavá průmyslová krytina, fragmenty gravelových manipulačních ploch a střešní konstrukční pásy zaznamenané v ortofotu. Nezakládat veřejné jízdy po výrobních dvorech.

Rozsah je lokální doplnění dosud neupravených střech a parcel podél už částečně přezkoumaných ulic, nikoli nová kompletní kontrola celých ulic. Soubor `src/south-infill-review.js` se připojí k `streetPatchSections` (import nahoře `src/trebetin-review.js`, rozšíření pole na konci). `src/south-industrial-roof.js` vyžaduje import `paintSouthIndustrialRoof` v `src/buildings.js` a volání `paintSouthIndustrialRoof(a,b)` v prvním průchodu flat-roof smyčky v bloku `if(j===0)` spolu s existujícími střešními funkcemi. Žádné změny ve zdrojových datech ani veřejné nasazení.

- Integrační kontrola vynechala dva nové stromy v příliš těsném odstupu od mapovaných linií (Zámecká jižní řada a haly); žádné dříve schválené objekty se nemění.
