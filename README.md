# Vánoční Letovice

Verze 1.10.4

Mapa pracuje v prohlížeči. Základ mapy načítá soubory z vlastního webu a nepotřebuje klíče, serverovou databázi ani externí mapové dlaždice. Adventní správa běží odděleně: v nastavení mapy je odkaz k přihlášení správce. Mapa načítá jen zveřejněná okénka a při výpadku služby ponechá statický kalendář. [Návod ke správě](docs/ADVENT-ADMIN.md). Návěstidla se načítají z publikovaného OSM výřezu. Nastavení se ukládají do prohlížeče. Aktuální počasí se stahuje z Open-Meteo pro pevný bod v centru. Tlačítko vlastní polohy po udělení souhlasu sleduje polohu zařízení. Souřadnice zůstávají v prohlížeči. Kamera průběžně centruje značku, ikona odhaduje chůzi, kolo nebo vozidlo. Ruční posun a výběr místa kameru pozastaví. Tlačítkem ji lze obnovit nebo sledování vypnout.

V patičce zelená tečka u GPS znamená, že mapa přijímá aktuální polohy ze sítě IDS JMK. Červená značí čekání na data, výpadek nebo poslední hlášení starší než 90 sekund. Klepnutím na GPS se otevře přehled spojů včetně času měření a informace o případné simulaci.

Polohy spojů s GPS se vykreslují s 20sekundovým odstupem. Mapa dopočítává polohu mezi hlášeními, která odpovídají právě vykreslovanému okamžiku. V detailu spoje se uvádí čas posledního přiřazeného GPS hlášení a hlášené zpoždění.

V nabídce **Vlaky a autobusy → Vlaky mimo IDS JMK** jsou nejbližší příjezdy, odjezdy a orientační průjezdy železniční stanicí Letovice podle CZPTT/JrUtil. Výběr otevře jízdní řád a přesune mapu ke spoji, pokud už je vykreslený. Poloha těchto vlaků vychází z jízdního řádu. Pokrytí národního výřezu popisuje [poznámka k datům](docs/RAIL-1.9.4.md).

Přejezd P6812 v Sasině je v mapě jedna instalace se třemi závorami a výstražníky. Vykreslený rozsah jižní závory vychází z šířky komunikace v mapě.

V **Okénka → Hrací karta** je původní adventní mapka. Ručně zapsaná čísla se ukládají jen v prohlížeči a nejdou na server. Karta funguje bez hesla; fotografie a nápovědy mají nezměněný režim.

Měření návštěvnosti a výkonu: bezplatné Cloudflare Web Analytics na veřejné mapě, bez cookies, bez změny DNS. Přehled v účtu správce; změny hash polohy mapy se nepočítají jako nové návštěvy.

## Spuštění a kontrola

Pro sestavení stačí Node.js 22 s npm a Python 3.10 nebo novější. Python při sestavení vytváří archiv zdrojů pomocí standardní knihovny. V systému Windows má být Python dostupný pod příkazem python.

```sh
npm test
npm run build
python3 -m http.server 8080 --directory dist --bind 127.0.0.1
```

Otevřete http://127.0.0.1:8080/ přes HTTP. Modulové skripty a načítání lokálních dat vyžadují webový server. Složka dist je výstup a při novém sestavení se nahradí.

