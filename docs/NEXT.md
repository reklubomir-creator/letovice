# Checkpoint 18.12.2026 – 1.9.12.1

- Kód 5a9abd5943b43312f345312f72b9c7c703a0b088, základ 1.9.12. Actions #452 úspěšné, čtyři soubory Pages shodné s buildem.
- P6816 U Kolářova mlýna má společné stožáry s výstražníky a ramena bez svítilen. Podle auditu ze 17.12. má [projekt SŽ PS 03 §4.6.3](https://smlouvy.gov.cz/smlouva/soubor/30540527/2149_2023_ZTP.pdf#page=15) délky 6 a 6,5 m. Západ 6 m, východ 6,5 m a posun obou stožárů o 1 m dál od kolejí jsou modelové odhady.
- Místně 279/279 testů a build. tools/crossing.test.mjs kontroluje odstup ≥1,9 m od obou os kolejí, překrytí vozovky, zastavení a rozjezd z obou stran. Chromium – samostatný renderer závor, otevřeno i zavřeno ve čtyřech natočeních.
- Kontrola 18.12. [Ortofoto ČR © ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.56543,49.56488,16.56635,49.56536&bboxSR=4326&imageSR=3857&size=768,616&format=jpg&f=image) potvrzuje šikmé křížení dvou kolejí. Čepy ani délky nelze spolehlivě odečíst. Nejmenší vzdálenost sklopeného ramena od osy koleje v modelu (západ/východ) je 2,81/2,67 m, po prohození délek 2,64/2,84 m. Obě varianty splňují 1,9 m, z výpočtu nelze vybrat skutečnou.
- Mapy.com 16. 8. 2016 (snímek v chatu) ukazuje vpravo výstražník a sklopené rameno přes vozovku. Společné uchycení ani dnešní rozměry ze snímku nelze potvrdit. Uživatel opačný pohled nemá. Strany a čepy zpřesnit až s novým podkladem. Ruční přejímka čeká.
- Další technický krok – audit P6817 ve Stvolové podle ROADMAP.
- Pokud dorazí adventní ZIP, přednostně zkontrolovat pomocí `npm run import:okna -- okna.zip`. Bez souhlasu nezapisovat ani nepublikovat. Živý spoj na iPhonu čeká na přejímku. Další plán viz ROADMAP § Navazující plán. STOP.
