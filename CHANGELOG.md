# Historie Vánočních Letovic

## 1.7.3 · 15. 12. 2026

- Mapová data se načítají z adresáře s číslem verze, včetně komprimovaných souborů a jejich nekomprimované alternativy. Aktualizace tak nepřebírá starý katastrální výřez z cache. Správní území Letovic (20 katastrů) zůstává stejné jako ve verzi 1.7.2. Staré adresy jsou zachovány pro dříve otevřené klienty.

## 1.7.2 · 15. 12. 2026

- Mapa zahrnuje celé správní území města Letovice (RÚIAN 581917), tedy všech 20 jeho katastrálních území včetně místních částí. Sestavení ověřuje počet a příslušnost katastrů a spojuje jejich hranice. Samostatné okolní obce nejsou zahrnuty. Obnoven širší rozsah oddálení. Úpravy typologie staveb z 1.7.1 zůstávají zachovány.

## 1.7.1 · 15. 12. 2026

- Samostatný model bytových domů: 24 konkrétních objektů identifikovaných podle půdorysů, podlaží a adres v mapových datech; další objekty s typem apartments/dormitory. Ploché střechy u identifikovaných bloků, pravidelné fasádní moduly, vstupy, stylizované lodžie a tlumené barvy. Garáže mají nízké tělo, vrata na straně odhadnuté z okolních komunikací a bez obytných oken nebo komínů. Kůlny a hospodářské objekty bez obytných detailů. Obecné kaple a kostely už nepřebírají věže a průčelí letovických památek. Ruční korekce známých památek zachovány. Barvy, lodžie a orientace vrat jsou interpretace, nikoliv fotogrammetrické ověření.

## 1.7.0 · 15. 12. 2026

- Publikovaná mapa omezená na katastrální území Letovice (RÚIAN 680711, přibližně 7,78 km²). Sestavení ořezává zástavbu, komunikace, plochy, adresy a lesní vzorky podle hranice ČÚZK poskytované službou AOPK; regionální originály zůstávají v repozitáři. Doprava si ponechává úplné trasy pro výpočet polohy, ale zobrazuje pouze vozidla v katastru. Hledání, zkratky a posun kamery omezeny na katastr. Terén mimo hranici zůstává neutrálním pozadím. Sestavení vyžaduje Python Shapely a dostupnost veřejného zdroje hranice.

## 1.6.3 · 15. 12. 2026

- Oprava chyby při načítání mapy: modul počasí už nepřistupuje k odstraněnému tlačítku srážek. Přidán regresní test aktualizace počasí bez tlačítka sněžení v liště.

## 1.6.2 · 15. 12. 2026

- V režimu Vize se pod přepínačem objeví tlačítko Projekty, kterým lze přímo otevřít a zavřít seznam budoucích staveb. Přepnutí do Vize už automaticky nezakrývá mapu seznamem. V současnosti je tlačítko skryto; funguje také při obnovení uloženého režimu a sdíleného odkazu.

## 1.6.1 · 15. 12. 2026

- Ovládání denní doby a srážek pouze v nastavení. Nové tlačítko dopravy otevírá a zavírá aktuální spoje a jízdní řády; seznam se obnovuje po pěti sekundách. Klepnutí na aktivní spoj vyhledá přesný spoj v aktuálním snímku, zavře panel, přiblíží mapu a pohyblivou značkou označí jeho vypočtenou polohu. Plánované spoje bez polohy jsou jen informativní. Budoucí vrstva z 1.6.0 zachována.

## 1.6.0 · 15. 12. 2026 · Future Update

- Přepínání současnosti a budoucnosti, samostatná renderovací vrstva, sdílené odkazy s režimem a sedm klikacích záměrů s původními zdroji. Kulturní centrum podle principů vítězné studie z roku 2021 je orientačně modelováno na části vyčištěných půdorysů Bytexu; ELIM zůstává. Komenského, lesopark, náměstí, hala, škola a lávka mají informační značky, nikoli neověřené půdorysy. Budoucí režim neznamená schválenou konečnou podobu ani konkrétní rok. Doprava i počasí využívají dosavadní data.

## 1.5.14 · 15. 12. 2026

- Koupaliště: světle modrý otevřený tobogán s modrými sloupy, širší nástupní prostor, schody a lavičky podle veřejných fotografií. Bytex: místní korekce starých půdorysů po demolici, zachovaný ELIM, klikatelné informace o plánovaném kulturním domě. Nádražní 204/8: orientační malé parkoviště místo zastaralého objektu. Přesná geometrie demolice a parkoviště není geodeticky ověřena.

## 1.5.13 · 15. 12. 2026