Pro verzi s leteckým radarem spusťte `npm run hosted` a pro místní náhled `npm run dev` s Node 24. Serverová část v dist/server/index.js používá statické soubory v dist/client. Dotaz /api/obloha načítá výhradně okolí Letovic z [adsb.lol](https://www.adsb.lol/) pod ODbL 1.0. Hlášení se obnovují při otevřeném panelu přibližně po 30 sekundách. Při výpadku, překročení limitu nebo pokud prohlížeč nepovolí přímý dotaz ADS-B.lol zůstává odkaz na Flightradar24. Radar neslouží k navigaci.

## Nasazení

Veřejný web má [vlastní adresu hostingu](https://vanocni-letovice.lyricalearth.chatgpt.site/). Pro letovice.lubarek.cz je nutné dokončit ověření DNS a HTTPS u aktivního hostingu. Projekt sám DNS nezapisuje.

Soubor `.github/workflows/pages.yml` spouští testy, sestavení a nasazení na GitHub Pages z větve main. V novém veřejném repozitáři vyberte v Settings → Pages jako zdroj GitHub Actions. V případě potřeby spusťte workflow ručně v Actions. Projekt podporuje i adresu pod cestou /letovice/.

Pro první nahrání z rozbaleného archivu lze použít `node tools/github.mjs` s nainstalovaným Gitem a GitHub CLI přihlášeným na reklubomir-creator s oprávněním k repozitářům, workflows a Pages. Skript vytvoří veřejný reklubomir-creator/letovice, nahraje vybrané soubory a požádá o Pages. Pokud už cíl existuje nebo se existence nedá ověřit, zápis se neprovede. Po přerušení po založení repozitáře zkontrolujte poslední dokončený krok, aby nedošlo k přepsání dřívější práce. Skript nemění nastavení vlastní domény. Při použití GitHub Pages jako druhého hostingu stránka na původní adrese nebude automaticky přebírat změny z GitHubu.

## Ovládání

Táhněte myší či prstem, použijte kolečko nebo dva prsty. Fungují i šipky, plus, minus a Home. Lomítko otevře hledání a Escape zavře nabídku. Klikněte na kompas pro čtvrtotáčku, na strom pro zasněžení nebo na dům pro jeho kartu, je-li známá adresa. Najít lze i „Masarykovo nam. 19“, „9. kvetna 725/51“ a „Kochov 1“. Sdílení uloží souřadnice, měřítko a otočení do fragmentu URL. Pokud prohlížeč nepovolí celou obrazovku, aplikace skryje ovládací prvky.

Dvěma prsty lze mapu plynule otáčet a měnit měřítko. Nabídka Nastavení mapy obsahuje zvlášť názvy ulic a částí města i přehled spojů. Klepněte na autobus nebo kterýkoliv vůz vlaku pro podrobnosti.

Bustu Václava Havla v parku mezi knihovnou a ZUŠ lze najít ve vyhledávání nebo na ni klepnout přímo v mapě. Karta uvádí autora, datum odhalení a zdroje.

## Adventní okna

Import funguje lokálně v repozitáři s Node.js a Pythonem, bez přihlášení do ChatGPT. Stačí jeden ZIP s jednou tabulkou CSV nebo XLSX a fotografiemi. Tabulka potřebuje jen sloupce `den` a `adresa`. Pro nejednoznačnou adresu slouží `část`. Volitelné sloupce `fotka`, `nápověda` a `popis` určí soubory a popis obrázku.

```csv
den;adresa
16;Družstevní 865/8
```

K řádku stačí přidat `16.jpg` a případně `16-napoveda.jpg`. Pokud fotky mají jiné názvy, napište je do tabulky. Při shodných názvech uveďte cestu v ZIPu. Import zmenší fotografie na nejvýše 1600 px a odstraní metadata.

```sh
python3 -m pip install Pillow openpyxl pillow-heif
npm run import:okna -- okna.zip
```

První spuštění ukáže kontrolu adres, fotografií a změny jednotlivých dní. Pro místní zápis přidejte `--apply`. Dny mimo ZIP zůstanou v kalendáři, stejně jako dřívější nápověda u stejné adresy, pokud novou ZIP neobsahuje. Na Windows použijte pro instalaci balíčků příkaz `python`. Pro CSV stačí Pillow. Openpyxl je potřeba pro XLSX a pillow-heif pro fotky HEIC/HEIF.

Fotografie a adresy zveřejněte až po souhlasu. Heslo kalendáře před 24. prosincem 2026, 12:00 českého času, omezuje přístup v rozhraní mapy. Adresy a fotografie už nahrané na GitHub Pages jsou technicky dostupné veřejně.

## Doprava a počasí

[Zpracované ulice](ULICE.md) obsahují automatickou kontrolu dostupných značek OSM. Směrový graf používá jednosměrky. Autobusy mezi zastávkami přednostně využívají úseky relací dané linky. GTFS neobsahuje přesné tvary tras, včetně nájezdů k hranici. Koleje vycházejí ze dvou průběžných linií OSM. Každý vůz používá polohu obou podvozků. Polohy autobusů a vlaků upravují hlášení [KORDIS JMK](https://gis.brno.cz/ags4/rest/services/Kordis_stream/StreamServer) přes WebSocket. Mapa je přiřazuje podle linky, směru, trasy, zastávek a času. Přiřazení je odhad. Panel dopravy rozlišuje poslední čas dat v celé síti, polohy v okolí Letovic a spoje s přiřazeným hlášením. Po 90 sekundách bez čerstvé polohy se spoj opět řídí jízdním řádem. Pohyb mezi hlášeními je dopočítaný. Chybí dispečerské informace, výluky mimo import, řazení a skutečné oběhy. Fotograficky přesné polepy ani skutečné vypravení nejsou zaručeny. Před začátkem a po ukončení místního spoje je vložen ilustrační přejezd od hranice či k hranici výřezu. Při opakovaném průjezdu přes hranici se sleduje souvislá část trasy obsluhující Letovice.

Pro doplnění celé trasy ke každému spoji spusťte po importu `python3 tools/timetables.py gtfs.zip` se stejnou verzí dat. Sestavení ověřuje otisk dopravního souboru. Podklady pro jízdní řády jsou uložené v projektu.

Před spuštěním mobility.py stáhněte [GTFS IDS JMK](https://kordis-jmk.cz/gtfs/gtfs.zip) do gtfs.zip. Import zohledňuje výjimky kalendáře. Data před skončením platnosti znovu sestavte s aktuálním výřezem. Po expiraci se spoje neopakují. Regresní test s konkrétním spojem je vázán na původní období. Automobily jsou modelované podle třídy silnice, historického poměru intenzit, hodiny a dne v týdnu. Není simulováno úplné řízení křižovatek ani vzájemné vyhýbání.

## Jak mapa vzniká

- `src/geo.js` převádí WGS84 na místní metry a promítá je s výškou terénu. Svislá složka reliéfu je pro čitelnost zmenšená. Výšky v kartách jsou interpolované, zaokrouhlené v metrech Bpv.
- `src/map.js` řídí ovládání a mezipaměť pohledu. `worker.js` vytváří snímky v OffscreenCanvas. Když funkce chybí, probíhá vykreslení na hlavním vlákně.
- `src/render.js` skládá terén, povrchy, mosty a stavby. Barvy v `palette.js`, vegetaci a dekorace ve `winter.js` a jejich umístění v `ground.js` lze měnit bez nového importu. Další období budou vyžadovat i úpravu sněhu na střechách v `buildings.js` a počasí v `life.js`.
- `src/places.js` obsahuje 26 míst a vazby na OSM. `src/app.js` obsluhuje nabídky a odkazy.
- Pro aktualizaci verze změňte package.json a doplňte CHANGELOG.md. Sestavení vloží číslo do rozhraní i názvu archivu.

## Data a licence

Výřez zahrnuje správní území Letovic i okolí. Celkem 7 237 půdorysů, 6 394 vypočtených střešních sítí, 3 191 linií a 2 467 adresních bodů uvnitř obce. Adresní body se mohou lišit od aktuálního stavu. Záznamy se stejnou adresou mohou být na různých souřadnicích. Zeleň, vzhled střech, fasád, počet podlaží tam, kde chybí, a sezónní prvky jsou výtvarnou interpretací. Spoje používají jízdní řády a dostupné polohy IDS JMK. Ostatní silniční provoz je simulovaný. Mapa je určena k prohlížení.

- [© přispěvatelé OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Odvozená databáze v data/city.json, data/search.json a data/trees.bin se poskytuje pod stejnou licencí. Formát popisuje src/sources.html a dekodér v src/geo.js. U stromů se sčítají rozdíly dvojic celočíselných souřadnic v metrech, int16 little-endian.
- Upravený DMR 5G a Ortofoto ČR © ČÚZK, Zeměměřický úřad, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.cs). Výškové mřížky data/valley.bin a data/relief.bin obsahují po řádcích rozdíly výšek v jednotkách 0,25 m, int16 little-endian. První sloupec je absolutní. Rozměry a počátky obsahuje tools/terrain.py. Pěší plocha náměstí je přepsána ručně v data/square.json. Zobrazení vynechává dva dřívější průjezdy a starou parkovou plochu OSM.
- [Odhad stanoviště stromu](NAMESTI.md) vychází z projektu a fotografií. [Fotografické předlohy](ARCHITEKTURA.md) sloužily k návrhu vlastních modelů. Cizí fotografie nejsou součástí webu.

## Rozšířené atributy OSM (1.7.93)

Samostatný import používá lokální XML výřezy `raw/osm-*.osm` nebo explicitně předané soubory. Nevyžaduje Shapely ani připojení k síti a nemění žádný existující mapový soubor.

```sh
python3 tools/osm_attributes.py
# nebo: python3 tools/osm_attributes.py raw/osm-vyrez.osm
```

Výstup `data/osm-attributes.json` (schéma 1, ODbL 1.0) obsahuje mapy objektů `objects.node`, `objects.way`, `objects.relation` podle původních OSM ID. Uzly mají WGS84 souřadnice v pořadí [lon,lat], cesty seznam ID uzlů, relace členy [typ,ID,role]. Atributy jsou převzaté jako text bez odvozování chybějících hodnot. Počty podle kategorií se vypisují při importu; jeden objekt může patřit do několika kategorií. Členové mimo výřez mohou zůstat jen jako reference. Pro plošné relace je zachováno jejich vlastní ID a vazba na členské cesty.

Soubor se přidá do sestavení a archivu, pokud existuje. Absence lokálního výřezu není důvodem k vytvoření prázdné náhrady. Aktuální pokrytí atributů v Letovicích není zatím ověřeno; verze 1.7.93 nemění vykreslování ani dopravní logiku. Ruční korekce v existujících datech a kódu jsou nedotčeny. V dalších verzích mají mít přednost před novou importovanou vrstvou. Z importu se vylučují účtová metadata, telefonní čísla, e-maily a poznámky.

## Využití atributů budov (1.7.94)

Sestavení vytvoří kompaktní `dist/data/building-attributes.json` z lokálního rozšířeného výřezu. GitHub Actions jednou za týden při nasazení obnovují regionální PBF výřezy Geofabrik pomocí tools/refresh-osm.sh a Osmium. Při výpadku se zachová poslední úspěšný výřez z Actions cache; pokud neexistuje, zůstává základní mapa. Neúspěch neblokuje nasazení; panel O mapě ukazuje zdroj a počet záznamů. Místní sestavení bez výřezu nevyžaduje síť.

Ruční modely a korekce mají přednost. Podporovány jsou ploché střechy, sedlové střechy na pravoúhlém půdorysu bez libovolného směru hřebene a valbové střechy s dostupnou původní sítí. Ostatní tvary se automaticky nepřestavují. Poloha dveří se promítá pouze na stěnu odpovídajícího půdorysu. Nejde o zaměření ani změnu pěší navigace.

## Volitelná aktualizace geodat

Běžné nasazení pracuje s přiloženými daty. Pro přípravu nového výřezu použijte samostatnou pracovní kopii a prostředí s balíčky z tools/requirements.txt. Soubor tools/download.py popisuje původní jednorázový import. Pro opakovaný import používejte lokální výřez z regionální kopie OSM ve formátu XML v raw/osm-*.osm. Do raw/admin.osm patří úplná relace 441762, do raw/terrain.tif georeferencovaný výřez DMR podle parametrů v download.py. Nikdy nezveřejňujte surové soubory s metadaty uživatelů OSM.

```sh
python3 tools/prepare.py
python3 tools/osm_attributes.py
python3 tools/refine.py
python3 tools/mobility.py gtfs.zip
python3 tools/clearance.py
python3 tools/terrain.py
python3 tools/trees.py
python3 tools/compare.py
npm test
npm run build
```

Při změně dat prověřte identifikátory budov, navazující úseky silnice, přiřazení adventních oken a shodu centra s nejnovějším ortofotem. Test compare.py porovnává výřez se zdrojem, neposuzuje přesnost zdroje vůči terénu.
