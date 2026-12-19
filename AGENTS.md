# Letovice – pravidla agenta 2.5

1. Začni [aktuálním stavem](docs/NEXT.md). Ověř HEAD, pracovní změny, package.json a jednou stav nasazení. Čti jen příslušnou etapu ROADMAP a potřebné položky CODE_MAP v docs/. Používej rg, symboly a krátké rozsahy. Velká data i logy filtruj lokálně, neopakuj čtení.
2. Aktuální výslovné zadání má přednost. Jinak postupuj podle NEXT a ROADMAP k 2.0.0, s prioritou plynulosti. Zachovej ruční korekce a pravidla revize 2.1. Proveď dostupnou implementaci. Pokud chybí místní prostředí, využij GitHub a Actions.
3. **STOP** po jednom úkolu. Proveď cílené i regresní testy, build, vizuální kontrolu, commit, nasazení a ověření [Pages](https://reklubomir-creator.github.io/letovice/). Ulož checkpoint a skonči bez dalšího auditu. Při blokátoru nebo docházejícím limitu ulož bezpečný stav s omezením. Nezaměňuj technické ověření, souhlas s nasazením a ruční přejímku.
4. V každé zprávě o změnách uveď verzi, popis, krátké SHA s přímým odkazem pro každý commit a ověřený stav CI a nasazení. Při výslovném převzetí vizuální kontroly uživatelem označ přejímku jako čekající. Výsledek oznam po každém úkolu i v navazující sérii, včetně informace, zda je změna živá.

## Zápisy a vydání
- Nové požadavky a výslovná schválení ihned zapisuj sem, samotné issue nestačí. Jediný řádek na mikroopravu aktualizuj ve tvaru datum | verze | rozsah | kódový commit | CI/nasazení | přejímka s datem. Schválené změny otevírej jen při doložené regresi nebo novém zadání.
- 18.12.2026 uživatel požádal o levnější pokračování. NEXT drž do 50 řádků, jen aktuální verze, commit, stav, testy, nasazení a přesný další krok. Historii stručně do docs/WORK_STATUS.md. ROADMAP měň při změně plánu, CODE_MAP při změně architektury. README a CHANGELOG aktualizuj při vydání nebo věcné změně.
- Lokální vizuální korekce mají novou, nikdy neopakovanou microversion X.Y.Z.N i po revertu. V package.json ponech version X.Y.Z. Ověř zobrazovanou verzi a jedinečné URL modulů v buildu.

## Letovice západně od kolejí 19.12.2026
- Navázat na Tyršovu za přejezdem v celé západní zástavbě: Halasova, Podlesí, Lesná, Na Lavičkách, U Královce, Rybníky, Česká a vzdálenější severní úsek Nádražní. Kromě budov zahrnout doložené stromy; nepřidávat neurčité průchody ani parkovací místa. [Evidence rozsahu](docs/WEST-OF-RAIL.md).

## Tyršova – návaznost, AFK, kontrast a zeleň 19.12.2026
- Uživatel žádá opravit nenavazující chodníky a klubovnu AFK podle Street View. Zvonky a socha T. G. Masaryka na světlém podkladu splývají, zvýšit kontrast bez změny polohy. Do navazující revize celé části za kolejemi zahrnout i doložené stromy. [Prameny](docs/TYRSOVA-SOUTH.md).

## Tyršova ke kolejím a popis radnice 19.12.2026
- Navázat na část Tyršovy od SŠ k P6815: ověřené dlažby s mezerami u vjezdů a barvy střech podle ortofota. Neměnit vozovku, přejezd, parkování, jízdní ani pěší trasy. [Podklady](docs/TYRSOVA-SOUTH.md).
- V kartě radnice výslovně vysvětlit, že vstup je mimo osu štítu i ve skutečnosti a nejde o chybu mapy.
- U přechodu na I/43 v mapě nesmí najíždět dvě protijedoucí nákladní vozidla k sobě kvůli předčasnému přepnutí na jednosměrnou větev. Zarovnat přiřazení pruhů na doložené rozdělení vozovky; neměnit její šířku, přechod ani rozměry vozidel.

## Průčelí radnice a Tyršova 19.12.2026
- Radnice: podle dodaného uličního snímku doplnit římsy, okenní ostění, bosáž, štuk a portál. Uživatel potvrdil skutečný nesouosý vstup a štít; obě polohy zachovat. [Podklady](docs/TOWN-HALL.md).
- Tyršova: u Masarykovy SŠ od roku 2026 není plot; odstranit jen západní úseky a zachovat chodník i výzdobu. Navázat na část směrem ke kolejím.

## České polepy IZS 19.12.2026
- Nahradit jednobarevný pás na policejních autech českým modrožlutým polepem na stříbrné karoserii; odlišit městskou policii. Sanitky a hasiči podle doložených předloh; tras a majáků se tato změna netýká. [Podklady a omezení](docs/IZS-VEHICLES.md).

## Vzhled silničních vozidel 19.12.2026
- Odlišit běžná auta, dodávky, kamiony a autobusy siluetou a čitelnými detaily. Zachovat délky, trasy, zákryt a provoz. Navazující zadání: respektovat [barvy IDS JMK](https://www.idsjmk.cz/a/novavozidla.html), oranžové majáky jen pro vybrané nákladní vozy a občasné blikání IZS při simulovaném výjezdu, nikoli při stání.

## Nápovědy v hrací kartě 19.12.2026
- Uživatel chce přiřadit veřejné nápovědy k číslům bez zveřejnění řešení. [Oficiální web města](https://www.letovice.net/letovicky-adventni-kalendar) odkazuje na [stránku pořadatelů](https://www.facebook.com/letovicky.adventni.kalendar). V kartě je odkaz a přepis veřejných karet č. 1–19 ze snímků dodaných uživatelem. Další čísla doplnit pouze z ověřených příspěvků, bez řešení či přiřazení k poloze. Podle posledního upřesnění zobrazit zveřejněnou nápovědu na vyžádání i u zapsaného čísla; u něj zůstává fajfka. V přehledu vždy zobrazit čísla 1–24, dostupnou nápovědu odemknout v den okénka o české půlnoci a nenahrazovat chybějící text odhadem. Místní ukládání a uzamčení fotek zachovat.

## Hrací karta – výběr čísla 19.12.2026
- Povolit jen čísla s odemčenou zveřejněnou nápovědou. Nejprve na mapě zvýraznit vybraný čtvereček, výběr čísla otevřít po 420 ms. Při dalším klepnutí použít poslední políčko; dřívější zápisy zachovat.

## Hrací karta – čitelnost čísel 19.12.2026
- Stáhnout mezery mezi číslicemi a zarovnat dvouciferný zápis doprostřed políčka i na malém iPhonu. Neměnit polohy, přehled ani místní zápisy.

## Hrací karta – Jiráskova 19.12.2026
- Na veřejné kartě posunout pouze označené políčko na [Jiráskovu 871/28](https://mapy.com/s/barukazeho), přesně podle zaslaného bodu (49.5406684, 16.5831996). ID pozice 22 se nemění a není to řešení okénka. Ostatní polohy a místní postup zachovat. Vektorová návaznost ulice pouze zakrývá starý tisk. Výchozí zobrazení přizpůsobit výřezu od prvního do posledního políčka, aby bylo všech 24 vidět bez posunu; přiblížení ponechat.

## Tyršova a okénko U zmrzliny 19.12.2026
- Na úseku náměstí–Masarykova SŠ doladit modrobílé zvonky, chodníky, parkování, průčelí a oplocení dle podkladů; doplnit sochu T. G. Masaryka u školy s kartou. Výdejní okénko Zmrzlina Letovice podle aktuální fotografie. [Zdroje a odhady](docs/TYRSOVA.md). Zachovat potvrzené vstupy pošty a MP, knihovnu, školu, bezpečné trasy a Krajánka.

## Trvalá omezení
- Při každé další úpravě domu ověř podle snímků i sousední parkoviště a typ stání (podélné/kolmé/šikmé), zkontroluj průjezd i průchod a doloženou chybu oprav. V zimní podobě nech vánoční řetězy jen na potvrzené pohledové fasádě, mimo nápisy a výlohy; na bočních a zadních stěnách je vynechej (19.12.2026).
- Při každé změně budovy ověř půdorys i vizuální přesahy vůči chodníkům a jízdním pruhům. Zkontroluj také odstup aut a značek, jejich viditelnost a skutečné pěší trasy. Ověř zákryt: chodec před stavbou je vidět, za ní se správně schová. Otestuj z různých natočení; nevytvářej průchody ani dveře bez podkladu (zadání 19.12.2026).
- Letovice Live zůstává deaktivováno včetně všech vstupů. Návrat jen po výslovném souhlasu a prokázání plynulosti. Zachovej GPS, sledování a animace dopravy.
- Advent: uživatel 18.12.2026 výslovně schválil administraci přímo v mapě, výhradně bezplatně bez aktivované fakturace či platební karty. Původní zákaz administrace je zrušen. Zachovat stávající okénka, ZIP import a pravidla odemykání. Klientské heslo nezajišťuje soukromí.
- U přejezdů ověř skutečný typ, délky, čepy, směry, výstražníky, světla a synchronizaci. Odhady označ. Testuj pokrytí pruhů, odstup od kolejí a okolí, zastavení i rozjezd z obou stran a oba stavy ve čtyřech natočeních. Na mimoúrovňová křížení závory nepatří.
- Zachovej schválené lékárny, Asia Bistro, poštu, MP, ZUŠ a patičku. Původní požadavky, souřadnice, schválení a historické verze k 17.12.2026 vyhledej pouze podle potřeby v [AGENTS](https://github.com/reklubomir-creator/letovice/blob/de819e8da1a56dd1b2f115667eeb287b2b2788b7/AGENTS.md) a [NEXT](https://github.com/reklubomir-creator/letovice/blob/de819e8da1a56dd1b2f115667eeb287b2b2788b7/docs/NEXT.md). Staré pořadí prací neplatí.

## Školní areály – prioritní zadání 19.12.2026
- Před sdílením mapy mimo rozpis zkontrolovat MŠ, ZŠ a SŠ, doplnit školní zahrady a hřiště a předprostor ZŠ s dílem Medvědi; ortofoto a dostupné snímky, modelové polohy označit. Viz [zdroje](docs/SCHOOL-GROUNDS.md).

- Uživatel připomněl, že celá mapa je zimní. Školní zahrady, záhon, kurty a horní plochy vybavení používat ve sněhové paletě nezávisle na tom, zda zrovna padá sníh.

- Pokračování 19.12.2026: uživatel dal přednost budovám škol a školek. Projít čtyři MŠ, ZŠ Komenského a Tyršova, Masarykovu SŠ a doložené sousední dílny. Podklady ke konkrétním fasádám, střechám a parkování viz [Školní areály](docs/SCHOOL-GROUNDS.md#budovy-průčelí-a-stání-191463).

## Družstevní 2 – vizuální korekce 19.12.2026
- Opravit stávající model Družstevní 904/2 (budova 55936026) podle [východního uličního snímku](https://www.google.com/maps/@?api=1&map_action=pano&pano=wMxs0eHtTc-1NfLjQOtSRQ&heading=296&pitch=0) a [fotografie provozovny](https://www.studiomaiaa.cz/kontakt/). Dvě podlaží, tmavý sokl, úzké lososové pruhy, východní vstup blíže severnímu konci, nízká střecha s atikami. Ponechat skutečný půdorys, polohu adresy i sousední panelák a garáž. Sklon střechy je odhad.

## Dětská hřiště – požadavek 19.12.2026
- Dohledat dětská hřiště v Letovicích včetně místních částí a aktualizovat mapu. Přednost mají doložená hřiště, charakter a zimní vzhled. Míčová sportoviště bez herních prvků nepřeznačovat, neověřené body a přístup označit. Viz [inventář](docs/PLAYGROUNDS.md).

## Busta Václava Havla – vizuální korekce 19.12.2026
- Upravit bustu a okolí podle [fotografií z roku 2026](https://www.stredni-skola.cz/cs/90-vyroci-narozeni-vaclava-havla), [katalogu ÚSD AV ČR](https://www.pametnimista.usd.cas.cz/letovice-busta-vaclava-havla/) a ortofota ČÚZK. Zachovat bod, směr k Tyršově, strom za bustou a zimní motiv. Přidat světlé pásy v trávě a červenohnědé kládové lavičky. Rozměry a polohy detailů jsou odhady.

## Autobusové zastávky – požadavek 19.12.2026
- Ověřit podobu označníků a přístřešků, neměnit trasy a jízdní řády. První doložená sada u ZUŠ, Albína Krejčího, u školy a u hřiště. Další místa jen s použitelným podkladem. [Zdroje a pokrytí](docs/BUS-STOP-DESIGN.md).

## Povánoční vzhled – odloženo 19.12.2026
- Teď zachovat zimní mapu a vánoční stromek jako ikonu sdílení. Ke znaku města a nové podobě mapy se vrátit po Vánocích až při dalším zadání; nenasazovat automaticky.

## Fasády náměstí – průběžný požadavek 19.12.2026
- Po zastávkách pokračovat na Masarykově náměstí postupně po jednotlivých domech. Začíná se zatím obecně modelovaným rohovým domem 150/12; zachovat půdorys i schválené sousedy. [Zdroje a stav](docs/SQUARE-FACADES.md).

## Elektronické odjezdové panely a průchod u přechodu – 19.12.2026
- Na náměstí směřuje displej podle uživatele do ZUŠ a po tmě ozařuje fasádu červeně. U nádraží je venkovní panel autobusů vedle průchodu, ne vlaková tabule uvnitř. Na Družstevní je pouze východní přístřešek bez severní bočnice kvůli přístupu od přechodu. Úprava je podložená snímky. Viz [zdroje](docs/ELP.md).

## Aktuální změny
- 19.12.2026 | 1.9.14.85 | Za Zmrzlinou Letovice upravit dvůr podle ortofota: dlažba, tráva, doložené stromy a obrys přístavku | technické ověření při vydání | ruční přejímka čeká
- 19.12.2026 | 1.9.14.84 | Zveřejněné nápovědy rozkliknutelné i u zapsaných čísel; fajfka a půlnoc zachovány | [857cb56](https://github.com/reklubomir-creator/letovice/commit/857cb56fb831f9e239108c50b1f4e65c8b381bee) | 443/443, desktop a mobil včetně uložení a obnovy; [nasazení #558](https://github.com/reklubomir-creator/letovice/actions/runs/50527225287) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.83 | Zmrzlina 201/33: otevřený dvůr bez nesprávného příčného křídla, zachováno průčelí a úzký nízký přístavek | [42cbb0b](https://github.com/reklubomir-creator/letovice/commit/42cbb0bfef18eb4a49dc7aa06573e655e2c7403e) | 443/443, desktop a mobil, 3 shodné živé moduly, [nasazení #557](https://github.com/reklubomir-creator/letovice/actions/runs/50526796091) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.82 | Tyršova: navazující chodníky, skutečná AFK podle Street View, kontrast zvonků a Masaryka, pět stromů; západ města: 58 střech, 27 stromů, Mrázkova keramička s komínem | [46e40c9](https://github.com/reklubomir-creator/letovice/commit/46e40c99bafddec2172190a01e7f62d218bbf3dd) | 442/442, denní a noční náhledy desktop/mobil, 11 shodných živých modulů, [nasazení #556](https://github.com/reklubomir-creator/letovice/actions/runs/50523093548) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.81 | korekce Tyršovy podle Street View | [2010f7e](https://github.com/reklubomir-creator/letovice/commit/2010f7e3f624bffbba5769ac0cf160911edde1e4) | [CI #555](https://github.com/reklubomir-creator/letovice/actions/runs/50522509852) zachytila chybějící barvu ve zkoušce kontrastu sochy; nenasazeno, oprava převzata do 1.9.14.82 | nenabylo účinnosti
- 19.12.2026 | 1.9.14.80 | Tyršova SŠ–P6815: osm úseků dlažby a čtyři barvy střech; poznámka v kartě radnice; míjení nákladních aut u přechodu na I/43 | [99919a6](https://github.com/reklubomir-creator/letovice/commit/99919a68045073e051966f94853f0258de52502e) | 437/437, 361 konfigurací míjení, Chromium včetně karty na mobilu, pět shodných živých modulů, [nasazení #554](https://github.com/reklubomir-creator/letovice/actions/runs/50520825837) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.79 | detail fasády radnice, zachovaná nesouosost štítu a vstupu; zrušený plot u SŠ na Tyršově | [708a4c6](https://github.com/reklubomir-creator/letovice/commit/708a4c67a77bdc501e959047bd5975dff65c68bf) | 433/433, denní a noční náhledy Chromium desktop/mobil, pět shodných živých modulů, [nasazení #553](https://github.com/reklubomir-creator/letovice/actions/runs/50520289183) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.78 | stříbrná Policie ČR s modrožlutými polepy, odlišená městská policie, ZZS JmK a letovická cisterna | [bf84344](https://github.com/reklubomir-creator/letovice/commit/bf8434410c255ba77ac15d78b6d6c79d7ff5e5df) | 432/432, čtyři denní/noční směry, desktop a mobilní Chromium, dva shodné živé moduly, [nasazení #552](https://github.com/reklubomir-creator/letovice/actions/runs/50519243544) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.77 | osobní auta, dodávky, kamiony a autobusy odlišeny tvarem, barvy IDS JMK, oranžové majáky vybraných kamionů a občasné majáky simulovaného IZS | [62deab7](https://github.com/reklubomir-creator/letovice/commit/62deab737d969063e7d3dc9e80f9fdcfcc28786d) | 431/431, denní/noční vykreslení ve čtyřech směrech, desktop a mobilní Chromium, čtyři shodné živé moduly, [nasazení #551](https://github.com/reklubomir-creator/letovice/actions/runs/50518478799) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.76 | 420 ms zvýraznění čtverečku, výběr jen čísel s dostupnou nápovědou | [7acc38e](https://github.com/reklubomir-creator/letovice/commit/7acc38e475f98fad81bf87231882a71b0bb97236) | 428/428, mobilní i desktopový Chromium: rychlé přepnutí, zamčená čísla, staré zápisy; živé CSS a JS shodné, [nasazení #550](https://github.com/reklubomir-creator/letovice/actions/runs/50516898372) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.75 | těsnější dvouciferné zápisy ve středu políček hrací karty | [4ad266d](https://github.com/reklubomir-creator/letovice/commit/4ad266d2fc9fb98f14add5065ff4c0414d45b6e0) | 427/427, čísla 10–23 při všech přiblíženích na mobilu a desktopu, zachování zápisů, dvě shodné živé položky, [nasazení #549](https://github.com/reklubomir-creator/letovice/actions/runs/50515062275) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.74 | Tyršova náměstí–SŠ: modrobílé zvonky, chodníky, stání, ploty, průčelí a socha T. G. Masaryka; aktuální výdejní okénko zmrzliny | [c561a5c](https://github.com/reklubomir-creator/letovice/commit/c561a5c3766c8302e1ca636552a41a844a7a267c) | 427/427, mobilní a desktopový Chromium včetně karty sochy a nočního vzhledu, osm shodných živých modulů, [nasazení #548](https://github.com/reklubomir-creator/letovice/actions/runs/50514543756) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.73 | při otevření viditelných všech 24 polí, návrat do přehledu a zachované přiblížení | [bc8230f](https://github.com/reklubomir-creator/letovice/commit/bc8230fa1cecd37d133fbc0e876187134d3e27de) | 423/423, Chromium desktop, standardní i malý iPhone a horizontální náhled, tři živé soubory shodné, [nasazení #547](https://github.com/reklubomir-creator/letovice/actions/runs/50510664227) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.72 | posunuté veřejné virtuální políčko na Jiráskově, zachování uloženého čísla a okolních polí | [12ebfc4](https://github.com/reklubomir-creator/letovice/commit/12ebfc469c3dbd21d3e828e53c9879a5b9764c8a) | 422/422, mobilní a desktopový Chromium ve třech měřítkách, uchování zapsaných čísel, [nasazení #546](https://github.com/reklubomir-creator/letovice/actions/runs/50510378697) úspěšné | ruční přejímka čeká
- 19.12.2026 | 1.9.14.71 | 24 polí nápověd, odemčení o skutečné české půlnoci, viditelný stav bez zobrazení řešení | [5113ef8](https://github.com/reklubomir-creator/letovice/commit/5113ef8b9c51e1c9f210fe055a5a9934fd50037a) | 421/421, mobilní a desktopový Chromium včetně přechodu přes půlnoc bez obnovení, tři shodné živé soubory, [nasazení #545](https://github.com/reklubomir-creator/letovice/actions/runs/50509483500) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.70 | po zapsání čísla se v kartě skryje jeho nápověda; odstranění čísla ji vrátí | [f631c45](https://github.com/reklubomir-creator/letovice/commit/f631c456a8bd19c48cc37c11b79c0a19c286e34c) | 420/420, mobilní a desktopový Chromium včetně obnovy a smazání, živá shoda modulu a CSS, [nasazení #544](https://github.com/reklubomir-creator/letovice/actions/runs/50509194756) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.69 | přepis 19 veřejných nápověd v samostatném dialogu, bez řešení a vyplňování mapy | [2959627](https://github.com/reklubomir-creator/letovice/commit/295962790de9de12391b257c0c4841b18bfe3410) | 419/419, desktopový a mobilní Chromium, výběr nápovědy bez zápisu, [nasazení #543](https://github.com/reklubomir-creator/letovice/actions/runs/50508946808) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.68 | odkaz na oficiální denní nápovědy v hrací kartě, jednotlivé příspěvky zatím nedostupné | [98d33a3](https://github.com/reklubomir-creator/letovice/commit/98d33a3ea37adf1c00d510e714616aaa66d40d27) | 418/418, mobilní a desktopový Chromium, ukládání ověřeno, [nasazení #542](https://github.com/reklubomir-creator/letovice/actions/runs/50508543460) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.67 | výrazné skoky Krajánka na stejné bezpečné trase, výskyt i po setmění do 18:00 místního času | [9737171](https://github.com/reklubomir-creator/letovice/commit/97371712636cfba930418d8cad6678729fa1249a) | 418/418, mobilní vykreslení a skok v 17:59, skrytí v 18:00, šest shodných živých souborů, [nasazení #541](https://github.com/reklubomir-creator/letovice/actions/runs/50506701062) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.66 | Okénka → Hrací karta z mapové strany původního PDF; 23 polí bez duplicity, předtištěná 24 a lokální ukládání bez odesílání dat | [f358e9b](https://github.com/reklubomir-creator/letovice/commit/f358e9b26d646e3c50f0fa7b99ee1e24d200432e) | 417/417, mobilní dotyk a desktop Chromium i WebKit, návrat po obnově, čtyři shodné živé soubory, [nasazení #540](https://github.com/reklubomir-creator/letovice/actions/runs/50506405786) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.65 | na výslovnou žádost Krajánek podle přiloženého obrázku místo ledního medvěda u Zmrzliny Letovice 201/33; stejná trasa a denní výskyt, fasáda i parkování beze změny | [7507a02](https://github.com/reklubomir-creator/letovice/commit/7507a02b6afd8335898d306fcc6fa8d9ce9751e9) | 414/414, mobil i desktop, den/noc, mobilní vyhledávání a čtyři shodné živé moduly, [nasazení #539](https://github.com/reklubomir-creator/letovice/actions/runs/50504986012) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.64 | vykreslení šesti doložených vikýřů Spektra | [638ab51](https://github.com/reklubomir-creator/letovice/commit/638ab51444bb2b9f8422594e9900d613abb0af70) | 412/412, mobil i desktop, šest shodných živých modulů, [nasazení #538](https://github.com/reklubomir-creator/letovice/actions/runs/50504207996) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.63 | fasády a střechy čtyř školek a škol, doložená kolmá stání, zachované půdorysy a chodníky | [35baf65](https://github.com/reklubomir-creator/letovice/commit/35baf65fc1ad0713ba23698bee7f383cdfdd2d53) | 411/411, sedm míst v mobilu i desktopu, mobilní vyhledávání a šest shodných živých modulů, [nasazení #537](https://github.com/reklubomir-creator/letovice/actions/runs/50503942486) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.62 | zvonička má podle uživatele čtvercovou základnu a rozteč sloupků, zachovaná poloha, nápis a zvonek | [293766d](https://github.com/reklubomir-creator/letovice/commit/293766dd405cb55b74a4d1f4963d692ec68c2369) | 407/407, mobil včetně klepnutí a stolní Chromium, čtyři shodné živé moduly, [nasazení #536](https://github.com/reklubomir-creator/letovice/actions/runs/50501770685) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.60 | priorita zvonička přání u stromu podle [letošní fotografie MKS](https://mksletovice.cz/ImageViewer/4750687#image4750687); přesná poloha odhad | [18340fa](https://github.com/reklubomir-creator/letovice/commit/18340fa7222ba6e44884bed2598c78a7dc88ee2f) | 405/405, tři pohledy v Chromium, čtyři shodné živé moduly, [nasazení #534](https://github.com/reklubomir-creator/letovice/actions/runs/50501139080) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.61 | jediný výjezd naproti Tyršově, uzavřený obrubník a zahrádka Delikas podle [snímku ze srpna 2026](https://www.google.com/maps/@?api=1&map_action=pano&pano=t98ioeJjAiMrmo2aJ7NB4Q&heading=352&pitch=-4): souvislý bílý laťkový plůtek a tři světlé slunečníky | [aa44a55](https://github.com/reklubomir-creator/letovice/commit/aa44a556ab46ac43ffdc76a7f8bc3d31c48d21f7) | 406/406, tři pohledy v Chromium, čtyři shodné živé moduly, [nasazení #535](https://github.com/reklubomir-creator/letovice/actions/runs/50501475242) ověřeno | ruční přejímka čeká
- 19.12.2026 | 1.9.14.55 | Zlatá letovická neděle a štědrodenní polévka jako dvě datované scény | [943168e](https://github.com/reklubomir-creator/letovice/commit/943168e2b0475f890b26e66c57dcff3872170090) | 400/400; [#529](https://github.com/reklubomir-creator/letovice/actions/runs/50496482587) úspěšné; doména ověřena | ruční přejímka čeká
- 19.12.2026 | 1.9.14.54 | U Bednářů se schodky, zahrádka Delikas, zalomený vstup pivnice a parkování čelem na severovýchod u okénka | 83a1db9 | 398 testů, zahrádka, parkování a zalomení v Chromium, 8 živých souborů a nasazení #528 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.53 | anonymní postava úklidu, denní pěší úseky a zametání, lavička mimo mostovku | 02f0802 | 397 testů, den/noc a lavička v Chromium, 3 živé soubory a nasazení #527 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.52 | výlohy severní řady, WC, pivnice, K+K, květinářství 704/39, lavička a značka jednosměrky na východ | 031450a | 396 testů, průčelí, WC a viadukt v Chromium, 9 živých souborů a nasazení #526 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.51 | obnovené okénko Zmrzliny Letovice 201/33 podle snímků, Karlov Gym 165/44 s vchodem a podélným parkováním | 6b97f5d | 395 testů, oba domy v Chromium, 6 živých souborů a nasazení #525 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.50 | čtyři zapuštěná svítidla na konci nábřeží, teplé světlo pod zábradlím a odraz na hladině | 18f45bc | 394 testů, den a tři noční pohledy v Chromium, 3 živé soubory a nasazení #524 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.49 | 199/37–201/33, šikmé stání, nezakrývané mostní lampy, dvojí závěs, návaznost chodníků a lávky | 6fdbfbe | 393 testů, den/noc mostu, fasády a lávka v Chromium; 7 živých souborů a nasazení #523 ověřeny | napojení schodů z 1.9.14.48 uživatel potvrdil
- 19.12.2026 | 1.9.14.48 | západní náměstí 158/30–165/44, parkování ve dvou plochách a západní světla, čtyři lampy na silničním mostě a opravený průnik schodů s mostem | 09cfec0 | 390 testů, čtyři mobilní úhly schodů, den/noc mostu, živá shoda devíti souborů; nasazení #522 | ruční přejímka čeká
- 19.12.2026 | 1.9.14.47 | schody u silničního mostu: souvislá opěrná stěna, dlážděné napojení a navazující zábradlí podle snímku | 62d2f73 | 387/387, build, mobilní a desktopový Chromium ve třech úhlech, HTTPS a modul Pages #521 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.46 | prostorové schody nábřeží, klikací „Dotknout se vody“, dva odlišené přechody přes Svitavu a zábradlí na doložené hraně břehu | 2831da5 | 386/386, build, mobilní a desktopový Chromium ve třech úhlech, HTTPS a 8 modulů Pages #520 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.45 | velký státní znak v nadsvětlíku podle oficiálního vyobrazení Pražského hradu, beze změny ostatních symbolů a náměstí | 3eba7d0 | 381/381, build, mobilní a desktopový Chromium, HTTPS a 3 moduly Pages #519 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.44 | náměstí po rekonstrukci: kruhové parkové lampy, dlažba, sedací hrany a průchozí plocha vypnutých trysek | 5c5233b | 380/380, build, mobilní noc a desktopový den v Chromium, HTTPS a 3 moduly Pages #518 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.43 | 210/19: vlající vlajka ČR vlevo a EU vpravo z pohledu návštěvníka, městský znak ve štítu a velký státní znak v nadsvětlíku | 0bdc7b0 | 375/375, build, mobilní a desktopový Chromium, HTTPS a 5 modulů Pages #517 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.42 | od kebabu k řece: sedm domů 151/14–157/28, průběžný chodník, doložené vstupy a šikmé parkování | 8a2d437 | 372/372, build, mobilní a desktopový Chromium, HTTPS a 6 modulů Pages #516 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.41 | 210/19: obě vlajky vyložit z fasády do náměstí, poměr 2:3 zachován | 9338e02 | 369/369, build, mobilní a desktopový Chromium, HTTPS a 2 moduly Pages #515 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.40 | 210/19: zachovat české vlajky na průčelí radnice, celý list a poměr 2:3 | fb542f5 | 369/369, build, mobilní a desktopový Chromium, HTTPS a 2 moduly Pages #514 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.39 | 212/17: Česká spořitelna namísto chybného nápisu, oddělená výloha a dveře. Policie i zbytek řady beze změny | acbce55 | 368/368, build, mobilní a desktopový Chromium, HTTPS a 2 moduly Pages #513 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.38 | pět průčelí na řadě 514/13 až 209/21 kolem radnice; nové vstupní cíle a průchod, veřejné parkování před radnicí nepřidáno | 0a7a225 | 367/367, build, mobilní a desktopový Chromium, HTTPS a 7 modulů Pages #512 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.37 | 1065/11, kruhové okno, průchozí podloubí a dvě modelová podélná stání mimo křižovatku | ded6a8b | 363/363, build, mobilní a desktopový Chromium, HTTPS a 6 modulů Pages #511 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.36 | širší výchozí panorama na rozloženém displeji, bez přepisování ručního záběru či sdíleného odkazu | 73489a6 | 360/360, build, 5 velikostí a fold/unfold, sdílený pohled, HTTPS a 3 moduly Pages #510 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.35 | průčelí Alberta na Českobratrské, kruhové logo, schody, vyvýšený chodník a kolmá stání podle fotografií uživatele | 66c0917 | 357/357, build, mobilní a desktopový Chromium, HTTPS a 7 modulů Pages #509 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.34 | obnoven původní vzhled trafiky 215/9; jediným novým prvkem je dvojdílná olivová markýza podle fotek nad stánky vedle trafiky, mimo nápis a výlohu | 1c18a00 | 354/354, build, mobilní A/B a desktop, HTTPS a 4 moduly Pages #508 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.33 | průčelí trafiky 215/9 s předsazenou markýzou, průchod a parkování dle ortofota | dde2e1a | 353/353, build, 3 pohledy v Chromium, HTTPS a 4 moduly Pages #507 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.32 | zákryt betlému, rodinné dvojice, vstup a parkování u 216/7 | f3be19d | 350/350, mobilní zákryt a rodina, fasáda v Chromium, HTTPS Pages #506 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.31 | anonymní zimní rodina na veřejném náměstí | 917745b | 347/347, mobil a desktop den, mobil noc a HTTPS Pages #505 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.30 | zdobený dům 216/7 a příčné stání ve dvoře | a8143a1 | 345/345, tři natočení, pěší zákryt mobil a desktop, HTTPS Pages #504 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.29 | škubání chodců a aut po načtení mapy | 4d171a3 | 342/342, mobilní a desktopový A/B, HTTPS Pages #503 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.28 | dva domy 1097/3 a 1098/3a u přechodu a podélný záliv | e4b74fd | 340/340, tři natočení, pěší zákryt mobil a desktop, HTTPS Pages #502 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.27 | veřejné odemčení 24. 12. v poledne, popis a zachované heslo; zvětšená ikona sdílení | 3dde2ee | 338/338, test 11:59:59 a 12:00 ve dvou zónách, HTTPS Pages #501 a PNG ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.26 | šikmé stání u pekárny, volno u přechodu a řetězy pouze na průčelích | 82f248c | 338/338, mobilní i stolní pohledy a HTTPS Pages #500 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.25 | vánoční stromek v kompaktním náhledu sdíleného odkazu | 0760965 | 336/336, HTTPS metadata a PNG, Pages #499 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.24 | fasáda Lotex, Masarykovo náměstí 148/6, a ověření průchodu | f9d4fe1 | 335/335, mobilní a stolní zákryt chodců, 4 vizuální pohledy a HTTPS Pages #498 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.23 | holá adresa otevírá náměstí i po sdíleném odkazu | 85e0340 | 333/333, mobilní i stolní scénáře a HTTPS Pages #497 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.22 | mizející polovina střechy betlému dle mobilního snímku | 9ef3852 | 333/333, 360 úhlů, 5 pohledů v Chromium a HTTPS Pages #496 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.21 | první další fasáda od kebabu: Masarykovo náměstí 679/8 | 2f072f6 | 332/332, 4 vizuální pohledy, kontrola průchodu, vozidel, značek a HTTPS Pages #495 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.20 | oprava hloubky chodců před fasádou dle mobilního snímku | a0c2e82 | 330/330, 3 mobilní pohledy před/po a HTTPS Pages #494 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.19 | navazující krok plynulosti: předčasný výpočet náhledu cílového otočení | 31358bd | 328/328, A/B a mobilní gesto v Chromium, HTTPS Pages #493 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.18 | nádražní pěší koridory, přístupy a zákryt pod přístřešky | 80ee39f | 327/327, build, 4 vizuální pohledy a HTTPS Pages #492 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.17 | označníky 01–04 k obrubníku u ZUŠ | 1945f04 | 325/325, build, mobilní i desktopový náhled a HTTPS Pages #491 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.16 | průběžný obrubník od viaduktu po konec ZUŠ podle fotek | 2eb9449 | 324/324, build, 3 vizuální pohledy a HTTPS Pages #490 ověřeny | schváleno uživatelem 19.12.2026; navazuje posun označníků
- 19.12.2026 | 1.9.14.15 | odbavovací budova Nádražní 1146/38 podle snímků DOPAZ, požadavek dle mobilního snímku | 4e53b10 | 323/323, build, 3 vizuální pohledy a HTTPS Pages #489 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.14 | lokální chodník pod ELP u ZUŠ po mobilní připomínce | 5b20b0a | 322/322, build, 3 vizuální pohledy a HTTPS Pages #488 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.13 | oba odjezdové panely ELP, červený odlesk na ZUŠ a otevřený sever východního přístřešku Albína Krejčího | eb31e78 | 321/321, build, 6 vizuálních scén, 2 mobilní přehledy a HTTPS Pages #487 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.12 | první dům na náměstí 150/12, lososová a krémová fasáda, výlohy a šedá střecha | e625b01 | 318/318, build, 6 vizuálních scén a HTTPS Pages #486 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.11 | označníky náměstí u ZUŠ, Albína Krejčího, u školy a u hřiště; skutečné přístřešky místo obecných budek | 87cf919 | 316/316, build, 6 vizuálních scén a HTTPS Pages #485 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.10 | busta Václava Havla, kamenné pásy a zimní parčík; zátěžová kontrola kamery dle rozpisu | e097b0a | 314/314, build, 6 vizuálních scén a HTTPS Pages #484 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.9 | 16 dětských hřišť a herních koutků, 13 zasněžených ploch, karty se zdroji | afa4835 | 314/314, build, 8 vizuálních scén a mobilní karta, HTTPS Pages #483 a čtyři moduly ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.8 | fasáda, východní vstup a nízká střecha Družstevní 904/2 | fd734ef | 312/312, build, 4 vizuální orientace a HTTPS Pages #482 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.7 | zasněžení školních zahrad, sportovišť a předprostoru | 30369df | 310/310, build, denní vizuální a mobilní kontrola, HTTPS Pages #481 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.6 | čtyři zahrady MŠ, sportoviště ZŠ a Medvědi podle panoramatu, zahrada SŠ | bf907d5 | 309/309, build, vizuální desktop a mobilní karta, HTTPS Pages #480 a čtyři moduly ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.5 | první pokus o školní areály | 493c2c1 | CI #479 spadlo kvůli neúplně zapsanému souboru při přenosu, verze nebyla nasazená | nahrazeno verzí 1.9.14.6
- 19.12.2026 | 1.9.14.4 | rychlý náhled po dokončení otočení | 16848f1 | 307/307, build, desktop Chromium se zachovaným úhlem a HTTPS Pages #478 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.3 | dle schválení modelové pozice lamp jen na doložených úsecích, vánoční náměstí zachováno | 43acc00 | 306/306, build, 3 místa × 4 natočení a HTTPS Pages #477 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.2 | dva doložené zakryté úseky potoků, bez změny kolejí | a2e3ded | 304/304, build, 2 místa × 4 natočení a HTTPS Pages #476 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14.1 | předkreslení mapy při tažení myší, dotyková gesta beze změny | c5ec139 | 302/302, build, desktop Chromium a Pages #475 na vlastní HTTPS adrese ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.14 | fotografie okénka a obrázek nápovědy podle č. 16; původní č. 16 i ZIP zachovány | 00579d3 | 301/301, build, mobilní Chromium, Worker 9c3a7921 a Pages #474 ověřeny | ruční přejímka čeká
- 19.12.2026 | 1.9.13.2 | kontrast textu nápovědy ve světlém režimu | af009a2 | 300/300, build, mobilní Chromium a CSS shodné na živých Pages #473 | ruční přejímka čeká
- 19.12.2026 | 1.9.13.1 | nová okénka podle č. 16: fotografie okénka a čitelný text nápovědy; původní č. 16 beze změny | 45d3bab | 300/300, build, mobilní Chromium, Worker 72a433bb a Pages #472 ověřeny | ruční přejímka čeká
- 18.12.2026 | 1.9.12.1 | P6816, společné stožáry a delší ramena | 5a9abd5 | Actions #452 úspěšné, čtyři soubory Pages shodné s buildem | čeká
- 18.12.2026 | 1.9.12.2 | P6818 přes celou šířku, délky odhadnuty | 4694f7e | Actions #455 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.3 | P6819 úplné závory podle OSM | 6bca3c7 | Actions #456 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.4 | P6820 úplné závory mimo budovu | be68159 | Actions #457 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.5 | P6821 úplné závory, tři hlavy | 38df384 | Actions #458 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.6 | P6822 úplné závory, zastavení před zatáčkou | 5a036ff | Actions #459 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.7 | P6813 Zboněk, úplné závory mimo nástupiště | 29f7072 | Actions #460 úspěšné, pět souborů Pages shodných s buildem | čeká
- 18.12.2026 | 1.9.12.8 | Svitava, výška mostovky a kolejí | ba1cb03 | Actions #462 úspěšné, šest souborů Pages shodných s buildem | čeká

- 18.12.2026 | 1.9.12.9 | Křetínka, společná výška mostovky, kolejí a vlaků | 8ec4b99 | Actions #463 úspěšné, Chromium 4×3, Pages ověřeny na 1.9.12.12 | čeká

## Veřejné osvětlení – požadavek 18.12.2026
- 19.12.2026 ověřeny veřejné zdroje, rozsah a generátor. Přesné polohy nezveřejňovat odhadem; další krok a podklady v [auditu](docs/PUBLIC-LIGHTING.md).
- Samostatná etapa před 2.0.0, po aktuální železniční etapě; číslo vydání určit podle NEXT. Prověřit městský pasport VO a veřejné vrstvy DTM JMK včetně licence, spočítat OSM highway=street_lamp ve správním území (relace 441762), ověřit pokrytí. Ecoled dokládá modernizaci 350 svítidel v roce 2022 včetně parkových a kruhového objezdu, nikoli celkový počet ani polohy: https://www.verejneosvetleni.eu/cs/reference/?region=11&service=2 . Pasport zatím nenalezen.
- Audit generátoru lamp a nočního rendereru; nahradit plošné generování ověřenými body, deduplikovat, zachovat ruční korekce. lit=yes není poloha lampy, lit=no respektovat; při neúplných datech pouze střídmý výslovně označený odhad na doložených osvětlených komunikacích, nikoli automaticky všude. Rozlišit typ, stranu vozovky, výšku, směr a barvu světla podle dostupných podkladů; neznámé parametry označit jako stylizaci. Osvětlení podle denní doby, omezit přesvit, zachovat vánoční dekorace. Statické lokální geodata, atribuce, prostorové filtrování a cache. Testy deduplikace, neosvětlených úseků, den/noc ve čtyřech orientacích, mobilní výkon, build a Pages; checkpoint a STOP pro přejímku. Promítnout do ROADMAP/NEXT při plánování etapy. Zatím pouze zadání, nikoli implementace.

## Adventní administrace – prioritní zadání 18.12.2026
- Navrhované vydání 1.9.13 (ověřit HEAD). Mobilní formulář v nastavení mapy: bezpečné přihlášení, seznam, přidání/editace/mazání, adresa s geokódováním a ruční korekcí, více fotografií z galerie/fotoaparátu, komprese a odstranění EXIF, název, popis, datum, náhled a zveřejnění. Zachovat stávající data a výkon.
- Preferovat GitHub jako úložiště veřejných dat a fotografií, bezpečný serverový zápis s ověřením správce; prověřit bezplatný backend bez fakturace (např. Cloudflare Workers). Žádný token ani heslo v klientském kódu či veřejném repozitáři. Ověřit limity, ochranu proti zneužití, konflikty zápisu, validaci obrázků a skutečnou latenci zveřejnění; nevyžadovat placený tarif. Pokud je nutné založit účet či nastavit tajné údaje, zastavit a vyžádat pouze nezbytný krok. Testovat nepřihlášený zápis, CRUD, mobilní upload a regresi stávajících okének. Přístup k účtu potvrzen. Základ přihlášení e6d5d15, dosud bez nasazení Workeru a zápisu. Viz docs/ADVENT-ADMIN.md.

- 18.12.2026 | 1.9.12.10 | Plynulá načítací linka, CSS transform, 100 % až při připravené mapě, reduced motion | ae60819 | Actions #464 úspěšné | přejímka čeká

- 18.12.2026 | 1.9.12.11 | Procenta pod načítací linkou, animace dle dokončených fází, 100 % až při připravené mapě | 07d911a | Actions #465 úspěšné | přejímka čeká

- 18.12.2026 | 1.9.12.12 | Nezávislá CSS animace čekání na načítací lince a tři tečky, zastavení při chybě, reduced motion | 5916d6c | Actions #466 úspěšné | přejímka čeká

- 19.12.2026 | cílová 1.9.13; bez vydání | mobilní formulář, ověření adresy a místní náhled více snímků | větev `advent-mobile-form` | 297/297, build a místní Chromium 320/390/1280 px prošly; bez nasazení | přejímka čeká

- 19.12.2026 | cílová 1.9.13; bez vydání | místní nastavení mapy otevírá formulář; standardní Pages bez vstupu | větev `advent-mobile-form` | místní kontrola, bez nasazení a ostrého zápisu | přejímka čeká

- 19.12.2026 | 1.9.13 | správa v autentizovaném Workeru, D1, oddělené ukládání a publikování, veřejné fotografie jen ze zveřejněné verze; statický import zachován | ruční přejímka čeká.

- 19.12.2026 | 1.9.14.56 | U Delikas výjezd proti Tyršově a zelenobílé balisety mimo výjezd a zebru; reliéf ZUŠ; vykonzolované čelo pivnice a zábradlí podle uživatelovy fotky | [a98e7fd](https://github.com/reklubomir-creator/letovice/commit/a98e7fdf6abcc68be8b705a23589730f15704d51) | 402/402; [#530](https://github.com/reklubomir-creator/letovice/actions/runs/50497032418) úspěšné; mapa ověřena | ruční přejímka čeká

- 19.12.2026 | 1.9.14.57 | Česká a evropská vlajka bez vykreslovacích švů, s původním vláním, pořadím a proporcemi | [646ad64](https://github.com/reklubomir-creator/letovice/commit/646ad64b8540fd7661c6853f6809701b9f8c55f8) | 403/403; [#531](https://github.com/reklubomir-creator/letovice/actions/runs/50497650693) úspěšné; mapa ověřena | ruční přejímka čeká

- 19.12.2026 | 1.9.14.58 | Vystupující křídlo pivnice do L podle ortofota ČÚZK a červencových snímků; vstup i vývěska na čelní stěně; oddělené WC a průchozí lávka | [b903eb8](https://github.com/reklubomir-creator/letovice/commit/b903eb8e2a1ccbecab7d55342c783912717f27b6) | 403/403; [#532](https://github.com/reklubomir-creator/letovice/actions/runs/50497979452) úspěšné; mapa ověřena | uživatel schválil hospodu a tvar do L 19.12.2026 v 15:22

- 19.12.2026 | 1.9.14.59 | Souvislá obslužná plocha až k Delikas, výjezd odbočkou proti Tyršově, zelenobílé balisety i podél parkoviště u pošty | [43119ed](https://github.com/reklubomir-creator/letovice/commit/43119ed8ebb59796cba6d67e61e10151358b944c) | 403/403; [#533](https://github.com/reklubomir-creator/letovice/actions/runs/50498811851) úspěšné; mapa ověřena | ruční přejímka čeká