- Klepnutí na pojmenované objekty zobrazí detail a značku. Doplněna čtyři pracoviště MŠ, Albert, PENNY, dvě prodejny COOP a letiště LKLETO. Stylizované fasády pro Albert, PENNY a COOP Pražská, půdorysy zachovány. Koupaliště má modrý spirálový tobogán, žlutou skluzavku a vodní hřib. Travnatá dráha letiště podle VFR příručky; poloha atrakcí a fasády orientační.

## 1.5.12 · 15. 12. 2026

- Radar: čitelné názvy typů letadel a leteckých společností, registrace pokud je hlášena, samostatné asynchronní vyhledávání databázové trasy VRS s cache. Trasy nejsou vydávány za potvrzené dnešní lety; nedostupný lookup neovlivní živé polohy.

## 1.5.11 · 15. 12. 2026

- Auta, nákladní auta a autobusy čekají před sklopenými závorami podle skutečné trasy, tvoří fronty a po otevření zrychlují. Autobusy zachovávají virtuální čas jízdního řádu s odhadovaným zpožděním. Červenobílá regionální vozidla IDS JMK a Moravia S2, modrobílá ČD na R19/S22; import uchovává agenturu GTFS, pokud nejde jen o organizátora. Skutečné nasazení jednotlivých vozidel není známo.

## 1.5.10 · 15. 12. 2026

- Oprava světlých výběžků: pěší plochy oddělené od motorových spojů, hlavní silnice překrývá vedlejší napojení, směrový filtr. Lampy mimo vozovky, koleje a vodu, bez shluků. Zábradlí jen u větších vodních přemostění. Závory na pravých stranách příjezdů se sklápějí při přiblížení simulovaného vlaku; výstraha bliká, řízení aut zatím není synchronizované.

## 1.5.9 · 15. 12. 2026

- Spojení vrstev vodních toků a krátkých návazností komunikací, přechody podle osy vozovky, hrany nástupišť, ilustrativní závory na geometricky odvozených úrovňových přejezdech mimo mosty. Radar: CORS prostředník pro statický hosting, kontrola stáří dat a omezení dotazů; dostupnost externí služby není garantována.

## 1.5.8 · 15. 12. 2026

- Hodiny klášterního kostela posunuty pod přesah střechy a promítnuty do roviny stěn věže; horní hrana oken mírně snížena kvůli odstupu od ciferníků.

## 1.5.7 · 15. 12. 2026

- Zděná část věže klášterního kostela zvýšena o 2 modelové metry podle fotografie (23 → 25 m). Poloha, šířka, profil báně a průčelí zachovány.

## 1.5.6 · 15. 12. 2026

- Přepracované průčelí klášterního kostela: vyšší zaoblený štít, samostatný spodní trojúhelný fronton, členění pilastry, římsami a středním rizalitem. Poloha věže z verze 1.5.5 zůstává. Rozměry jsou odhadem z fotografie.

## 1.5.5 · 15. 12. 2026

- Poloha věže odvozená ze vstupního průčelí.

## 1.5.4 · 15. 12. 2026

- Klášterní kostel sv. Václava podle dodané fotografie: odsazená věž, štíhlejší měděná báň s lucernou, prostorově ukotvený zvlněný barokní štít, samostatný dřevěný vstupní portál, vyšší střecha a menší okna lodi. Proporce jsou odhadem z fotografie; půdorys OSM zůstává.

## 1.5.3 · 15. 12. 2026

- Fortna (OSM 283440818) jako samostatné kryté schodiště: terénní sklon, schody, opěrná zeď, otevřené sloupové pole, tmavá střecha a obloukové portály. Klášterní průjezd graficky v krátkém jihozápadním křídle. Doladění jehlanu, římsy a rozety věže sv. Prokopa podle fotografií. Rozměry detailů jsou odhadem.

## 1.5.2 · 15. 12. 2026

- Tři řady oken hlavní budovy kláštera při zachování výšky; větší rozestupy oken. Souvislé oblouky kostelních oken, odlišné věžní otvory, výraznější barokní cibulová báň a hodiny. Širší přízemní okna Bártovy bez nápisů. Vizuální shoda vyžaduje kontrolu v prohlížeči.

## 1.5.1 · 15. 12. 2026

- Oprava Bártovy dle OSM ID 113988425, nízká střecha a regresní test. Věže ve společném hloubkovém vykreslení; verzování modulů proti staré cache.

## 1.5.0 · 15. 12. 2026

- Prostorové věže kostelů a korekce výšky domu Bártova 78/2 podle fotografií.

## 1.4.2 · 15. 12. 2026

- Srozumitelné rozlišení prázdného radaru a výpadku dat.

## 1.4.1 · 15. 12. 2026

- Zpřesnění věží, gotických pilířů a barokního štítu podle fotografií; sjednocení fasády a krytiny kláštera a kostela.

## 1.4.0 · 15. 12. 2026

- Přímý záložní dotaz ADS-B.lol pro statický hosting a odkazy na lety; samostatné popisky obou kostelů.

## 1.3.4 · 15. 12. 2026

- Aktualizace regresního testu vyhledávání podle nových názvů obou kostelů.

## 1.3.3 · 15. 12. 2026

- Odstranění podtitulu z názvu aplikace.

## 1.3.2 · 15. 12. 2026

- Rozlišení farního kostela sv. Prokopa a klášterního kostela sv. Václava ve vyhledávání a kartách; úprava fasád, věží a gotických opěrných pilířů.

## 1.3.1 · 15. 12. 2026

- Přirozenější české texty při načítání mapy a v záhlaví.

## 1.3.0 · 15. 12. 2026

Kachny u mostu přes Svitavu na Masarykově náměstí. Hejna sama vzlétají, krouží a přistávají. Klepnutí na plovoucí kachnu zvedne její skupinku. Počet a pohyb jsou ilustrativní.

## 1.2.1 · 15. 12. 2026

Zakrytí silničních vozidel zahrnuje i oba navazující náspy u České.

## 1.2.0 · 15. 12. 2026

- Železniční most nad II/365 mezi Českou a náměstím. Postupné zakrývání silničních vozidel pod mostem.
- Průběžná izometrická projekce při otáčení dvěma prsty. Stejná osa a výškový profil pro podvozky i koleje. Čísla linek na boku vozů.
- Úprava povrchu silnic podle půdorysů. Přidáno 31 názvů okolních sídel a hledání podle názvu.
- Přehled oblohy s odkazem na Flightradar24 a podporou veřejných poloh ADS-B.

## 1.1.0 · 15. 12. 2026

- Oprava půdorysů a viditelnosti fasád a střech podle hloubky. Nový komín Tylexu, čtyři výlohy, přechody, zastávky a mobiliář.
- Otáčení dvěma prsty, uložení úhlu do odkazu, přepínače ulic a částí města.
- Průjezdní trasy aut, odhad intenzit, místní kalendář IDS JMK, průjezd vlaků obloukem a karty vozidel.
- Počasí Open-Meteo a volitelné vánoční sněžení.
- Odebrána hra s dárky. Připraven skrytý kalendář s navigací k domu a fotografií.

## 1.0.0 · 15. 12. 2026

První veřejné vydání po testech. Samostatný archiv zdrojů, dat, testů a sestavení. Připravené nasazení z GitHub Actions. Stav repozitáře, DNS a certifikátu se ověřuje samostatně.

- Sdílený odkaz na adresu znovu otevře kartu domu. Vyhledávání rozlišuje čísla v názvu ulice a evidenční čísla.
- Při přesunu do vzdálené části města zůstane do překreslení vidět poslední celá mapa.
- Opravené překrytí toku na hladině přehrady, přepínání pohybu, dotykové ovládání na šířku, poloha zámeckého dárku a klikání na věže a střechy.

## 0.9.0 · 15. 12. 2026

První veřejný náhled na samostatné adrese. Komprese dat, kreslení v samostatném vlákně s náhradním postupem, výběr detailu podle přiblížení. Oprava opakovaného dekódování terénu.

## Vývojové milníky

Čísla 0.2.0 až 0.8.0 označují části společného vývoje. Samostatné balíčky těchto verzí nebyly vydány.

- **0.8.0** přidává Vánoční poklad Letovic, 24 dárků, nápovědy, závěrečnou oslavu a uložení postupu.
- **0.7.0** umožňuje hledat adresy, otevírat karty míst, přepínat názvy, otáčet mapu, sdílet výřez a skrýt ovládání.
- **0.6.0** rozhýbává vlaky, auta, chodce, vločky, odlesky, kouř a světla. Mění osvětlení podle polohy slunce v Letovicích.
- **0.5.0** přidává zasněžené střechy, osvětlení, strom, betlém, sněhuláky a stánky.
- **0.4.0** rozlišuje dominanty podle fotografií. Popis předloh obsahuje ARCHITEKTURA.md.
- **0.3.0** staví prostorové budovy z půdorysů. Doplňuje střechy, okna, komíny, nábřeží, překlenutí toků a zeleň.
- **0.2.0** zavádí uložený výřez OSM, reliéf DMR 5G, adresy a aktualizaci pěší plochy.
- **0.1.0** je výchozí dodaný prototyp. Nová verze zachovává námět a název, datové zpracování a vykreslování vznikly znovu.
